// ===================== DADOS =====================
const CHAVE = 'treino_casal_v1';

function dadosPadrao() {
  return {
    perfis: [
      { id: 'p1', nome: 'Ele', emoji: '🏋️‍♂️', genero: 'm' },
      { id: 'p2', nome: 'Ela', emoji: '🏋️‍♀️', genero: 'f' }
    ],
    treinos: { p1: [], p2: [] }
  };
}

let dados = carregar();
let perfilAtual = null;       // id do perfil
let treinoAtual = null;       // id do treino aberto
let modoEdicao = false;
let filtroGrupo = 'Todos';
let filtroPickerGrupo = 'Todos';
let exSelecionado = null;     // exercício aberto no modal
let animTimer = null;
let checks = {};              // marcações da sessão atual { idxItem: true }

function carregar() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE));
    if (salvo && salvo.perfis && salvo.treinos) {
      // migração: dados antigos não tinham gênero no perfil
      salvo.perfis.forEach((p, i) => { if (!p.genero) p.genero = i === 0 ? 'm' : 'f'; });
      return salvo;
    }
  } catch (e) { /* dados corrompidos: recomeça */ }
  return dadosPadrao();
}

function salvar() {
  localStorage.setItem(CHAVE, JSON.stringify(dados));
}

function perfil() { return dados.perfis.find(p => p.id === perfilAtual); }
function treinosDoPerfil() { return dados.treinos[perfilAtual] || []; }
function treino() { return treinosDoPerfil().find(t => t.id === treinoAtual); }
function novoId() { return 't' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

// ===================== HELPERS DE UI =====================
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

function mostrarTela(id) {
  $$('.tela').forEach(t => t.classList.add('oculta'));
  $(id).classList.remove('oculta');
  window.scrollTo(0, 0);
}

function abrirModal(id) { $(id).classList.remove('oculta'); }
function fecharModal(id) {
  $(id).classList.add('oculta');
  if (id === '#modal-ex') pararAnimacao();
}

document.addEventListener('click', e => {
  const alvo = e.target;
  if (alvo.dataset.fechar) fecharModal('#' + alvo.dataset.fechar);
  if (alvo.classList.contains('modal')) fecharModal('#' + alvo.id);
});

// ===================== TELA DE PERFIL =====================
function renderPerfis() {
  const wrap = $('#perfil-cards');
  wrap.innerHTML = '';
  dados.perfis.forEach(p => {
    const card = document.createElement('div');
    card.className = 'perfil-card';
    card.innerHTML = `
      <span class="emoji">${p.emoji}</span>
      <span class="nome">${p.nome}</span>
      <span class="renomear">✏️ renomear</span>`;
    card.querySelector('.renomear').addEventListener('click', e => {
      e.stopPropagation();
      const novo = prompt('Nome do perfil:', p.nome);
      if (novo && novo.trim()) { p.nome = novo.trim(); salvar(); renderPerfis(); }
    });
    card.addEventListener('click', () => {
      perfilAtual = p.id;
      abrirHome();
    });
    wrap.appendChild(card);
  });
}

// Exportar / importar (para levar os treinos de um celular para outro)
$('#btn-exportar').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(dados, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'treino-do-casal.json';
  a.click();
  URL.revokeObjectURL(a.href);
});

$('#btn-importar').addEventListener('click', () => $('#input-importar').click());
$('#input-importar').addEventListener('change', e => {
  const arq = e.target.files[0];
  if (!arq) return;
  const leitor = new FileReader();
  leitor.onload = () => {
    try {
      const novo = JSON.parse(leitor.result);
      if (!novo.perfis || !novo.treinos) throw new Error();
      if (confirm('Importar vai substituir os dados atuais. Continuar?')) {
        dados = novo; salvar(); renderPerfis();
        alert('Dados importados! ✅');
      }
    } catch { alert('Arquivo inválido 😕'); }
  };
  leitor.readAsText(arq);
  e.target.value = '';
});

// ===================== HOME =====================
function abrirHome() {
  $('#home-titulo').textContent = 'Treinos de ' + perfil().nome;
  $('#home-emoji').textContent = perfil().emoji;
  renderBotoesPlanos();
  renderTreinos();
  renderGrade();
  mostrarTela('#tela-home');
}

$('#btn-trocar-perfil').addEventListener('click', () => {
  perfilAtual = null;
  mostrarTela('#tela-perfil');
});

// abas
$$('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('.nav-btn').forEach(b => b.classList.remove('ativo'));
    btn.classList.add('ativo');
    const aba = btn.dataset.aba;
    $('#aba-treinos').classList.toggle('oculta', aba !== 'treinos');
    $('#aba-exercicios').classList.toggle('oculta', aba !== 'exercicios');
    $('#fab').classList.toggle('oculta', aba !== 'treinos');
  });
});

// novo treino
$('#fab').addEventListener('click', () => {
  const nome = prompt('Nome do treino (ex: Treino A — Peito e Tríceps):');
  if (!nome || !nome.trim()) return;
  const t = { id: novoId(), nome: nome.trim(), itens: [], historico: [] };
  treinosDoPerfil().push(t);
  salvar();
  abrirTreino(t.id);
});

function renderTreinos() {
  const lista = $('#lista-treinos');
  const ts = treinosDoPerfil();
  lista.innerHTML = '';
  $('#treinos-vazio').classList.toggle('oculta', ts.length > 0);
  ts.forEach(t => {
    const card = document.createElement('div');
    card.className = 'treino-card';
    const ultima = t.historico && t.historico.length
      ? 'Último: ' + new Date(t.historico[t.historico.length - 1]).toLocaleDateString('pt-BR')
      : 'Nunca feito';
    const thumbs = t.itens.slice(0, 5)
      .map(i => { const ex = exercicioPorId(i.ex); return ex ? `<img src="${imgUrl(ex, 0)}" alt="" loading="lazy">` : ''; })
      .join('');
    card.innerHTML = `
      <h3>${t.nome}</h3>
      <p>${t.itens.length} exercício${t.itens.length === 1 ? '' : 's'} · ${ultima}</p>
      <div class="thumbs">${thumbs}</div>`;
    card.addEventListener('click', () => abrirTreino(t.id));
    lista.appendChild(card);
  });
}

// ===================== BIBLIOTECA (ABA EXERCÍCIOS) =====================
function renderChips(container, ativo, aoClicar) {
  container.innerHTML = '';
  ['Todos', ...GRUPOS].forEach(g => {
    const chip = document.createElement('button');
    chip.className = 'chip' + (g === ativo ? ' ativo' : '');
    chip.textContent = g;
    chip.addEventListener('click', () => aoClicar(g));
    container.appendChild(chip);
  });
}

function filtrarExercicios(busca, grupo) {
  const q = busca.trim().toLowerCase();
  return EXERCICIOS.filter(ex =>
    (grupo === 'Todos' || ex.grupo === grupo) &&
    (!q || ex.nome.toLowerCase().includes(q) || ex.grupo.toLowerCase().includes(q))
  );
}

function renderGrade() {
  renderChips($('#chips-grupos'), filtroGrupo, g => { filtroGrupo = g; renderGrade(); });
  const grade = $('#grade-ex');
  grade.innerHTML = '';
  filtrarExercicios($('#busca-ex').value, filtroGrupo).forEach(ex => {
    const card = document.createElement('div');
    card.className = 'ex-card';
    card.innerHTML = `
      <img src="${imgUrl(ex, 0)}" alt="${ex.nome}" loading="lazy">
      <div class="info"><b>${ex.nome}</b><span>${ex.grupo} · ${ex.equip}</span></div>`;
    card.addEventListener('click', () => abrirDetalheEx(ex, true));
    grade.appendChild(card);
  });
}

$('#busca-ex').addEventListener('input', renderGrade);

// ===================== MODAL DETALHE DO EXERCÍCIO =====================
function abrirDetalheEx(ex, permitirAdd) {
  exSelecionado = ex;
  $('#modal-ex-nome').textContent = ex.nome;
  $('#modal-ex-meta').textContent = ex.grupo + ' · ' + ex.equip;
  $('#modal-ex-passos').innerHTML = ex.passos.map(p => `<li>${p}</li>`).join('');
  $('#btn-add-ao-treino').classList.toggle('oculta', !permitirAdd);

  // vídeo no YouTube: para o perfil feminino, busca demonstração feita por mulher
  const feminino = perfil() && perfil().genero === 'f';
  const busca = 'como fazer ' + ex.nome + ' exercício' + (feminino ? ' mulher' : '');
  $('#btn-video-ex').href = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(busca);
  $('#btn-video-ex').textContent = feminino ? 'Ver vídeo (demonstração feminina)' : 'Ver vídeo de demonstração';

  // animação: alterna as duas fotos (posição inicial/final)
  const img = $('#modal-ex-img');
  let frame = 0;
  img.src = imgUrl(ex, 0);
  pararAnimacao();
  animTimer = setInterval(() => {
    frame = 1 - frame;
    img.src = imgUrl(ex, frame);
  }, 900);

  abrirModal('#modal-ex');
}

function pararAnimacao() {
  if (animTimer) { clearInterval(animTimer); animTimer = null; }
}

$('#btn-add-ao-treino').addEventListener('click', () => {
  const ts = treinosDoPerfil();
  if (ts.length === 0) {
    alert('Crie um treino primeiro na aba Treinos 😉');
    return;
  }
  const lista = $('#modal-treinos-lista');
  lista.innerHTML = '';
  ts.forEach(t => {
    const btn = document.createElement('button');
    btn.className = 'escolha-treino';
    btn.textContent = `${t.nome} · ${t.itens.length} ex.`;
    btn.addEventListener('click', () => {
      adicionarAoTreino(t, exSelecionado);
      fecharModal('#modal-treinos');
      fecharModal('#modal-ex');
      alert(`"${exSelecionado.nome}" adicionado a "${t.nome}" ✅`);
      renderTreinos();
    });
    lista.appendChild(btn);
  });
  abrirModal('#modal-treinos');
});

function adicionarAoTreino(t, ex) {
  t.itens.push({ ex: ex.id, series: 3, reps: '12', carga: '', descanso: '60s' });
  salvar();
}

// ===================== TELA DO TREINO =====================
function abrirTreino(id) {
  treinoAtual = id;
  modoEdicao = false;
  checks = {};
  renderTreino();
  mostrarTela('#tela-treino');
}

$('#btn-voltar-treino').addEventListener('click', () => {
  renderTreinos();
  mostrarTela('#tela-home');
});

$('#btn-editar-treino').addEventListener('click', () => {
  modoEdicao = !modoEdicao;
  renderTreino();
});

function renderTreino() {
  const t = treino();
  if (!t) return;
  $('#treino-titulo').textContent = t.nome;
  $('#btn-editar-treino').textContent = modoEdicao ? '✔' : '✏️';

  const lista = $('#lista-itens');
  lista.innerHTML = '';
  $('#itens-vazio').classList.toggle('oculta', t.itens.length > 0);
  $('#btn-concluir').classList.toggle('oculta', t.itens.length === 0);

  t.itens.forEach((item, idx) => {
    const ex = exercicioPorId(item.ex);
    if (!ex) return;
    const el = document.createElement('div');
    el.className = 'item-ex' + (checks[idx] ? ' feito' : '');

    const acoes = modoEdicao
      ? `<div class="item-acoes">
           <button data-acao="subir" ${idx === 0 ? 'disabled' : ''}>▲</button>
           <button data-acao="descer" ${idx === t.itens.length - 1 ? 'disabled' : ''}>▼</button>
           <button data-acao="remover">🗑</button>
         </div>`
      : `<button class="item-check ${checks[idx] ? 'marcado' : ''}" data-acao="check">✓</button>`;

    el.innerHTML = `
      <img src="${imgUrl(ex, 0)}" alt="${ex.nome}" loading="lazy" data-acao="ver">
      <div class="item-corpo">
        <div class="item-nome" data-acao="ver">${ex.nome}</div>
        ${item.tecnica ? `<div class="item-tecnica">${item.tecnica}</div>` : ''}
        <div class="item-campos">
          <div class="campo"><label>Séries</label><input type="number" inputmode="numeric" value="${item.series}" data-campo="series"></div>
          <div class="campo"><label>Carga</label><input type="text" placeholder="kg" value="${item.carga}" data-campo="carga"></div>
          <div class="campo"><label>Descanso</label><input type="text" value="${item.descanso || ''}" data-campo="descanso"></div>
          <div class="campo campo-reps"><label>Reps</label><input type="text" value="${item.reps}" data-campo="reps"></div>
        </div>
      </div>
      ${acoes}`;

    // ver demonstração
    el.querySelectorAll('[data-acao="ver"]').forEach(n =>
      n.addEventListener('click', () => abrirDetalheEx(ex, false)));

    // campos editáveis
    el.querySelectorAll('input[data-campo]').forEach(inp =>
      inp.addEventListener('change', () => {
        item[inp.dataset.campo] = inp.value;
        salvar();
      }));

    // ações
    const check = el.querySelector('[data-acao="check"]');
    if (check) check.addEventListener('click', () => {
      checks[idx] = !checks[idx];
      renderTreino();
    });
    const subir = el.querySelector('[data-acao="subir"]');
    if (subir) subir.addEventListener('click', () => {
      [t.itens[idx - 1], t.itens[idx]] = [t.itens[idx], t.itens[idx - 1]];
      salvar(); renderTreino();
    });
    const descer = el.querySelector('[data-acao="descer"]');
    if (descer) descer.addEventListener('click', () => {
      [t.itens[idx + 1], t.itens[idx]] = [t.itens[idx], t.itens[idx + 1]];
      salvar(); renderTreino();
    });
    const remover = el.querySelector('[data-acao="remover"]');
    if (remover) remover.addEventListener('click', () => {
      if (confirm(`Remover "${ex.nome}" do treino?`)) {
        t.itens.splice(idx, 1);
        salvar(); renderTreino();
      }
    });

    lista.appendChild(el);
  });

  // histórico
  const h = t.historico || [];
  $('#treino-historico').textContent = h.length
    ? `Feito ${h.length}x · último em ${new Date(h[h.length - 1]).toLocaleDateString('pt-BR')}`
    : '';
}

// concluir treino
$('#btn-concluir').addEventListener('click', () => {
  const t = treino();
  if (!t.historico) t.historico = [];
  t.historico.push(new Date().toISOString());
  salvar();
  checks = {};
  renderTreino();
  alert('Treino concluído! Bom descanso 💪🔥');
});

// excluir treino
$('#btn-excluir-treino').addEventListener('click', () => {
  const t = treino();
  if (confirm(`Excluir o treino "${t.nome}"? Isso não pode ser desfeito.`)) {
    const ts = treinosDoPerfil();
    ts.splice(ts.findIndex(x => x.id === t.id), 1);
    salvar();
    renderTreinos();
    mostrarTela('#tela-home');
  }
});

// adicionar exercício ao treino aberto (picker)
$('#btn-add-ex').addEventListener('click', () => {
  filtroPickerGrupo = 'Todos';
  $('#picker-busca').value = '';
  renderPicker();
  abrirModal('#modal-picker');
});

$('#picker-busca').addEventListener('input', renderPicker);

function renderPicker() {
  renderChips($('#picker-chips'), filtroPickerGrupo, g => { filtroPickerGrupo = g; renderPicker(); });
  const lista = $('#picker-lista');
  lista.innerHTML = '';
  filtrarExercicios($('#picker-busca').value, filtroPickerGrupo).forEach(ex => {
    const item = document.createElement('div');
    item.className = 'picker-item';
    item.innerHTML = `
      <img src="${imgUrl(ex, 0)}" alt="" loading="lazy">
      <div><b>${ex.nome}</b><span>${ex.grupo} · ${ex.equip}</span></div>
      <span class="mais">＋</span>`;
    item.addEventListener('click', () => {
      adicionarAoTreino(treino(), ex);
      fecharModal('#modal-picker');
      renderTreino();
    });
    lista.appendChild(item);
  });
}

// ===================== INÍCIO =====================
renderPerfis();
mostrarTela('#tela-perfil');
