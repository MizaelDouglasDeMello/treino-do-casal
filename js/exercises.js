// Biblioteca de exercícios — imagens do free-exercise-db (domínio público)
const IMG_BASE = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/';

const GRUPOS = ['Peito', 'Costas', 'Pernas', 'Glúteos', 'Panturrilha', 'Ombros', 'Bíceps', 'Tríceps', 'Antebraço', 'Abdômen', 'Cardio'];

const EXERCICIOS = [
  // ============ PEITO ============
  {
    id: 'Barbell_Bench_Press_-_Medium_Grip', nome: 'Supino reto com barra', grupo: 'Peito', equip: 'Barra',
    passos: [
      'Deite no banco, segure a barra com as mãos um pouco mais abertas que os ombros.',
      'Desça a barra devagar até tocar levemente o meio do peito.',
      'Empurre a barra para cima até esticar os braços, sem travar os cotovelos.'
    ]
  },
  {
    id: 'Dumbbell_Bench_Press', nome: 'Supino reto com halteres', grupo: 'Peito', equip: 'Halteres',
    passos: [
      'Deite no banco com um halter em cada mão, na altura do peito.',
      'Empurre os halteres para cima até esticar os braços.',
      'Desça controlando até a altura do peito e repita.'
    ]
  },
  {
    id: 'Barbell_Incline_Bench_Press_-_Medium_Grip', nome: 'Supino inclinado com barra', grupo: 'Peito', equip: 'Barra',
    passos: [
      'Deite no banco inclinado (30–45°) e segure a barra na largura dos ombros.',
      'Desça a barra até a parte de cima do peito.',
      'Empurre para cima até esticar os braços.'
    ]
  },
  {
    id: 'Incline_Dumbbell_Press', nome: 'Supino inclinado com halteres', grupo: 'Peito', equip: 'Halteres',
    passos: [
      'Deite no banco inclinado com um halter em cada mão na altura do peito.',
      'Empurre os halteres para cima e junte-os levemente no topo.',
      'Desça devagar e repita.'
    ]
  },
  {
    id: 'Dumbbell_Flyes', nome: 'Crucifixo reto', grupo: 'Peito', equip: 'Halteres',
    passos: [
      'Deite no banco com os halteres acima do peito, palmas viradas uma para a outra.',
      'Abra os braços em arco, com cotovelos levemente dobrados, até sentir alongar o peito.',
      'Feche os braços no mesmo caminho, como se abraçasse alguém.'
    ]
  },
  {
    id: 'Butterfly', nome: 'Voador (peck deck)', grupo: 'Peito', equip: 'Máquina',
    passos: [
      'Sente na máquina com as costas apoiadas e segure as pegadas.',
      'Junte os braços à frente do peito apertando o peitoral.',
      'Volte devagar até sentir alongar e repita.'
    ]
  },
  {
    id: 'Cable_Crossover', nome: 'Crossover (polia alta)', grupo: 'Peito', equip: 'Polia',
    passos: [
      'Fique no meio das polias altas, um pé à frente, tronco levemente inclinado.',
      'Puxe os cabos para baixo e para frente, cruzando as mãos na frente do corpo.',
      'Volte devagar controlando o movimento.'
    ]
  },
  {
    id: 'Pushups', nome: 'Flexão de braço', grupo: 'Peito', equip: 'Peso do corpo',
    passos: [
      'Apoie mãos no chão na largura dos ombros, corpo reto da cabeça aos pés.',
      'Desça o peito até quase tocar o chão.',
      'Empurre o chão até esticar os braços.'
    ]
  },

  {
    id: 'Smith_Machine_Incline_Bench_Press', nome: 'Supino inclinado no Smith', grupo: 'Peito', equip: 'Máquina',
    passos: [
      'Coloque o banco inclinado (30–45°) sob a barra do Smith, na altura da parte de cima do peito.',
      'Destrave a barra e desça devagar até tocar levemente o peito.',
      'Empurre até esticar os braços, sem travar os cotovelos.'
    ]
  },
  {
    id: 'Decline_Barbell_Bench_Press', nome: 'Supino declinado', grupo: 'Peito', equip: 'Barra',
    passos: [
      'Deite no banco declinado prendendo bem as pernas nos apoios.',
      'Desça a barra até a parte de baixo do peito.',
      'Empurre para cima até esticar os braços.'
    ]
  },
  {
    id: 'Incline_Dumbbell_Flyes', nome: 'Crucifixo inclinado', grupo: 'Peito', equip: 'Halteres',
    passos: [
      'Deite no banco inclinado com os halteres acima do peito, palmas viradas uma para a outra.',
      'Abra os braços em arco, cotovelos levemente dobrados, até sentir alongar o peito.',
      'Feche no mesmo caminho, como se abraçasse alguém.'
    ]
  },

  // ============ COSTAS ============
  {
    id: 'Wide-Grip_Lat_Pulldown', nome: 'Puxada alta (pulley)', grupo: 'Costas', equip: 'Polia',
    passos: [
      'Sente na máquina e segure a barra com pegada aberta.',
      'Puxe a barra até a parte de cima do peito, levando os cotovelos para baixo.',
      'Suba a barra devagar até esticar os braços.'
    ]
  },
  {
    id: 'Pullups', nome: 'Barra fixa', grupo: 'Costas', equip: 'Peso do corpo',
    passos: [
      'Segure a barra com pegada aberta, palmas para frente.',
      'Puxe o corpo para cima até o queixo passar da barra.',
      'Desça controlando até esticar os braços.'
    ]
  },
  {
    id: 'Seated_Cable_Rows', nome: 'Remada baixa (triângulo)', grupo: 'Costas', equip: 'Polia',
    passos: [
      'Sente com os pés apoiados e segure o triângulo com os braços esticados.',
      'Puxe em direção à barriga, levando os cotovelos para trás e apertando as costas.',
      'Volte devagar sem curvar a lombar.'
    ]
  },
  {
    id: 'Bent_Over_Barbell_Row', nome: 'Remada curvada com barra', grupo: 'Costas', equip: 'Barra',
    passos: [
      'Incline o tronco à frente (~45°) com joelhos levemente dobrados e costas retas.',
      'Puxe a barra em direção à barriga, cotovelos junto ao corpo.',
      'Desça controlando até esticar os braços.'
    ]
  },
  {
    id: 'One-Arm_Dumbbell_Row', nome: 'Remada unilateral (serrote)', grupo: 'Costas', equip: 'Halteres',
    passos: [
      'Apoie joelho e mão no banco, segure o halter com o outro braço esticado.',
      'Puxe o halter até a lateral da barriga, cotovelo rente ao corpo.',
      'Desça devagar. Faça todas as repetições e troque de lado.'
    ]
  },
  {
    id: 'T-Bar_Row_with_Handle', nome: 'Remada cavalinho', grupo: 'Costas', equip: 'Barra',
    passos: [
      'Fique por cima da barra, incline o tronco e segure o triângulo.',
      'Puxe a barra em direção ao peito apertando as costas.',
      'Desça controlando sem mexer o tronco.'
    ]
  },
  {
    id: 'Barbell_Deadlift', nome: 'Levantamento terra', grupo: 'Costas', equip: 'Barra',
    passos: [
      'Com a barra no chão, agache e segure na largura dos ombros, costas retas.',
      'Levante empurrando o chão com as pernas, subindo a barra rente ao corpo.',
      'Fique em pé com o quadril à frente, depois desça controlando.'
    ]
  },
  {
    id: 'Hyperextensions_Back_Extensions', nome: 'Extensão lombar (banco romano)', grupo: 'Costas', equip: 'Banco',
    passos: [
      'Posicione as coxas no apoio com os pés presos e cruze os braços no peito.',
      'Desça o tronco à frente controlando.',
      'Suba até o corpo ficar alinhado, sem passar da linha reta.'
    ]
  },

  {
    id: 'Close-Grip_Front_Lat_Pulldown', nome: 'Puxada frente supinada', grupo: 'Costas', equip: 'Polia',
    passos: [
      'Sente na máquina e segure a barra com pegada supinada (palmas viradas para você), na largura dos ombros.',
      'Puxe a barra até a parte de cima do peito, levando os cotovelos para trás e para baixo.',
      'Suba devagar até esticar os braços, sem soltar a tensão das costas.'
    ]
  },

  // ============ PERNAS ============
  {
    id: 'Barbell_Squat', nome: 'Agachamento livre', grupo: 'Pernas', equip: 'Barra',
    passos: [
      'Apoie a barra nas costas (trapézio), pés na largura dos ombros.',
      'Agache empurrando o quadril para trás até as coxas ficarem paralelas ao chão.',
      'Suba empurrando o chão, mantendo o peito aberto e as costas retas.'
    ]
  },
  {
    id: 'Smith_Machine_Squat', nome: 'Agachamento no Smith', grupo: 'Pernas', equip: 'Máquina',
    passos: [
      'Posicione a barra do Smith nas costas, pés um pouco à frente do corpo.',
      'Agache até as coxas ficarem paralelas ao chão.',
      'Suba controlando sem travar os joelhos.'
    ]
  },
  {
    id: 'Goblet_Squat', nome: 'Agachamento goblet', grupo: 'Pernas', equip: 'Halteres',
    passos: [
      'Segure um halter (ou kettlebell) junto ao peito com as duas mãos.',
      'Agache mantendo o tronco ereto até as coxas ficarem paralelas.',
      'Suba empurrando o chão com o pé inteiro.'
    ]
  },
  {
    id: 'Leg_Press', nome: 'Leg press', grupo: 'Pernas', equip: 'Máquina',
    passos: [
      'Sente na máquina com os pés na plataforma na largura dos ombros.',
      'Desça a plataforma dobrando os joelhos até ~90°.',
      'Empurre de volta sem travar os joelhos no final.'
    ]
  },
  {
    id: 'Leg_Extensions', nome: 'Cadeira extensora', grupo: 'Pernas', equip: 'Máquina',
    passos: [
      'Sente com o rolo sobre os tornozelos e segure nas laterais.',
      'Estique as pernas até quase completar a extensão.',
      'Desça devagar controlando o peso.'
    ]
  },
  {
    id: 'Lying_Leg_Curls', nome: 'Mesa flexora', grupo: 'Pernas', equip: 'Máquina',
    passos: [
      'Deite de barriga para baixo com o rolo atrás dos tornozelos.',
      'Dobre os joelhos puxando o rolo em direção ao bumbum.',
      'Volte devagar até quase esticar as pernas.'
    ]
  },
  {
    id: 'Seated_Leg_Curl', nome: 'Cadeira flexora', grupo: 'Pernas', equip: 'Máquina',
    passos: [
      'Sente com o rolo sobre os tornozelos e as costas apoiadas.',
      'Dobre os joelhos puxando o rolo para baixo e para trás.',
      'Volte controlando o movimento.'
    ]
  },
  {
    id: 'Dumbbell_Lunges', nome: 'Afundo com halteres', grupo: 'Pernas', equip: 'Halteres',
    passos: [
      'Em pé, com um halter em cada mão, dê um passo à frente.',
      'Desça até o joelho de trás quase tocar o chão.',
      'Empurre com a perna da frente para voltar e alterne as pernas.'
    ]
  },
  {
    id: 'Romanian_Deadlift', nome: 'Stiff / terra romeno', grupo: 'Pernas', equip: 'Barra',
    passos: [
      'Em pé, segure a barra à frente das coxas, joelhos levemente dobrados.',
      'Desça a barra rente às pernas empurrando o quadril para trás, costas retas.',
      'Sinta alongar a parte de trás da coxa e suba apertando o glúteo.'
    ]
  },
  {
    id: 'Sumo_Deadlift', nome: 'Levantamento terra sumô', grupo: 'Pernas', equip: 'Barra',
    passos: [
      'Pés bem afastados, pontas para fora, segure a barra entre as pernas.',
      'Suba estendendo pernas e quadril ao mesmo tempo, costas retas.',
      'Desça controlando a barra rente ao corpo.'
    ]
  },
  {
    id: 'Thigh_Abductor', nome: 'Cadeira abdutora', grupo: 'Pernas', equip: 'Máquina',
    passos: [
      'Sente na máquina com as pernas juntas nos apoios.',
      'Abra as pernas contra a resistência o máximo que conseguir.',
      'Volte devagar sem deixar o peso bater.'
    ]
  },
  {
    id: 'Thigh_Adductor', nome: 'Cadeira adutora', grupo: 'Pernas', equip: 'Máquina',
    passos: [
      'Sente na máquina com as pernas abertas nos apoios.',
      'Feche as pernas apertando a parte interna das coxas.',
      'Volte devagar controlando o peso.'
    ]
  },

  // ============ GLÚTEOS ============
  {
    id: 'Barbell_Hip_Thrust', nome: 'Elevação pélvica com barra', grupo: 'Glúteos', equip: 'Barra',
    passos: [
      'Apoie as costas no banco com a barra sobre o quadril (use proteção).',
      'Empurre o quadril para cima até o corpo ficar reto, apertando o glúteo no topo.',
      'Desça controlando e repita.'
    ]
  },
  {
    id: 'Butt_Lift_Bridge', nome: 'Ponte de glúteo', grupo: 'Glúteos', equip: 'Peso do corpo',
    passos: [
      'Deite de costas com os joelhos dobrados e pés no chão.',
      'Eleve o quadril apertando o glúteo até o corpo ficar alinhado.',
      'Desça devagar sem encostar totalmente no chão.'
    ]
  },
  {
    id: 'Glute_Kickback', nome: 'Coice (quatro apoios)', grupo: 'Glúteos', equip: 'Peso do corpo',
    passos: [
      'Fique em quatro apoios com as costas retas.',
      'Chute uma perna para trás e para cima, apertando o glúteo.',
      'Volte controlando. Faça todas as repetições e troque de perna.'
    ]
  },
  {
    id: 'One-Legged_Cable_Kickback', nome: 'Coice na polia', grupo: 'Glúteos', equip: 'Polia',
    passos: [
      'Prenda a caneleira na polia baixa e segure no aparelho.',
      'Chute a perna para trás mantendo o tronco firme.',
      'Aperte o glúteo no final e volte devagar.'
    ]
  },
  {
    id: 'Step-up_with_Knee_Raise', nome: 'Subida no banco', grupo: 'Glúteos', equip: 'Banco',
    passos: [
      'Fique em frente a um banco ou caixa firme.',
      'Suba com uma perna e eleve o joelho da outra no topo.',
      'Desça controlando e alterne as pernas.'
    ]
  },

  // ============ PANTURRILHA ============
  {
    id: 'Standing_Calf_Raises', nome: 'Panturrilha em pé', grupo: 'Panturrilha', equip: 'Máquina',
    passos: [
      'Apoie os ombros na máquina com as pontas dos pés no degrau.',
      'Suba na ponta dos pés o máximo que conseguir.',
      'Desça devagar até sentir alongar a panturrilha.'
    ]
  },
  {
    id: 'Seated_Calf_Raise', nome: 'Panturrilha sentado', grupo: 'Panturrilha', equip: 'Máquina',
    passos: [
      'Sente com o apoio sobre as coxas e as pontas dos pés no degrau.',
      'Eleve os calcanhares o máximo possível.',
      'Desça devagar alongando bem.'
    ]
  },
  {
    id: 'Calf_Press_On_The_Leg_Press_Machine', nome: 'Panturrilha no leg press', grupo: 'Panturrilha', equip: 'Máquina',
    passos: [
      'No leg press, apoie só as pontas dos pés na parte de baixo da plataforma.',
      'Empurre com as pontas dos pés esticando os tornozelos.',
      'Volte devagar alongando a panturrilha.'
    ]
  },

  {
    id: 'Smith_Machine_Calf_Raise', nome: 'Panturrilha em pé no Smith', grupo: 'Panturrilha', equip: 'Máquina',
    passos: [
      'Coloque um step embaixo da barra do Smith e apoie a barra no trapézio.',
      'Deixe os calcanhares descerem além da borda do step, alongando a panturrilha.',
      'Suba na ponta dos pés o mais alto que conseguir e desça devagar.'
    ]
  },

  // ============ OMBROS ============
  {
    id: 'Dumbbell_Shoulder_Press', nome: 'Desenvolvimento com halteres', grupo: 'Ombros', equip: 'Halteres',
    passos: [
      'Sente com um halter em cada mão na altura das orelhas.',
      'Empurre os halteres para cima até quase se tocarem.',
      'Desça controlando até a altura das orelhas.'
    ]
  },
  {
    id: 'Barbell_Shoulder_Press', nome: 'Desenvolvimento com barra', grupo: 'Ombros', equip: 'Barra',
    passos: [
      'Sente segurando a barra na altura do peito, pegada pouco mais aberta que os ombros.',
      'Empurre a barra para cima até esticar os braços.',
      'Desça devagar até a altura do queixo.'
    ]
  },
  {
    id: 'Arnold_Dumbbell_Press', nome: 'Desenvolvimento Arnold', grupo: 'Ombros', equip: 'Halteres',
    passos: [
      'Sente com os halteres à frente dos ombros, palmas viradas para você.',
      'Empurre para cima girando as palmas para frente durante a subida.',
      'Desça girando de volta para a posição inicial.'
    ]
  },
  {
    id: 'Side_Lateral_Raise', nome: 'Elevação lateral', grupo: 'Ombros', equip: 'Halteres',
    passos: [
      'Em pé, com um halter em cada mão ao lado do corpo.',
      'Eleve os braços para os lados até a altura dos ombros, cotovelos levemente dobrados.',
      'Desça devagar controlando o peso.'
    ]
  },
  {
    id: 'Front_Dumbbell_Raise', nome: 'Elevação frontal', grupo: 'Ombros', equip: 'Halteres',
    passos: [
      'Em pé, halteres à frente das coxas, palmas para baixo.',
      'Eleve um braço à frente até a altura do ombro.',
      'Desça controlando e alterne os braços.'
    ]
  },
  {
    id: 'Reverse_Flyes', nome: 'Crucifixo invertido', grupo: 'Ombros', equip: 'Halteres',
    passos: [
      'Incline o tronco à frente com um halter em cada mão.',
      'Abra os braços para os lados apertando as escápulas.',
      'Volte devagar sem balançar o corpo.'
    ]
  },
  {
    id: 'Face_Pull', nome: 'Face pull (polia)', grupo: 'Ombros', equip: 'Polia',
    passos: [
      'Segure a corda na polia alta com as duas mãos.',
      'Puxe em direção ao rosto abrindo os cotovelos para os lados.',
      'Volte controlando o movimento.'
    ]
  },
  {
    id: 'Upright_Barbell_Row', nome: 'Remada alta', grupo: 'Ombros', equip: 'Barra',
    passos: [
      'Em pé, segure a barra à frente do corpo com pegada fechada.',
      'Puxe a barra rente ao corpo até a altura do peito, cotovelos para cima.',
      'Desça devagar e repita.'
    ]
  },
  {
    id: 'Dumbbell_Shrug', nome: 'Encolhimento (trapézio)', grupo: 'Ombros', equip: 'Halteres',
    passos: [
      'Em pé, com um halter em cada mão ao lado do corpo.',
      'Encolha os ombros em direção às orelhas.',
      'Segure 1 segundo no topo e desça devagar.'
    ]
  },

  {
    id: 'Front_Cable_Raise', nome: 'Elevação frontal na corda', grupo: 'Ombros', equip: 'Polia',
    passos: [
      'Prenda a corda na polia baixa e segure uma ponta em cada mão, de costas para o aparelho.',
      'Levante os braços esticados até a altura dos olhos, abrindo um pouco a corda no final.',
      'Desça devagar controlando o peso.'
    ]
  },
  {
    id: 'Cable_Seated_Lateral_Raise', nome: 'Elevação lateral unilateral no cabo', grupo: 'Ombros', equip: 'Polia',
    passos: [
      'Fique de lado para a polia baixa e segure a pegada com a mão mais distante, passando à frente do corpo.',
      'Levante o braço para o lado até a altura do ombro, com o cotovelo levemente dobrado.',
      'Segure o pico da contração e desça devagar.'
    ]
  },

  // ============ BÍCEPS ============
  {
    id: 'Barbell_Curl', nome: 'Rosca direta com barra', grupo: 'Bíceps', equip: 'Barra',
    passos: [
      'Em pé, segure a barra com as palmas para cima, na largura dos ombros.',
      'Dobre os cotovelos levando a barra até os ombros, sem mexer o tronco.',
      'Desça devagar até esticar os braços.'
    ]
  },
  {
    id: 'EZ-Bar_Curl', nome: 'Rosca com barra W', grupo: 'Bíceps', equip: 'Barra W',
    passos: [
      'Segure a barra W nas pegadas anguladas, cotovelos junto ao corpo.',
      'Suba a barra até os ombros contraindo o bíceps.',
      'Desça controlando até esticar os braços.'
    ]
  },
  {
    id: 'Dumbbell_Alternate_Bicep_Curl', nome: 'Rosca alternada', grupo: 'Bíceps', equip: 'Halteres',
    passos: [
      'Em pé, com um halter em cada mão ao lado do corpo.',
      'Suba um halter girando a palma para cima durante o movimento.',
      'Desça devagar e alterne os braços.'
    ]
  },
  {
    id: 'Hammer_Curls', nome: 'Rosca martelo', grupo: 'Bíceps', equip: 'Halteres',
    passos: [
      'Segure os halteres com as palmas viradas uma para a outra.',
      'Suba os halteres mantendo as palmas nessa posição (como um martelo).',
      'Desça controlando até esticar os braços.'
    ]
  },
  {
    id: 'Concentration_Curls', nome: 'Rosca concentrada', grupo: 'Bíceps', equip: 'Halteres',
    passos: [
      'Sente e apoie o cotovelo na parte interna da coxa.',
      'Suba o halter até o ombro contraindo o bíceps.',
      'Desça devagar. Faça todas as repetições e troque de braço.'
    ]
  },
  {
    id: 'Preacher_Curl', nome: 'Rosca Scott', grupo: 'Bíceps', equip: 'Banco Scott',
    passos: [
      'Apoie os braços no banco Scott segurando a barra.',
      'Suba a barra até contrair totalmente o bíceps.',
      'Desça devagar até quase esticar os braços.'
    ]
  },
  {
    id: 'Standing_Biceps_Cable_Curl', nome: 'Rosca na polia', grupo: 'Bíceps', equip: 'Polia',
    passos: [
      'Segure a barra na polia baixa com as palmas para cima.',
      'Dobre os cotovelos levando a barra até os ombros.',
      'Volte controlando a descida.'
    ]
  },

  {
    id: 'Incline_Dumbbell_Curl', nome: 'Rosca com halteres no banco 45°', grupo: 'Bíceps', equip: 'Halteres',
    passos: [
      'Sente no banco inclinado a 45° e deixe os braços soltos ao lado do corpo, com um halter em cada mão.',
      'Suba os halteres girando o punho, sem tirar o cotovelo do lugar.',
      'Segure o pico da contração e desça devagar até esticar bem o braço.'
    ]
  },
  {
    id: 'Machine_Preacher_Curls', nome: 'Rosca Scott na máquina', grupo: 'Bíceps', equip: 'Máquina',
    passos: [
      'Ajuste o banco para que a axila fique apoiada na parte de cima do apoio.',
      'Suba a pegada contraindo o bíceps, sem levantar os cotovelos do apoio.',
      'Desça devagar até quase esticar o braço e repita.'
    ]
  },
  {
    id: 'Cable_Hammer_Curls_-_Rope_Attachment', nome: 'Rosca com corda na polia', grupo: 'Bíceps', equip: 'Polia',
    passos: [
      'Prenda a corda na polia baixa e segure uma ponta em cada mão, palmas viradas uma para a outra.',
      'Suba a corda mantendo os cotovelos colados no corpo.',
      'Desça devagar controlando a volta.'
    ]
  },

  // ============ TRÍCEPS ============
  {
    id: 'Triceps_Pushdown', nome: 'Tríceps pulley (barra)', grupo: 'Tríceps', equip: 'Polia',
    passos: [
      'Segure a barra na polia alta com os cotovelos colados ao corpo.',
      'Empurre a barra para baixo até esticar os braços.',
      'Volte devagar só até a altura do peito, sem abrir os cotovelos.'
    ]
  },
  {
    id: 'Triceps_Pushdown_-_Rope_Attachment', nome: 'Tríceps corda', grupo: 'Tríceps', equip: 'Polia',
    passos: [
      'Segure a corda na polia alta, cotovelos junto ao corpo.',
      'Empurre para baixo afastando as pontas da corda no final.',
      'Volte controlando sem mexer os cotovelos.'
    ]
  },
  {
    id: 'Lying_Triceps_Press', nome: 'Tríceps testa', grupo: 'Tríceps', equip: 'Barra W',
    passos: [
      'Deite no banco segurando a barra acima do peito.',
      'Dobre os cotovelos descendo a barra em direção à testa.',
      'Estique os braços de volta sem mexer os ombros.'
    ]
  },
  {
    id: 'Standing_Dumbbell_Triceps_Extension', nome: 'Tríceps francês', grupo: 'Tríceps', equip: 'Halteres',
    passos: [
      'Segure um halter com as duas mãos acima da cabeça.',
      'Desça o halter por trás da cabeça dobrando os cotovelos.',
      'Estique os braços de volta contraindo o tríceps.'
    ]
  },
  {
    id: 'Dips_-_Triceps_Version', nome: 'Mergulho nas paralelas', grupo: 'Tríceps', equip: 'Peso do corpo',
    passos: [
      'Segure nas barras paralelas com os braços esticados e corpo vertical.',
      'Desça dobrando os cotovelos até ~90°.',
      'Empurre para cima até esticar os braços.'
    ]
  },
  {
    id: 'Bench_Dips', nome: 'Mergulho no banco', grupo: 'Tríceps', equip: 'Banco',
    passos: [
      'Apoie as mãos na beirada do banco atrás do corpo, pernas esticadas à frente.',
      'Desça o corpo dobrando os cotovelos até ~90°.',
      'Empurre de volta até esticar os braços.'
    ]
  },

  {
    id: 'Cable_Incline_Triceps_Extension', nome: 'Tríceps testa com corda no banco 45°', grupo: 'Tríceps', equip: 'Polia',
    passos: [
      'Coloque um banco inclinado de costas para a polia baixa e segure a corda com as duas mãos atrás da cabeça.',
      'Estique os braços para cima e para frente, mantendo os cotovelos parados.',
      'Volte devagar até sentir alongar o tríceps.'
    ]
  },
  {
    id: 'Cable_Rope_Overhead_Triceps_Extension', nome: 'Tríceps francês com corda', grupo: 'Tríceps', equip: 'Polia',
    passos: [
      'De costas para a polia, segure a corda acima da cabeça com os cotovelos apontados para frente.',
      'Estique os braços para a frente abrindo a corda no final do movimento.',
      'Volte devagar sem deixar os cotovelos abrirem.'
    ]
  },

  // ============ ANTEBRAÇO ============
  {
    id: 'Palms-Up_Barbell_Wrist_Curl_Over_A_Bench', nome: 'Rosca de punho', grupo: 'Antebraço', equip: 'Barra',
    passos: [
      'Apoie os antebraços no banco com as palmas para cima segurando a barra.',
      'Suba a barra dobrando apenas os punhos.',
      'Desça devagar deixando a barra rolar até os dedos.'
    ]
  },
  {
    id: 'Reverse_Barbell_Curl', nome: 'Rosca inversa', grupo: 'Antebraço', equip: 'Barra',
    passos: [
      'Segure a barra com as palmas viradas para baixo.',
      'Suba a barra até a altura dos ombros mantendo os punhos firmes.',
      'Desça controlando até esticar os braços.'
    ]
  },

  // ============ ABDÔMEN ============
  {
    id: 'Crunches', nome: 'Abdominal supra', grupo: 'Abdômen', equip: 'Peso do corpo',
    passos: [
      'Deite de costas com joelhos dobrados e mãos atrás da cabeça.',
      'Suba o tronco contraindo o abdômen, sem puxar o pescoço.',
      'Desça devagar sem relaxar totalmente.'
    ]
  },
  {
    id: 'Plank', nome: 'Prancha', grupo: 'Abdômen', equip: 'Peso do corpo',
    passos: [
      'Apoie antebraços e pontas dos pés no chão, corpo reto.',
      'Contraia o abdômen e o glúteo, sem deixar o quadril cair.',
      'Segure pelo tempo definido respirando normalmente.'
    ]
  },
  {
    id: 'Hanging_Leg_Raise', nome: 'Elevação de pernas na barra', grupo: 'Abdômen', equip: 'Barra fixa',
    passos: [
      'Pendure na barra fixa com os braços esticados.',
      'Eleve as pernas esticadas (ou joelhos dobrados) até a altura do quadril.',
      'Desça devagar sem balançar o corpo.'
    ]
  },
  {
    id: 'Flat_Bench_Lying_Leg_Raise', nome: 'Elevação de pernas no banco', grupo: 'Abdômen', equip: 'Banco',
    passos: [
      'Deite no banco segurando atrás da cabeça, pernas esticadas para fora.',
      'Eleve as pernas até apontarem para o teto.',
      'Desça devagar sem encostar no chão.'
    ]
  },
  {
    id: 'Russian_Twist', nome: 'Rotação russa', grupo: 'Abdômen', equip: 'Peso do corpo',
    passos: [
      'Sente com os joelhos dobrados e tronco levemente inclinado para trás.',
      'Gire o tronco de um lado para o outro tocando o chão ao lado do quadril.',
      'Mantenha o abdômen contraído o tempo todo.'
    ]
  },
  {
    id: 'Oblique_Crunches', nome: 'Abdominal oblíquo', grupo: 'Abdômen', equip: 'Peso do corpo',
    passos: [
      'Deite de costas com as pernas viradas para um lado.',
      'Suba o tronco contraindo a lateral do abdômen.',
      'Desça devagar. Faça todas as repetições e troque de lado.'
    ]
  },
  {
    id: 'Ab_Crunch_Machine', nome: 'Abdominal na máquina', grupo: 'Abdômen', equip: 'Máquina',
    passos: [
      'Sente na máquina e segure as pegadas.',
      'Flexione o tronco à frente contraindo o abdômen.',
      'Volte devagar controlando o peso.'
    ]
  },
  {
    id: 'Air_Bike', nome: 'Abdominal bicicleta', grupo: 'Abdômen', equip: 'Peso do corpo',
    passos: [
      'Deite com as mãos atrás da cabeça e pernas elevadas.',
      'Leve o cotovelo em direção ao joelho oposto, alternando os lados.',
      'Mantenha um ritmo constante como se pedalasse.'
    ]
  },
  {
    id: 'Mountain_Climbers', nome: 'Escalador', grupo: 'Abdômen', equip: 'Peso do corpo',
    passos: [
      'Fique em posição de flexão com os braços esticados.',
      'Traga um joelho em direção ao peito e alterne rapidamente as pernas.',
      'Mantenha o quadril baixo e o abdômen firme.'
    ]
  },

  {
    id: 'Decline_Crunch', nome: 'Abdominal supra na prancha', grupo: 'Abdômen', equip: 'Banco',
    passos: [
      'Deite na prancha declinada e prenda bem as pernas nos apoios.',
      'Enrole o tronco levando as costelas em direção ao quadril, sem puxar o pescoço.',
      'Desça devagar até quase encostar as costas e repita.'
    ]
  },
  {
    id: 'Knee_Hip_Raise_On_Parallel_Bars', nome: 'Abdominal infra na torre', grupo: 'Abdômen', equip: 'Paralelas',
    passos: [
      'Apoie os antebraços na torre (paralelas) com o corpo solto e as costas apoiadas.',
      'Traga os joelhos em direção ao peito enrolando o quadril para cima.',
      'Desça devagar sem balançar o corpo.'
    ]
  },

  // ============ CARDIO ============
  {
    id: 'Running_Treadmill', nome: 'Esteira', grupo: 'Cardio', equip: 'Máquina',
    passos: [
      'Comece caminhando para aquecer (3–5 min).',
      'Aumente a velocidade ou inclinação conforme o treino.',
      'Termine reduzindo o ritmo aos poucos.'
    ]
  },
  {
    id: 'Bicycling_Stationary', nome: 'Bicicleta ergométrica', grupo: 'Cardio', equip: 'Máquina',
    passos: [
      'Ajuste o banco na altura do quadril.',
      'Pedale no ritmo e resistência definidos no treino.',
      'Mantenha a postura ereta e o abdômen firme.'
    ]
  },
  {
    id: 'Elliptical_Trainer', nome: 'Elíptico', grupo: 'Cardio', equip: 'Máquina',
    passos: [
      'Suba no aparelho e segure nas alças móveis.',
      'Movimente pernas e braços em ritmo constante.',
      'Ajuste a resistência conforme o objetivo.'
    ]
  },
  {
    id: 'Rope_Jumping', nome: 'Pular corda', grupo: 'Cardio', equip: 'Corda',
    passos: [
      'Segure a corda com os cotovelos junto ao corpo.',
      'Pule baixo, na ponta dos pés, girando a corda com os punhos.',
      'Mantenha um ritmo constante.'
    ]
  },
  {
    id: 'Rowing_Stationary', nome: 'Remo ergômetro', grupo: 'Cardio', equip: 'Máquina',
    passos: [
      'Sente com os pés presos e segure a pegada com os braços esticados.',
      'Empurre com as pernas e depois puxe a pegada até a barriga.',
      'Volte esticando os braços primeiro e dobrando as pernas depois.'
    ]
  }
];

function exercicioPorId(id) {
  return EXERCICIOS.find(e => e.id === id);
}

function imgUrl(ex, frame) {
  return IMG_BASE + ex.id + '/' + frame + '.jpg';
}
