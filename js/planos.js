// ===================== PLANOS PRONTOS =====================
// Divisão ABCDE (5x na semana) transcrita do PDF do método Pacholok
// "Além da Genética". Séries, repetições, intervalos e técnicas de
// intensificação seguem exatamente o que está no material.

const PLANO_PDF = {
  id: 'pacholok-abcde',
  nome: 'ABCDE — 5x na semana',
  fonte: 'Método Pacholok · "Além da Genética"',
  aviso: 'Treino para intermediários e avançados. Se você ainda está no nível intermediário, ' +
         'não use todas as técnicas de intensificação logo de início.',

  aquecimento: [
    '5 a 10 minutos de esteira, bicicleta, escada ou elíptico.',
    'O aquecimento que mais importa é no próprio aparelho: faça 2 a 5 séries subindo a carga aos poucos até sentir articulação e músculo prontos.'
  ],

  intervalos: [
    'Séries longas (15-20 / 10-15 / 8-12 / 6-10) com 2 a 3 min: o objetivo é progredir carga. As 2 primeiras séries não vão até a falha; as 2 últimas vão.',
    'Séries curtas (30-45s de intervalo, tipo 3x8-12): vá até a falha em todas, sem se recuperar por completo. O estímulo aqui é metabólico.',
    'Procure não contar repetições — busque a falha dentro da faixa indicada.'
  ],

  tecnicas: [
    { nome: 'Progressão de carga', texto: 'Aumenta o peso a cada série, diminuindo as repetições.' },
    { nome: 'Drop set', texto: 'Chegou na falha, tira peso na hora e continua sem descansar.' },
    { nome: 'Rest pause', texto: 'Falhou, descansa 10-15 segundos e faz mais repetições com o mesmo peso.' },
    { nome: 'Bi-set', texto: 'Dois exercícios emendados, sem descanso entre eles.' },
    { nome: 'Pico de contração', texto: 'Segura 2 segundos na parte mais forte do movimento.' },
    { nome: 'Parciais após a falha', texto: 'Falhou no movimento completo, continua com repetições curtas.' },
    { nome: 'Strip set', texto: 'Drop set mudando também a velocidade da execução.' },
    { nome: 'FST-7', texto: '7 séries do mesmo exercício com 45s de intervalo, para encher o músculo de sangue.' },
    { nome: '3/7', texto: '3 reps, 15s de pausa, 4 reps, 15s… até chegar a 7 repetições.' },
    { nome: 'RM', texto: 'Máximo de repetições possíveis naquela série.' }
  ],

  dias: [
    {
      nome: 'Treino A — Panturrilha e Peito', dia: 'Segunda',
      itens: [
        { ex: 'Standing_Calf_Raises', series: 4, reps: '15-20 / 10-15 / 8-12 / 6-10', descanso: '1 min', tecnica: 'Progressão de carga · 2 drops na última série' },
        { ex: 'Seated_Calf_Raise', series: 3, reps: '10-15 / 8-12 / 6-10', descanso: '1 min', tecnica: 'Pico de contração 2s · 2 rest pause na última série' },
        { ex: 'Smith_Machine_Incline_Bench_Press', series: 4, reps: '15-20 / 10-15 / 8-12 / 6-10', descanso: '2-3 min', tecnica: 'Progressão de carga · strip set com mudança de velocidade na última' },
        { ex: 'Dumbbell_Bench_Press', series: 3, reps: '10-15 / 8-12 / 6-10', descanso: '1-2 min', tecnica: 'Progressão de carga · 2 drops na última série' },
        { ex: 'Incline_Dumbbell_Press', series: 3, reps: '8-12', descanso: '60s', tecnica: 'Bi-set com o crucifixo inclinado (sem descanso entre os dois)' },
        { ex: 'Incline_Dumbbell_Flyes', series: 3, reps: '8-12', descanso: '60s', tecnica: 'Bi-set — 2ª parte' },
        { ex: 'Decline_Barbell_Bench_Press', series: 3, reps: '8-12', descanso: '45s', tecnica: '' },
        { ex: 'Butterfly', series: 7, reps: '10-15', descanso: '45s', tecnica: 'FST-7' }
      ]
    },
    {
      nome: 'Treino B — Abdômen e Costas', dia: 'Terça',
      itens: [
        { ex: 'Decline_Crunch', series: 3, reps: 'RM', descanso: '45s', tecnica: 'Máximo de repetições possíveis' },
        { ex: 'Knee_Hip_Raise_On_Parallel_Bars', series: 3, reps: 'RM', descanso: '45s', tecnica: 'Máximo de repetições possíveis' },
        { ex: 'Bent_Over_Barbell_Row', series: 4, reps: '15-20 / 10-15 / 8-12 / 6-10', descanso: '2-3 min', tecnica: 'Progressão de carga · pegada pronada' },
        { ex: 'Seated_Cable_Rows', series: 3, reps: '10-15 / 8-12 / 6-10', descanso: '2-3 min', tecnica: 'Pegada aberta · progressão de carga · pico de contração 2s' },
        { ex: 'One-Arm_Dumbbell_Row', series: 3, reps: '8-12', descanso: '60s', tecnica: 'Pico de contração 2s' },
        { ex: 'Wide-Grip_Lat_Pulldown', series: 3, reps: '10-15 / 8-12 / 6-10', descanso: '90s', tecnica: 'Progressão de carga · pico 2s · 2 drops na última série' },
        { ex: 'Close-Grip_Front_Lat_Pulldown', series: 3, reps: '8-12', descanso: '45s', tecnica: 'Pico de contração 2s' },
        { ex: 'Barbell_Deadlift', series: 4, reps: '10-15 / 8-12 / 6-10 / 6-10', descanso: '2-3 min', tecnica: 'Meio terra · progressão de carga' },
        { ex: 'Hyperextensions_Back_Extensions', series: 3, reps: '8-12', descanso: '45s', tecnica: '' }
      ]
    },
    {
      nome: 'Treino C — Pernas', dia: 'Quarta',
      itens: [
        { ex: 'Barbell_Squat', series: 4, reps: '15-20 / 10-15 / 8-12 / 6-10', descanso: '2-3 min', tecnica: 'Progressão de carga' },
        { ex: 'Leg_Press', series: 4, reps: '8-12', descanso: '90s', tecnica: 'Leg 45° · 10 repetições parciais após a falha' },
        { ex: 'Leg_Extensions', series: 5, reps: '2x 15-20 / 2x 8-12 / 1x 6-10', descanso: '30s · 90s', tecnica: 'Pico de contração 2s · 3 drops na última série' },
        { ex: 'Lying_Leg_Curls', series: 5, reps: '15-20 / 10-15 / 8-12 / 2x 6-10', descanso: '1-2 min', tecnica: 'Progressão de carga · 2 rest pause nas duas últimas' },
        { ex: 'Seated_Leg_Curl', series: 5, reps: '10-15', descanso: '45s', tecnica: '' },
        { ex: 'Barbell_Hip_Thrust', series: 5, reps: '10-15', descanso: '60s', tecnica: 'Pico de contração 2s' },
        { ex: 'Thigh_Adductor', series: 5, reps: '10-15', descanso: '45s', tecnica: 'Bi-set com a abdutora · pico de contração 2s' },
        { ex: 'Thigh_Abductor', series: 5, reps: '10-15', descanso: '45s', tecnica: 'Bi-set — 2ª parte' }
      ]
    },
    {
      nome: 'Treino D — Panturrilha e Ombros', dia: 'Sexta',
      itens: [
        { ex: 'Standing_Calf_Raises', series: 4, reps: '15-20 / 10-15 / 8-12 / 6-10', descanso: '1 min', tecnica: 'Progressão de carga · 2 drops na última série' },
        { ex: 'Seated_Calf_Raise', series: 3, reps: '10-15 / 8-12 / 6-10', descanso: '1 min', tecnica: 'Pico de contração 2s · 2 rest pause na última série' },
        { ex: 'Dumbbell_Shoulder_Press', series: 4, reps: '15-20 / 10-15 / 8-12 / 6-10', descanso: '2-3 min', tecnica: 'Sentado · progressão de carga · 2 drops na última série' },
        { ex: 'Front_Cable_Raise', series: 3, reps: '15-20 / 8-12 / 6-10', descanso: '1 min', tecnica: 'Progressão de carga · 2 drops na última série' },
        { ex: 'Side_Lateral_Raise', series: 3, reps: '8-12', descanso: '45s', tecnica: 'Repetições parciais após a falha' },
        { ex: 'Side_Lateral_Raise', series: 3, reps: '8-12', descanso: '60s', tecnica: 'Bi-set com a remada alta' },
        { ex: 'Upright_Barbell_Row', series: 3, reps: '8-12', descanso: '60s', tecnica: 'Bi-set — 2ª parte' },
        { ex: 'Cable_Seated_Lateral_Raise', series: 3, reps: '8-12', descanso: '45s', tecnica: 'Unilateral · pico de contração 2s' }
      ]
    },
    {
      nome: 'Treino E — Abdômen e Braços', dia: 'Sábado',
      itens: [
        { ex: 'Decline_Crunch', series: 3, reps: 'RM', descanso: '45s', tecnica: 'Máximo de repetições possíveis' },
        { ex: 'Knee_Hip_Raise_On_Parallel_Bars', series: 3, reps: 'RM', descanso: '45s', tecnica: 'Máximo de repetições possíveis' },
        { ex: 'Barbell_Curl', series: 3, reps: '10-15 / 8-12 / 6-10', descanso: '1-2 min', tecnica: 'Progressão de carga · 2 drops na última série' },
        { ex: 'Machine_Preacher_Curls', series: 3, reps: '8-12', descanso: '60s', tecnica: '3/7' },
        { ex: 'Incline_Dumbbell_Curl', series: 4, reps: '8-12', descanso: '60s', tecnica: 'Pico de contração' },
        { ex: 'Cable_Hammer_Curls_-_Rope_Attachment', series: 3, reps: '8-12', descanso: '60s', tecnica: '' },
        { ex: 'Cable_Incline_Triceps_Extension', series: 3, reps: '10-15 / 8-12 / 6-10', descanso: '1-2 min', tecnica: 'Progressão de carga · parciais após a falha · 2 drops na última' },
        { ex: 'Triceps_Pushdown_-_Rope_Attachment', series: 4, reps: '8-12', descanso: '60s', tecnica: 'Pico de contração 2s' },
        { ex: 'Cable_Rope_Overhead_Triceps_Extension', series: 4, reps: '8-12', descanso: '60s', tecnica: 'Sentado · drop em todas as séries' }
      ]
    }
  ]
};

// Cada plano novo (de outro PDF) entra aqui e ganha um botão na home
// automaticamente, sem precisar mexer no HTML.
const PLANOS = [PLANO_PDF];

// ===================== UI =====================
let planoAberto = null;

function renderBotoesPlanos() {
  const wrap = $('#lista-planos');
  wrap.innerHTML = '';
  PLANOS.forEach((plano, i) => {
    const btn = document.createElement('button');
    btn.className = 'btn-largo ' + (i === 0 ? 'btn-primario' : 'btn-secundario');
    btn.textContent = 'Plano ' + plano.nome;
    btn.addEventListener('click', () => {
      planoAberto = plano;
      renderPlano(plano);
      $('#modal-plano').querySelector('.modal-caixa').scrollTop = 0;
      abrirModal('#modal-plano');
    });
    wrap.appendChild(btn);
  });
}

function renderPlano(plano) {
  $('#plano-nome').textContent = plano.nome;
  $('#plano-fonte').textContent = plano.fonte;
  $('#plano-aviso').textContent = plano.aviso;

  $('#plano-aquecimento').innerHTML = plano.aquecimento.map(t => `<li>${t}</li>`).join('');
  $('#plano-intervalos').innerHTML = plano.intervalos.map(t => `<li>${t}</li>`).join('');
  $('#plano-tecnicas').innerHTML = plano.tecnicas
    .map(t => `<li><b>${t.nome}:</b> ${t.texto}</li>`).join('');
  $('#btn-salvar-plano-pdf').textContent = `Salvar os ${plano.dias.length} treinos`;

  const lista = $('#plano-lista');
  lista.innerHTML = '';
  plano.dias.forEach(dia => {
    const bloco = document.createElement('div');
    bloco.className = 'preview-dia';
    bloco.innerHTML = `<h3>${dia.nome}</h3><p class="ex-meta">${dia.dia}</p>` + dia.itens.map(i => {
      const ex = exercicioPorId(i.ex);
      if (!ex) return '';
      return `<div class="preview-ex">
        <img src="${imgUrl(ex, 0)}" alt="" loading="lazy">
        <div>
          <b>${ex.nome}</b>
          <span>${i.series} × ${i.reps} · descanso ${i.descanso}</span>
          ${i.tecnica ? `<span class="tecnica">${i.tecnica}</span>` : ''}
        </div>
      </div>`;
    }).join('');
    lista.appendChild(bloco);
  });
}

$('#btn-salvar-plano-pdf').addEventListener('click', () => {
  if (!planoAberto) return;
  planoAberto.dias.forEach(dia => {
    treinosDoPerfil().push({
      id: novoId(),
      nome: dia.nome,
      itens: dia.itens.map(i => ({ ...i, carga: '' })),
      historico: []
    });
  });
  salvar();
  renderTreinos();
  fecharModal('#modal-plano');
  alert(`Os ${planoAberto.dias.length} treinos foram salvos no perfil de ${perfil().nome}! 💪🔥`);
});
