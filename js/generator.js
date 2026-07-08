// ===================== GERADOR INTELIGENTE DE TREINOS =====================
// Monta uma divisão de treinos a partir das respostas do formulário,
// usando regras clássicas de musculação (divisão por dias, séries/reps
// por objetivo, exercícios compostos primeiro).

// Exercícios "base" (compostos) — entram primeiro no treino
const COMPOSTOS = new Set([
  'Barbell_Bench_Press_-_Medium_Grip', 'Dumbbell_Bench_Press',
  'Barbell_Incline_Bench_Press_-_Medium_Grip', 'Incline_Dumbbell_Press', 'Pushups',
  'Wide-Grip_Lat_Pulldown', 'Pullups', 'Seated_Cable_Rows', 'Bent_Over_Barbell_Row',
  'One-Arm_Dumbbell_Row', 'Barbell_Deadlift',
  'Barbell_Squat', 'Smith_Machine_Squat', 'Goblet_Squat', 'Leg_Press',
  'Dumbbell_Lunges', 'Romanian_Deadlift', 'Sumo_Deadlift',
  'Barbell_Hip_Thrust', 'Step-up_with_Knee_Raise',
  'Dumbbell_Shoulder_Press', 'Barbell_Shoulder_Press', 'Arnold_Dumbbell_Press',
  'Dips_-_Triceps_Version'
]);

// Se um grupo não tiver exercício disponível (ex: ombro só com peso do corpo),
// substitui por um grupo parecido
const SUBSTITUTOS = {
  'Ombros': 'Peito', 'Bíceps': 'Costas', 'Tríceps': 'Peito',
  'Panturrilha': 'Pernas', 'Antebraço': 'Costas', 'Polia': null
};

// Equipamentos permitidos por local de treino
const EQUIP_LOCAL = {
  academia: null, // todos
  casa: ['Halteres', 'Peso do corpo', 'Banco', 'Corda', 'Barra fixa'],
  corpo: ['Peso do corpo', 'Banco', 'Corda', 'Barra fixa']
};

// Divisões de treino por dias na semana
function planoBase(dias) {
  const A = { nome: 'Treino A — Peito e Tríceps', grupos: ['Peito', 'Peito', 'Tríceps', 'Peito', 'Tríceps', 'Ombros', 'Peito', 'Tríceps'] };
  const B = { nome: 'Treino B — Costas e Bíceps', grupos: ['Costas', 'Costas', 'Bíceps', 'Costas', 'Bíceps', 'Costas', 'Antebraço', 'Bíceps'] };
  const C = { nome: 'Treino C — Pernas e Glúteos', grupos: ['Pernas', 'Pernas', 'Glúteos', 'Pernas', 'Glúteos', 'Panturrilha', 'Pernas', 'Glúteos'] };
  switch (dias) {
    case 2: return [
      { nome: 'Treino A — Parte de cima', grupos: ['Peito', 'Costas', 'Ombros', 'Peito', 'Costas', 'Bíceps', 'Tríceps', 'Ombros'] },
      { nome: 'Treino B — Pernas e Glúteos', grupos: ['Pernas', 'Pernas', 'Glúteos', 'Pernas', 'Glúteos', 'Panturrilha', 'Pernas', 'Glúteos'] }
    ];
    case 3: return [A, B, C];
    case 4: return [A, B, C,
      { nome: 'Treino D — Ombros e Abdômen', grupos: ['Ombros', 'Ombros', 'Abdômen', 'Ombros', 'Abdômen', 'Ombros', 'Abdômen', 'Ombros'] }
    ];
    case 5: return [
      { nome: 'Treino A — Peito', grupos: ['Peito', 'Peito', 'Peito', 'Peito', 'Peito', 'Peito', 'Peito', 'Peito'] },
      { nome: 'Treino B — Costas', grupos: ['Costas', 'Costas', 'Costas', 'Costas', 'Costas', 'Antebraço', 'Costas', 'Costas'] },
      { nome: 'Treino C — Pernas e Glúteos', grupos: ['Pernas', 'Pernas', 'Glúteos', 'Pernas', 'Glúteos', 'Panturrilha', 'Pernas', 'Glúteos'] },
      { nome: 'Treino D — Ombros e Abdômen', grupos: ['Ombros', 'Ombros', 'Abdômen', 'Ombros', 'Abdômen', 'Ombros', 'Abdômen', 'Ombros'] },
      { nome: 'Treino E — Braços', grupos: ['Bíceps', 'Tríceps', 'Bíceps', 'Tríceps', 'Bíceps', 'Tríceps', 'Antebraço', 'Antebraço'] }
    ];
    default: return [A, B, C];
  }
}

// Séries, repetições e descanso conforme objetivo e nível
function prescricao(objetivo, nivel) {
  const series = nivel === 'iniciante' ? 3 : 4;
  if (objetivo === 'emagrecer') return { series: 3, reps: '15-20', descanso: '30-45s' };
  if (objetivo === 'tonificar') return { series: 3, reps: '12-15', descanso: '45s' };
  return { series, reps: '8-12', descanso: '60-90s' }; // hipertrofia
}

function qtdExercicios(nivel) {
  return nivel === 'iniciante' ? 5 : nivel === 'intermediario' ? 6 : 7;
}

// Sorteia um exercício do grupo, priorizando compostos e evitando repetições
function sortearExercicio(grupo, permitidos, usadosDia, usadosPlano) {
  let pool = EXERCICIOS.filter(e =>
    e.grupo === grupo &&
    (!permitidos || permitidos.includes(e.equip)) &&
    !usadosDia.has(e.id)
  );
  if (!pool.length) return null;
  const frescos = pool.filter(e => !usadosPlano.has(e.id));
  if (frescos.length) pool = frescos;
  // compostos têm prioridade, com um pouco de aleatoriedade para variar o plano
  pool.sort((a, b) =>
    ((COMPOSTOS.has(a.id) ? 0 : 1) + Math.random() * 1.4) -
    ((COMPOSTOS.has(b.id) ? 0 : 1) + Math.random() * 1.4)
  );
  return pool[0];
}

function gerarPlano(resp) {
  const permitidos = EQUIP_LOCAL[resp.equip];
  const presc = prescricao(resp.objetivo, resp.nivel);
  const usadosPlano = new Set();
  let dias = planoBase(resp.dias);

  // foco: dia de pernas/glúteos (ou de cima) vem primeiro e ganha +1 exercício
  const ehInferior = d => /Pernas|Glúteos/.test(d.nome);
  if (resp.foco === 'inferior') dias = [...dias.filter(ehInferior), ...dias.filter(d => !ehInferior(d))];
  if (resp.foco === 'superior') dias = [...dias.filter(d => !ehInferior(d)), ...dias.filter(ehInferior)];
  // reordena as letras (A, B, C...) conforme a nova ordem
  dias = dias.map((d, i) => ({ ...d, nome: d.nome.replace(/^Treino \w/, 'Treino ' + 'ABCDE'[i]) }));

  const gerados = dias.map(dia => {
    let alvo = qtdExercicios(resp.nivel);
    if (resp.foco === 'inferior' && ehInferior(dia)) alvo += 1;
    if (resp.foco === 'superior' && !ehInferior(dia)) alvo += 1;

    const usadosDia = new Set();
    const itens = [];

    for (const grupo of dia.grupos) {
      if (itens.length >= alvo) break;
      let ex = sortearExercicio(grupo, permitidos, usadosDia, usadosPlano);
      if (!ex && SUBSTITUTOS[grupo]) ex = sortearExercicio(SUBSTITUTOS[grupo], permitidos, usadosDia, usadosPlano);
      if (!ex) continue;
      usadosDia.add(ex.id);
      usadosPlano.add(ex.id);
      const ehAbdomen = ex.grupo === 'Abdômen';
      itens.push({
        ex: ex.id,
        series: ehAbdomen ? 3 : presc.series,
        reps: ex.id === 'Plank' ? '30-60s' : (ehAbdomen ? '15-20' : presc.reps),
        carga: '',
        descanso: ehAbdomen ? '30s' : presc.descanso
      });
    }

    // extras
    if (resp.extras.includes('abdomen') && !itens.some(i => exercicioPorId(i.ex).grupo === 'Abdômen')) {
      const ab = sortearExercicio('Abdômen', permitidos, usadosDia, usadosPlano);
      if (ab) {
        usadosDia.add(ab.id); usadosPlano.add(ab.id);
        itens.push({ ex: ab.id, series: 3, reps: ab.id === 'Plank' ? '30-60s' : '15-20', carga: '', descanso: '30s' });
      }
    }
    if (resp.extras.includes('cardio')) {
      const cardio = sortearExercicio('Cardio', permitidos, usadosDia, usadosPlano);
      if (cardio) {
        usadosPlano.add(cardio.id);
        itens.push({ ex: cardio.id, series: 1, reps: resp.objetivo === 'emagrecer' ? '20-30 min' : '15 min', carga: '', descanso: '—' });
      }
    }

    return { nome: dia.nome, itens };
  });

  return gerados;
}

// ===================== UI DO GERADOR =====================
let planoGerado = null;
let respostasAtuais = null;

$('#btn-abrir-gerador').addEventListener('click', () => {
  $('#gerador-form').classList.remove('oculta');
  $('#gerador-preview').classList.add('oculta');
  abrirModal('#modal-gerador');
});

// chips do formulário (seleção única ou múltipla)
$$('#modal-gerador .opcoes').forEach(grupo => {
  grupo.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      if (grupo.classList.contains('multi')) {
        chip.classList.toggle('ativo');
      } else {
        grupo.querySelectorAll('.chip').forEach(c => c.classList.remove('ativo'));
        chip.classList.add('ativo');
      }
    });
  });
});

function lerFormulario() {
  const resp = { extras: [] };
  $$('#modal-gerador .opcoes').forEach(grupo => {
    const pergunta = grupo.dataset.pergunta;
    const ativos = [...grupo.querySelectorAll('.chip.ativo')].map(c => c.dataset.valor);
    if (pergunta === 'extras') resp.extras = ativos;
    else resp[pergunta] = pergunta === 'dias' ? parseInt(ativos[0]) : ativos[0];
  });
  return resp;
}

const NOMES_OBJ = { hipertrofia: 'ganhar músculo', emagrecer: 'emagrecer', tonificar: 'tonificar' };

function mostrarPreview() {
  planoGerado = gerarPlano(respostasAtuais);
  $('#preview-resumo').textContent =
    `${respostasAtuais.dias}x por semana · foco em ${NOMES_OBJ[respostasAtuais.objetivo]} · nível ${respostasAtuais.nivel}`;
  const lista = $('#preview-lista');
  lista.innerHTML = '';
  planoGerado.forEach(dia => {
    const bloco = document.createElement('div');
    bloco.className = 'preview-dia';
    bloco.innerHTML = `<h3>${dia.nome}</h3>` + dia.itens.map(i => {
      const ex = exercicioPorId(i.ex);
      return `<div class="preview-ex">
        <img src="${imgUrl(ex, 0)}" alt="" loading="lazy">
        <div><b>${ex.nome}</b><span>${i.series} × ${i.reps} · descanso ${i.descanso}</span></div>
      </div>`;
    }).join('');
    lista.appendChild(bloco);
  });
  $('#gerador-form').classList.add('oculta');
  $('#gerador-preview').classList.remove('oculta');
  $('#modal-gerador .modal-caixa').scrollTop = 0;
}

$('#btn-gerar').addEventListener('click', () => {
  respostasAtuais = lerFormulario();
  mostrarPreview();
});

$('#btn-regerar').addEventListener('click', mostrarPreview);

$('#btn-voltar-form').addEventListener('click', () => {
  $('#gerador-preview').classList.add('oculta');
  $('#gerador-form').classList.remove('oculta');
});

$('#btn-salvar-plano').addEventListener('click', () => {
  planoGerado.forEach(dia => {
    treinosDoPerfil().push({ id: novoId(), nome: dia.nome, itens: dia.itens, historico: [] });
  });
  salvar();
  renderTreinos();
  fecharModal('#modal-gerador');
  alert(`${planoGerado.length} treino${planoGerado.length > 1 ? 's' : ''} salvo${planoGerado.length > 1 ? 's' : ''} no perfil de ${perfil().nome}! 💪`);
});
