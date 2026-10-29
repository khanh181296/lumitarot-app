import type { MajorId } from '../deck'
import type { CardText } from './types'

export const PT_MAJOR: Record<MajorId, CardText> = {
  fool: {
    name: 'O Louco',
    up: ['novos começos', 'confiança', 'espontaneidade', 'salto de fé'],
    rev: ['imprudência', 'hesitação', 'ingenuidade', 'um começo perdido'],
    upright:
      'Um capítulo novo se abre e você não precisa de todas as respostas para começar. O Louco segue de coração aberto, confiando que o caminho vai ensinar o que for preciso.',
    reversed:
      'Talvez você esteja se jogando sem olhar, ou se segurando por medo. Busque o meio: mantenha a coragem e acrescente um pouco de cuidado.',
    love: 'Um começo leve e divertido, ou a chance de se apaixonar de um jeito novo.',
    work: 'Um trabalho, projeto ou caminho nunca tentado; aprenda enquanto faz.',
    advice: 'Diga sim à aventura, mas leve o essencial.',
  },
  magician: {
    name: 'O Mago',
    up: ['força de vontade', 'habilidade', 'manifestação', 'foco'],
    rev: ['energia dispersa', 'manipulação', 'talento não usado', 'engano'],
    upright:
      'Tudo de que você precisa já está na mesa. O Mago transforma intenção em ação: diga o que quer e coloque suas habilidades para trabalhar.',
    reversed:
      'Há talento parado, ou alguém promete mais do que pode cumprir. Revise os motivos, inclusive os seus.',
    love: 'Atração clara e confiante; diga o que quer em vez de insinuar.',
    work: 'Bom momento para apresentar, lançar ou mostrar do que é capaz.',
    advice: 'Escolha um objetivo e aponte todas as ferramentas para ele.',
  },
  highPriestess: {
    name: 'A Sacerdotisa',
    up: ['intuição', 'mistério', 'saber interior', 'silêncio'],
    rev: ['segredos', 'ignorar a intuição', 'confusão', 'pensamento raso'],
    upright:
      'A resposta é mais silenciosa do que você imagina. A Sacerdotisa pede que você escute por dentro, note sonhos e sinais e espere antes de agir.',
    reversed:
      'Talvez você esteja ignorando o instinto ou algo esteja escondido. Abra espaço para o silêncio e a verdade aparece.',
    love: 'Sentimentos não ditos; um laço que cresce com paciência.',
    work: 'Guarde os planos por enquanto e confie no que você percebe das pessoas.',
    advice: 'Fique quieto o bastante para se ouvir.',
  },
  empress: {
    name: 'A Imperatriz',
    up: ['abundância', 'cuidado', 'criatividade', 'beleza'],
    rev: ['bloqueio criativo', 'dependência', 'descuidar de si', 'superproteção'],
    upright:
      'A vida está madura e crescendo. A Imperatriz traz conforto, prazer e ideias férteis; cuide do que você ama e isso floresce.',
    reversed:
      'Talvez você esteja dando tanto que secou, ou a criatividade travou. Cuide primeiro do seu próprio jardim.',
    love: 'Carinho, afeto e um cuidado mais profundo; às vezes notícias de família.',
    work: 'Projetos criativos prosperam; deixe as ideias crescerem sem forçar.',
    advice: 'Nutra a si mesmo como nutre os outros.',
  },
  emperor: {
    name: 'O Imperador',
    up: ['estrutura', 'autoridade', 'estabilidade', 'liderança'],
    rev: ['controle', 'rigidez', 'dominação', 'falta de disciplina'],
    upright:
      'A ordem traz segurança. O Imperador constrói bases firmes com regras, planos e liderança constante; assuma o comando do que é seu.',
    reversed:
      'A estrutura virou prisão, ou não há estrutura nenhuma. Veja onde o controle está apertado ou solto demais.',
    love: 'Compromisso e proteção; cuide para que o cuidado não vire controle.',
    work: 'Lidere com um plano claro; um chefe ou mentor terá papel importante.',
    advice: 'Defina limites e mantenha-os com gentileza.',
  },
  hierophant: {
    name: 'O Hierofante',
    up: ['tradição', 'orientação', 'aprendizado', 'valores comuns'],
    rev: ['rebeldia', 'dogma', 'caminhos diferentes', 'questionar regras'],
    upright:
      'Há sabedoria no que já foi testado. O Hierofante aponta para mestres, rituais e comunidades que ajudam você a crescer.',
    reversed:
      'As regras antigas talvez não sirvam mais. Tudo bem questionar e seguir seu caminho, se souber o porquê.',
    love: 'Um laço sério e tradicional; às vezes casamento ou conhecer a família.',
    work: 'Estudo, certificação ou um mentor; siga o método comprovado.',
    advice: 'Aprenda bem as regras antes de quebrá-las.',
  },
  lovers: {
    name: 'Os Enamorados',
    up: ['amor', 'união', 'escolha', 'sintonia'],
    rev: ['desarmonia', 'desequilíbrio', 'escolha difícil', 'valores diferentes'],
    upright:
      'Uma conexão significativa ou uma escolha do coração. Os Enamorados pedem que você escolha o que combina de verdade com seus valores.',
    reversed:
      'Algo está fora de equilíbrio entre você e outra pessoa, ou entre cabeça e coração. Uma conversa sincera devolve a harmonia.',
    love: 'Atração profunda e parceria; uma relação que parece feita sob medida.',
    work: 'Uma parceria ou decisão que precisa seguir seus valores.',
    advice: 'Escolha com o seu ser inteiro.',
  },
  chariot: {
    name: 'O Carro',
    up: ['determinação', 'vitória', 'força de vontade', 'impulso'],
    rev: ['falta de rumo', 'agressividade', 'obstáculos', 'perder o controle'],
    upright:
      'Você vence segurando as rédeas. O Carro traz garra e disciplina para levar forças opostas na mesma direção.',
    reversed:
      'Talvez você esteja puxado em duas direções ou forçando demais. Pare, escolha um rumo e volte a conduzir.',
    love: 'Seguir em frente juntos; tome a iniciativa no que deseja.',
    work: 'Supere os desafios; o sucesso vem do foco e da persistência.',
    advice: 'Mantenha os olhos no destino.',
  },
  strength: {
    name: 'A Força',
    up: ['coragem', 'paciência', 'compaixão', 'força interior'],
    rev: ['insegurança', 'pouca energia', 'emoção à flor da pele', 'dúvida'],
    upright:
      'A verdadeira força é suave. Como a mulher que acalma o leão, você enfrenta o medo e a raiva com paciência e vence sem forçar.',
    reversed:
      'A dúvida ou a frustração estão ganhando espaço. Seja gentil com você; a confiança volta aos poucos.',
    love: 'Paciência e ternura curam a tensão; um amor corajoso e doce.',
    work: 'Mantenha a calma sob pressão; sua firmeza conquista respeito.',
    advice: 'Conduza com o coração sereno, não com a voz alta.',
  },
  hermit: {
    name: 'O Eremita',
    up: ['solidão', 'reflexão', 'guia interior', 'sabedoria'],
    rev: ['isolamento', 'solidão não desejada', 'retraimento', 'perder o caminho'],
    upright:
      'Afaste-se do barulho. O Eremita carrega a própria lanterna: o tempo a sós traz a clareza que os dias corridos escondem.',
    reversed:
      'A solidão virou isolamento, ou você está fugindo do trabalho interior. Procure alguém, ou abra espaço real para refletir.',
    love: 'Hora de se entender antes ou dentro de um relacionamento.',
    work: 'Trabalho profundo e concentrado; busque um mentor, não a multidão.',
    advice: 'Faça silêncio e siga a sua própria luz.',
  },
  wheel: {
    name: 'A Roda da Fortuna',
    up: ['mudança', 'ciclos', 'sorte', 'virada'],
    rev: ['má fase', 'resistir à mudança', 'padrões repetidos', 'contratempos'],
    upright: 'A roda gira e a sorte muda a seu favor. Acompanhe a mudança: o que vai, volta.',
    reversed:
      'Uma fase de baixa ou um padrão que se repete. Você não para a roda, mas pode mudar a forma de reagir.',
    love: 'Encontros que parecem destino ou uma nova fase na relação.',
    work: 'Oportunidades inesperadas; o momento está do seu lado.',
    advice: 'Flua com a mudança em vez de lutar.',
  },
  justice: {
    name: 'A Justiça',
    up: ['equilíbrio', 'verdade', 'causa e efeito', 'responsabilidade'],
    rev: ['injustiça', 'desonestidade', 'fugir da responsabilidade', 'parcialidade'],
    upright:
      'O que é verdadeiro e justo vai aparecer. A Justiça pesa cada escolha; aja com integridade e o resultado vai acompanhar.',
    reversed:
      'Algo parece injusto, ou alguém foge da responsabilidade. Seja honesto consigo sobre a sua parte.',
    love: 'Equilíbrio e honestidade no casal; acordos justos.',
    work: 'Contratos e questões legais andam bem quando há honestidade.',
    advice: 'Faça o certo, mesmo sem ninguém olhando.',
  },
  hangedMan: {
    name: 'O Enforcado',
    up: ['pausa', 'entrega', 'novo ponto de vista', 'soltar'],
    rev: ['estagnação', 'resistência', 'sacrifício inútil', 'indecisão'],
    upright:
      'O avanço vem ao parar. O Enforcado vê o mundo de cabeça para baixo e encontra uma resposta que só a paciência revela.',
    reversed:
      'Talvez você espere algo que não virá, ou resista a uma pausa necessária. Decida ou solte.',
    love: 'Dê espaço à relação; olhar do lado do outro muda tudo.',
    work: 'Um atraso que traz uma visão melhor; não force o resultado.',
    advice: 'Vire o problema de cabeça para baixo.',
  },
  death: {
    name: 'A Morte',
    up: ['fim', 'transformação', 'transição', 'abrir espaço'],
    rev: ['resistir à mudança', 'estagnação', 'medo do fim', 'apego'],
    upright:
      'Quase nunca literal, a Morte marca um fim que abre espaço para o novo. Deixe o capítulo antigo se fechar para o próximo começar.',
    reversed: 'Talvez você esteja se agarrando ao que já acabou. Segurar custa mais do que soltar.',
    love: 'A relação se transforma, ou um capítulo se encerra para algo mais saudável.',
    work: 'Termina um cargo ou projeto; um novo rumo está se formando.',
    advice: 'Solte o que já cumpriu sua estação.',
  },
  temperance: {
    name: 'A Temperança',
    up: ['equilíbrio', 'moderação', 'paciência', 'cura'],
    rev: ['excesso', 'desequilíbrio', 'impaciência', 'forças em conflito'],
    upright:
      'Misture o certo na medida certa. A Temperança une opostos com calma e o resultado é cura e harmonia.',
    reversed:
      'Algo passou do ponto: trabalho, comida, emoções ou gastos. Volte ao seu caminho do meio.',
    love: 'Um laço tranquilo construído com acordos.',
    work: 'Progresso constante e bom trabalho em equipe vencem a pressa.',
    advice: 'Vá devagar e encontre a mistura que funciona.',
  },
  devil: {
    name: 'O Diabo',
    up: ['apego', 'tentação', 'sombra', 'prisão'],
    rev: ['libertação', 'quebrar correntes', 'consciência', 'retomar o poder'],
    upright:
      'Algo prende você, e você poderia ir embora: um hábito, um desejo, um medo. As correntes da carta estão frouxas.',
    reversed:
      'Você começa a ver a corrente e a tirá-la. A liberdade de um padrão antigo está perto.',
    love: 'Atração intensa ou um laço pouco saudável; saiba a diferença.',
    work: 'Sentir-se preso por dinheiro ou cargo; veja o que realmente prende você.',
    advice: 'Nomeie o que controla você e afrouxe esse controle.',
  },
  tower: {
    name: 'A Torre',
    up: ['reviravolta', 'mudança repentina', 'revelação', 'despertar'],
    rev: ['evitar o desastre', 'medo da mudança', 'queda adiada', 'mudança interior'],
    upright:
      'O que foi construído em base frágil cai rápido. É um choque, mas abre caminho para algo mais verdadeiro.',
    reversed:
      'A mudança virá de qualquer jeito; resistir só adia a queda. Talvez ela esteja acontecendo dentro de você.',
    love: 'Uma verdade repentina vem à tona; o que sobrevive é sincero.',
    work: 'Mudança inesperada no trabalho; reconstrua em bases firmes.',
    advice: 'Deixe cair e construa melhor.',
  },
  star: {
    name: 'A Estrela',
    up: ['esperança', 'cura', 'fé', 'renovação'],
    rev: ['desânimo', 'fé perdida', 'desconexão', 'falta de inspiração'],
    upright:
      'Depois da tempestade, uma noite calma e cheia de esperança. A Estrela traz cura, inspiração e a fé tranquila de que tudo vai ficar bem.',
    reversed:
      'A esperança parece distante agora. Pequenos gestos de cuidado consigo vão iluminar o caminho de volta.',
    love: 'Cura e amor sincero; uma conexão suave e esperançosa.',
    work: 'A inspiração volta; siga o objetivo que faz sentido para você.',
    advice: 'Continue acreditando; a luz é real.',
  },
  moon: {
    name: 'A Lua',
    up: ['ilusão', 'intuição', 'sonhos', 'o desconhecido'],
    rev: ['clareza voltando', 'medo liberado', 'verdade revelada', 'confusão se dissipando'],
    upright:
      'Nem tudo é o que parece. A Lua ilumina o caminho só pela metade; confie na intuição e avance com cuidado.',
    reversed: 'A névoa se dissipa e os medos perdem a força. O que estava escondido vem à luz.',
    love: 'Sentimentos confusos ou dúvidas; não suponha, pergunte.',
    work: 'Falta informação; leia os detalhes antes de decidir.',
    advice: 'Sinta o caminho, mas confira os fatos.',
  },
  sun: {
    name: 'O Sol',
    up: ['alegria', 'sucesso', 'vitalidade', 'otimismo'],
    rev: [
      'tristeza passageira',
      'sucesso adiado',
      'excesso de confiança',
      'criança interior ferida',
    ],
    upright:
      'Uma das cartas mais luminosas do baralho. O Sol traz alegria, calor, sucesso e a liberdade de ser inteiramente você.',
    reversed:
      'A luz está só atrás de uma nuvem. A alegria continua aqui; talvez você precise procurá-la ou baixar as expectativas.',
    love: 'Amor feliz e aberto; uma relação que você pode mostrar ao mundo.',
    work: 'Reconhecimento e sucesso; seu trabalho brilha.',
    advice: 'Aproveite por inteiro; você mereceu.',
  },
  judgement: {
    name: 'O Julgamento',
    up: ['despertar', 'balanço', 'renovação', 'atender a um chamado'],
    rev: ['dúvida', 'ignorar o chamado', 'autocrítica dura', 'arrependimento'],
    upright:
      'Um chamado para despertar. O Julgamento pede que você olhe para trás com honestidade, perdoe e se levante como a pessoa que nasceu para ser.',
    reversed:
      'Talvez você esteja se julgando com dureza demais ou ignorando uma vocação. Aprenda com o passado sem viver nele.',
    love: 'Uma segunda chance ou uma virada que reaviva a relação.',
    work: 'Uma vocação fica clara; uma grande decisão sobre o seu caminho.',
    advice: 'Atenda ao chamado; perdoe e recomece.',
  },
  world: {
    name: 'O Mundo',
    up: ['conclusão', 'plenitude', 'conquista', 'viagem'],
    rev: ['pendências', 'atrasos', 'falta de fechamento', 'atalhos'],
    upright:
      'Um ciclo se fecha lindamente. O Mundo traz realização, conquista e a sensação de que tudo se encaixou.',
    reversed:
      'Algo está quase pronto, mas não totalmente. Amarre as pontas soltas antes da próxima jornada.',
    love: 'Um laço completo e pleno; às vezes um amor à distância.',
    work: 'Meta alcançada; reconhecimento ou trabalho que chega ao exterior.',
    advice: 'Termine bem e depois comemore.',
  },
}
