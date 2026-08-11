// ===================== IMPORTAR TREINO DE PDF =====================
// Os PDFs de treino são páginas escaneadas: não têm texto de verdade, só
// imagem. Então o caminho é OCR. As bibliotecas (pdf.js e tesseract.js)
// pesam junto uns 12 MB, então só são baixadas quando o usuário escolhe
// um PDF de fato — quem nunca importa não paga esse custo.

const CDN_PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js';
const CDN_PDFJS_WORKER = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
const CDN_TESSERACT = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';

function carregarScript(url) {
  return new Promise((ok, erro) => {
    if ([...document.scripts].some(s => s.src === url)) return ok();
    const s = document.createElement('script');
    s.src = url;
    s.onload = () => ok();
    s.onerror = () => erro(new Error('Falha ao baixar ' + url));
    document.head.appendChild(s);
  });
}

// ===================== VOCABULÁRIO DE ACADEMIA =====================
// O PDF usa o jargão da academia ("meio terra", "leg 45", "serrote"), que
// nem sempre bate com o nome da biblioteca. Estes apelidos são conferidos
// antes da comparação por similaridade.
const APELIDOS = [
  [/panturrilha.*(em pe|smith|maquina).*step|panturrilha em pe/, 'Standing_Calf_Raises'],
  [/panturrilha sentad/, 'Seated_Calf_Raise'],
  [/supino inclinado.*(smith|maquina)/, 'Smith_Machine_Incline_Bench_Press'],
  [/supino inclinado.*halter/, 'Incline_Dumbbell_Press'],
  [/crucifixo inclinado/, 'Incline_Dumbbell_Flyes'],
  [/supino declinado/, 'Decline_Barbell_Bench_Press'],
  [/supino reto.*halter/, 'Dumbbell_Bench_Press'],
  [/^voador|peck deck/, 'Butterfly'],
  [/abdominal supra|abdomen supra/, 'Decline_Crunch'],
  [/abdominal infra|abdomen infra|infra na torre/, 'Knee_Hip_Raise_On_Parallel_Bars'],
  [/remada curvada/, 'Bent_Over_Barbell_Row'],
  [/remada baixa/, 'Seated_Cable_Rows'],
  [/^serrote|remada unilateral/, 'One-Arm_Dumbbell_Row'],
  [/pulley frente aberto|puxada alta|puxada.*aberta/, 'Wide-Grip_Lat_Pulldown'],
  [/pulley frente supinado|puxada.*supinad/, 'Close-Grip_Front_Lat_Pulldown'],
  [/meio terra|levantamento terra/, 'Barbell_Deadlift'],
  [/lombar.*banco romano|extensao lombar/, 'Hyperextensions_Back_Extensions'],
  [/agachamento livre/, 'Barbell_Squat'],
  [/leg 45|leg press/, 'Leg_Press'],
  [/cadeira extensora|extensora/, 'Leg_Extensions'],
  [/flexor deitado|mesa flexora/, 'Lying_Leg_Curls'],
  [/flexor sentado|cadeira flexora/, 'Seated_Leg_Curl'],
  [/elevacao de quadril|elevacao pelvica/, 'Barbell_Hip_Thrust'],
  [/adutor/, 'Thigh_Adductor'],
  [/abdutor/, 'Thigh_Abductor'],
  [/desenvolvimento sentado|desenvolvimento.*halter/, 'Dumbbell_Shoulder_Press'],
  [/elevacao frontal.*corda/, 'Front_Cable_Raise'],
  [/elevacao lateral.*(cabo|unilateral)/, 'Cable_Seated_Lateral_Raise'],
  [/elevacao lateral/, 'Side_Lateral_Raise'],
  [/remada alta/, 'Upright_Barbell_Row'],
  [/rosca direta barra|rosca direta.*em pe/, 'Barbell_Curl'],
  [/rosca scott/, 'Machine_Preacher_Curls'],
  [/rosca.*halteres.*(banco 45|45 graus|inclinad)/, 'Incline_Dumbbell_Curl'],
  [/rosca.*corda/, 'Cable_Hammer_Curls_-_Rope_Attachment'],
  [/triceps testa.*corda|triceps testa.*banco/, 'Cable_Incline_Triceps_Extension'],
  [/triceps testa/, 'Lying_Triceps_Press'],
  [/triceps frances/, 'Cable_Rope_Overhead_Triceps_Extension'],
  [/triceps corda|triceps.*pulley.*corda/, 'Triceps_Pushdown_-_Rope_Attachment'],
  [/triceps.*pulley|triceps.*barra/, 'Triceps_Pushdown']
];

// Palavras que denunciam uma linha de técnica, não de exercício
const RE_TECNICA = /progressao de carga|drop|rest pause|bi.?set|pico de contracao|parciais|strip set|fst|3\s*\/\s*7|maximo.*repeticoes|mudanca de velocidade|repeticoes parciais/;
// aceita "(3x 8 a 12)" e também "Repeticoes: (7x 10 a 15)"
const RE_SERIES = /^(repeticoes:?\s*)?\(?\s*\d+\s*x\s*/;
const RE_INTERVALO = /^intervalo/;
const RE_TREINO = /^treino\s+([a-e])\b/;
const RE_RUIDO = /licenciado|assistir|^descanso$|sugestao|vezes na semana|^(seg|ter|qua|qui|sex|sab|dom)$|intermediarios|tecnicas de intensificacao/;

function normalizar(s) {
  return (s || '').toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9+\/ ]/g, ' ')
    .replace(/\s+/g, ' ').trim();
}

function distancia(a, b) {
  const m = a.length, n = b.length;
  let ant = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const atual = [i];
    for (let j = 1; j <= n; j++) {
      atual[j] = Math.min(ant[j] + 1, atual[j - 1] + 1, ant[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    ant = atual;
  }
  return ant[n];
}

// 0 a 1 — combina sobreposição de palavras com distância de edição, porque
// o OCR troca letras ("maquina" -> "maguina") mas raramente a palavra toda
function similaridade(a, b) {
  if (!a || !b) return 0;
  const pa = a.split(' ').filter(p => p.length > 2);
  const pb = b.split(' ').filter(p => p.length > 2);
  if (!pa.length || !pb.length) return 0;
  let acertos = 0;
  pa.forEach(x => {
    if (pb.some(y => x === y || distancia(x, y) <= Math.max(1, Math.floor(x.length / 5)))) acertos++;
  });
  const cobertura = acertos / Math.max(pa.length, pb.length);
  const edicao = 1 - distancia(a, b) / Math.max(a.length, b.length);
  return cobertura * 0.75 + Math.max(0, edicao) * 0.25;
}

const LIMIAR_OK = 0.62;     // acima disso, aceita direto
const LIMIAR_DUVIDA = 0.32; // entre os dois, pede confirmação

function casarExercicio(texto) {
  const n = normalizar(texto);
  for (const [padrao, id] of APELIDOS) {
    if (padrao.test(n)) {
      const ex = exercicioPorId(id);
      if (ex) return { ex, confianca: 1 };
    }
  }
  let melhor = null, melhorNota = 0;
  EXERCICIOS.forEach(ex => {
    const nota = similaridade(n, normalizar(ex.nome));
    if (nota > melhorNota) { melhorNota = nota; melhor = ex; }
  });
  return { ex: melhor, confianca: melhorNota };
}

// ===================== INTERPRETAÇÃO DAS LINHAS =====================
// O OCR troca 0 por O ("6O segundos") e às vezes cola número e palavra
function limparDescanso(s) {
  return s.replace(/(\d)[Oo](?=\d|\b)/g, '$10')
          .replace(/[Oo](?=\d)/g, '0')
          .replace(/(\d)(min|seg)/gi, '$1 $2')
          .trim();
}

function interpretar(linhas) {
  const treinos = [];
  let treino = null, item = null;

  // As primeiras páginas são recomendações em texto corrido e geram lixo
  // ("se você vai iniciar num agachamento livre..."). Se o documento tem
  // cabeçalho de treino, começa a valer só a partir do primeiro.
  const primeiro = linhas.findIndex(l => RE_TREINO.test(normalizar(l)));
  if (primeiro > 0) linhas = linhas.slice(primeiro);

  const fecharItem = () => {
    if (!item) return;
    // (1x 15 a 20) (1x 10 a 15) ... vira "4 séries" com as faixas juntas
    if (item.faixas.length) {
      item.series = item.faixas.reduce((t, f) => t + f.qtd, 0);
      item.reps = item.faixas.map(f => f.reps).join(' / ');
    }
    delete item.faixas;
    if (!item.reps) item.reps = '8-12';
    if (!item.series) item.series = 3;
    treino.itens.push(item);
    item = null;
  };

  linhas.forEach(bruta => {
    const n = normalizar(bruta);
    if (!n || n.length < 2 || RE_RUIDO.test(n)) return;

    const cab = n.match(RE_TREINO);
    if (cab) {
      fecharItem();
      treino = { nome: 'Treino ' + cab[1].toUpperCase(), itens: [] };
      treinos.push(treino);
      return;
    }
    if (!treino) { treino = { nome: 'Treino importado', itens: [] }; treinos.push(treino); }

    if (RE_SERIES.test(n)) {
      if (!item) return;
      const qtd = parseInt(n.match(/(\d+)\s*x/)[1], 10) || 1;
      const faixa = n.match(/x\s*(\d+)\s*a\s*(\d+)/);
      const extra = n.match(/\+\s*(\d+\s*)?(drop|rest pause|strip set)/);
      item.faixas.push({ qtd, reps: faixa ? `${faixa[1]}-${faixa[2]}` : (/rm/.test(n) ? 'RM' : '8-12') });
      if (extra && !item.tecnica.includes(extra[2])) item.tecnica.push(extra[0].replace('+', '').trim());
      return;
    }
    if (RE_INTERVALO.test(n)) {
      if (item) item.descanso = limparDescanso(
        bruta.replace(/^[Ii]ntervalo:?\s*/, '').replace(/entre as s[ée]ries?\.?/i, ''));
      return;
    }
    if (RE_TECNICA.test(n)) {
      if (item) item.tecnica.push(bruta.trim());
      return;
    }

    const novoItem = (ex, texto, confianca, tecnica) => ({
      ex: ex.id, textoOriginal: texto.trim(), confianca,
      faixas: [], series: 0, reps: '', carga: '', descanso: '60s',
      tecnica: tecnica ? [tecnica] : []
    });

    // Bi-set vem numa linha só ("Adutor + abdutor"), então vira dois itens
    const partes = bruta.split(/\s*\+\s*/);
    if (partes.length === 2) {
      const a = casarExercicio(partes[0]), b = casarExercicio(partes[1]);
      if (a.ex && b.ex && a.confianca >= LIMIAR_DUVIDA && b.confianca >= LIMIAR_DUVIDA) {
        fecharItem();
        item = novoItem(a.ex, partes[0], a.confianca, 'Bi-set');
        fecharItem();
        item = novoItem(b.ex, partes[1], b.confianca, 'Bi-set — 2ª parte');
        return;
      }
    }

    const { ex, confianca } = casarExercicio(bruta);
    // linha curta com casamento fraco é sobra de título quebrado ("com step"),
    // não um exercício novo
    if (confianca < LIMIAR_OK && n.split(' ').length < 3) return;
    if (ex && confianca >= LIMIAR_DUVIDA) {
      fecharItem();
      item = novoItem(ex, bruta, confianca);
    }
  });
  fecharItem();

  // No bi-set, as séries só aparecem depois do par; a 1ª parte fecha antes
  // e ficaria com o padrão. Copia a prescrição da 2ª parte para ela.
  treinos.forEach(t => t.itens.forEach((i, k) => {
    const par = t.itens[k + 1];
    if (i.tecnica[0] === 'Bi-set' && par && par.tecnica[0] === 'Bi-set — 2ª parte') {
      i.series = par.series; i.reps = par.reps; i.descanso = par.descanso;
    }
  }));

  return treinos
    .filter(t => t.itens.length)
    .map(t => ({ ...t, itens: t.itens.map(i => ({ ...i, tecnica: i.tecnica.join(' · ') })) }));
}

// ===================== LEITURA DO PDF =====================
function etapa(texto, pct) {
  $('#importar-etapa').textContent = texto;
  $('#importar-barra').style.width = Math.round(pct * 100) + '%';
}

// As páginas são texto claro sobre fundo escuro texturizado. Sem binarizar,
// a textura vira cinza médio e o OCR passa minutos procurando texto no ruído.
// Inverte e corta em preto-e-branco puro, com o limiar escolhido por Otsu.
function binarizar(ctx, canvas) {
  const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const d = img.data;
  const hist = new Uint32Array(256);
  for (let i = 0; i < d.length; i += 4) {
    d[i] = 255 - (d[i] * .299 + d[i + 1] * .587 + d[i + 2] * .114);
    hist[d[i]]++;
  }
  const total = d.length / 4;
  let soma = 0;
  for (let t = 0; t < 256; t++) soma += t * hist[t];
  let somaB = 0, pesoB = 0, melhorVar = -1, limiar = 128;
  for (let t = 0; t < 256; t++) {
    pesoB += hist[t];
    if (!pesoB) continue;
    const pesoF = total - pesoB;
    if (!pesoF) break;
    somaB += t * hist[t];
    const variancia = pesoB * pesoF * Math.pow(somaB / pesoB - (soma - somaB) / pesoF, 2);
    if (variancia > melhorVar) { melhorVar = variancia; limiar = t; }
  }
  for (let i = 0; i < d.length; i += 4) {
    const v = d[i] < limiar ? 0 : 255;
    d[i] = d[i + 1] = d[i + 2] = v;
  }
  ctx.putImageData(img, 0, 0);
}

async function lerPdf(arquivo) {
  etapa('Baixando o leitor de PDF…', .02);
  await carregarScript(CDN_PDFJS);
  pdfjsLib.GlobalWorkerOptions.workerSrc = CDN_PDFJS_WORKER;

  etapa('Baixando o reconhecedor de texto…', .08);
  await carregarScript(CDN_TESSERACT);

  const dados = new Uint8Array(await arquivo.arrayBuffer());
  const pdf = await pdfjsLib.getDocument({ data: dados }).promise;

  // O custo do OCR é proporcional ao número de pixels: a página inteira em
  // alta resolução leva mais de um minuto. Reduzir a escala e reconhecer
  // várias páginas em paralelo derruba o tempo total de ~15 min para ~2 min.
  const paralelas = Math.max(2, Math.min(4, navigator.hardwareConcurrency || 2));
  etapa('Preparando o reconhecimento…', .14);
  const fila = Tesseract.createScheduler();
  const workers = await Promise.all(
    Array.from({ length: paralelas }, () => Tesseract.createWorker('por')));
  workers.forEach(w => fila.addWorker(w));

  async function paginaParaCanvas(p) {
    const pagina = await pdf.getPage(p);
    const vp = pagina.getViewport({ scale: 1.5 });
    const canvas = document.createElement('canvas');
    canvas.width = vp.width; canvas.height = vp.height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    await pagina.render({ canvasContext: ctx, viewport: vp }).promise;
    binarizar(ctx, canvas);
    return canvas;
  }

  const linhas = [];
  try {
    for (let inicio = 1; inicio <= pdf.numPages; inicio += paralelas) {
      const fim = Math.min(inicio + paralelas - 1, pdf.numPages);
      etapa(`Lendo páginas ${inicio} a ${fim} de ${pdf.numPages}…`,
            .15 + .8 * (inicio - 1) / pdf.numPages);
      const canvases = [];
      for (let p = inicio; p <= fim; p++) canvases.push(await paginaParaCanvas(p));
      const resultados = await Promise.all(
        canvases.map(c => fila.addJob('recognize', c)));
      resultados.forEach(r => (r.data.lines || []).forEach(l => {
        const t = (l.text || '').trim();
        if (t) linhas.push(t);
      }));
    }
  } finally {
    await fila.terminate();
  }
  etapa('Casando com a biblioteca de exercícios…', .97);
  return linhas;
}

// ===================== REVISÃO =====================
let importados = null;

function renderRevisao(treinos) {
  const total = treinos.reduce((t, x) => t + x.itens.length, 0);
  const duvidosos = treinos.reduce((t, x) => t + x.itens.filter(i => i.confianca < LIMIAR_OK).length, 0);
  $('#importar-resumo').textContent =
    `${treinos.length} treino${treinos.length > 1 ? 's' : ''} · ${total} exercícios` +
    (duvidosos ? ` · ${duvidosos} para confirmar` : ' · tudo reconhecido');

  const opcoes = EXERCICIOS.map(e => `<option value="${e.id}">${e.nome}</option>`).join('');
  const lista = $('#importar-lista');
  lista.innerHTML = '';

  treinos.forEach((t, ti) => {
    const bloco = document.createElement('div');
    bloco.className = 'preview-dia';
    bloco.innerHTML = `<h3>${t.nome}</h3>`;
    t.itens.forEach((item, ii) => {
      const ex = exercicioPorId(item.ex);
      const duvida = item.confianca < LIMIAR_OK;
      const linha = document.createElement('div');
      linha.className = 'revisao-item' + (duvida ? ' duvida' : '');
      linha.innerHTML = `
        <div class="revisao-topo">
          <span class="revisao-marca">${duvida ? '!' : '✓'}</span>
          <div>
            <b>${ex ? ex.nome : '—'}</b>
            <span>${item.series} × ${item.reps} · descanso ${item.descanso}</span>
            ${item.tecnica ? `<span class="tecnica">${item.tecnica}</span>` : ''}
          </div>
        </div>
        ${duvida ? `<div class="revisao-corrige">
          <span class="lido">Lido no PDF: “${item.textoOriginal}”</span>
          <select data-t="${ti}" data-i="${ii}">${opcoes}</select>
        </div>` : ''}`;
      const sel = linha.querySelector('select');
      if (sel) {
        sel.value = item.ex;
        sel.addEventListener('change', () => {
          item.ex = sel.value;
          item.confianca = 1;
          renderRevisao(treinos);
        });
      }
      bloco.appendChild(linha);
    });
    lista.appendChild(bloco);
  });
}

function mostrarPainel(qual) {
  ['progresso', 'revisao', 'erro'].forEach(p =>
    $('#importar-' + p).classList.toggle('oculta', p !== qual));
}

// ===================== ENTRADA =====================
$('#btn-importar-pdf').addEventListener('click', () => $('#input-pdf').click());

$('#input-pdf').addEventListener('change', async e => {
  const arquivo = e.target.files[0];
  e.target.value = '';
  if (!arquivo) return;

  mostrarPainel('progresso');
  etapa('Preparando…', 0);
  abrirModal('#modal-importar');

  try {
    const linhas = await lerPdf(arquivo);
    const treinos = interpretar(linhas);
    if (!treinos.length) {
      $('#importar-erro-texto').textContent =
        'Consegui ler o PDF, mas não reconheci nenhum exercício. ' +
        'Pode ser um PDF com layout muito diferente, ou as páginas estão em resolução baixa demais.';
      mostrarPainel('erro');
      return;
    }
    importados = treinos;
    renderRevisao(treinos);
    mostrarPainel('revisao');
    $('#modal-importar .modal-caixa').scrollTop = 0;
  } catch (err) {
    $('#importar-erro-texto').textContent =
      'Falhou ao ler o PDF: ' + err.message +
      '. Se foi o download do leitor, confira a internet e tente de novo.';
    mostrarPainel('erro');
  }
});

$('#btn-salvar-importado').addEventListener('click', () => {
  if (!importados) return;
  importados.forEach(t => {
    treinosDoPerfil().push({
      id: novoId(),
      nome: t.nome,
      itens: t.itens.map(i => ({
        ex: i.ex, series: i.series, reps: i.reps,
        carga: '', descanso: i.descanso, tecnica: i.tecnica
      })),
      historico: []
    });
  });
  salvar();
  renderTreinos();
  fecharModal('#modal-importar');
  alert(`${importados.length} treino${importados.length > 1 ? 's' : ''} importado${importados.length > 1 ? 's' : ''} para ${perfil().nome}! 💪`);
  importados = null;
});

$('#btn-cancelar-importado').addEventListener('click', () => {
  importados = null;
  fecharModal('#modal-importar');
});
$('#btn-fechar-erro').addEventListener('click', () => fecharModal('#modal-importar'));
