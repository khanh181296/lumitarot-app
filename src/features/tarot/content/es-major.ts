import type { MajorId } from '../deck'
import type { CardText } from './types'

export const ES_MAJOR: Record<MajorId, CardText> = {
  fool: {
    name: 'El Loco',
    up: ['nuevos comienzos', 'confianza', 'espontaneidad', 'salto de fe'],
    rev: ['imprudencia', 'duda', 'ingenuidad', 'un comienzo perdido'],
    upright:
      'Se abre un capítulo nuevo y no necesitas todas las respuestas para empezar. El Loco avanza con el corazón abierto y confía en que el camino le enseñará.',
    reversed:
      'Quizá te lanzas sin mirar, o te frenas por miedo. Busca el punto medio: conserva el valor y añade un poco de cuidado.',
    love: 'Un comienzo ligero y divertido, o la ocasión de enamorarte de otra manera.',
    work: 'Un trabajo, proyecto o camino nuevo; aprende sobre la marcha.',
    advice: 'Di que sí a la aventura, pero lleva lo esencial.',
  },
  magician: {
    name: 'El Mago',
    up: ['voluntad', 'habilidad', 'manifestación', 'enfoque'],
    rev: ['energía dispersa', 'manipulación', 'talento sin usar', 'engaño'],
    upright:
      'Todo lo que necesitas ya está sobre la mesa. El Mago convierte la intención en acción: nombra lo que quieres y pon tus habilidades a trabajar.',
    reversed:
      'Hay talento sin usar, o alguien promete más de lo que puede dar. Revisa los motivos, también los tuyos.',
    love: 'Atracción clara y segura; di lo que quieres en vez de insinuarlo.',
    work: 'Buen momento para presentar, lanzar o demostrar lo que vales.',
    advice: 'Elige una meta y apunta todo hacia ella.',
  },
  highPriestess: {
    name: 'La Sacerdotisa',
    up: ['intuición', 'misterio', 'saber interior', 'quietud'],
    rev: ['secretos', 'ignorar la intuición', 'confusión', 'pensar en la superficie'],
    upright:
      'La respuesta es más silenciosa de lo que esperas. La Sacerdotisa te pide escuchar hacia dentro, notar sueños y señales, y esperar antes de actuar.',
    reversed:
      'Puede que estés ignorando tu instinto o que algo se mantenga oculto. Haz espacio al silencio y la verdad saldrá.',
    love: 'Sentimientos no dichos; un vínculo que crece con paciencia.',
    work: 'Guarda tus planes por ahora y confía en lo que percibes de la gente.',
    advice: 'Quédate quieto el tiempo suficiente para oírte.',
  },
  empress: {
    name: 'La Emperatriz',
    up: ['abundancia', 'cuidado', 'creatividad', 'belleza'],
    rev: ['bloqueo creativo', 'dependencia', 'descuidarse', 'sobreprotección'],
    upright:
      'La vida madura y crece. La Emperatriz trae comodidad, placer e ideas fértiles; cuida lo que amas y florecerá.',
    reversed:
      'Quizá das tanto que te has quedado sin nada, o la creatividad está atascada. Cuida primero tu propio jardín.',
    love: 'Calidez, cariño y un cuidado más profundo; a veces noticias de familia.',
    work: 'Los proyectos creativos prosperan; deja crecer las ideas.',
    advice: 'Nútrete como nutres a los demás.',
  },
  emperor: {
    name: 'El Emperador',
    up: ['estructura', 'autoridad', 'estabilidad', 'liderazgo'],
    rev: ['control', 'rigidez', 'dominación', 'falta de disciplina'],
    upright:
      'El orden da seguridad. El Emperador construye bases firmes con reglas, planes y un liderazgo constante; toma el mando de lo tuyo.',
    reversed:
      'La estructura se ha vuelto jaula, o no hay ninguna. Mira dónde el control está demasiado apretado o suelto.',
    love: 'Compromiso y protección; cuida que el cuidado no se vuelva control.',
    work: 'Lidera con un plan claro; un jefe o mentor tendrá un papel clave.',
    advice: 'Pon límites y mantenlos con amabilidad.',
  },
  hierophant: {
    name: 'El Hierofante',
    up: ['tradición', 'guía', 'aprendizaje', 'valores compartidos'],
    rev: ['rebeldía', 'dogma', 'caminos poco comunes', 'cuestionar normas'],
    upright:
      'Hay sabiduría en lo probado. El Hierofante señala maestros, rituales y comunidades que te ayudan a crecer.',
    reversed:
      'Las viejas reglas quizá ya no te sirven. Está bien cuestionar y seguir tu camino, si sabes por qué.',
    love: 'Un vínculo comprometido y tradicional; a veces boda o conocer a la familia.',
    work: 'Estudio, certificación o un mentor; sigue el método probado.',
    advice: 'Aprende bien las reglas antes de romperlas.',
  },
  lovers: {
    name: 'Los Enamorados',
    up: ['amor', 'unión', 'elección', 'armonía'],
    rev: ['desarmonía', 'desequilibrio', 'elección difícil', 'valores distintos'],
    upright:
      'Una conexión significativa o una elección del corazón. Los Enamorados te piden elegir lo que de verdad encaja con tus valores.',
    reversed:
      'Algo está desequilibrado entre tú y otra persona, o entre cabeza y corazón. Una charla sincera devuelve la armonía.',
    love: 'Atracción profunda y pareja; una relación que se siente como un encaje.',
    work: 'Una sociedad o decisión que debe ir con tus valores.',
    advice: 'Elige con todo tu ser.',
  },
  chariot: {
    name: 'El Carro',
    up: ['determinación', 'victoria', 'voluntad', 'impulso'],
    rev: ['falta de rumbo', 'agresividad', 'obstáculos', 'perder el control'],
    upright:
      'Ganas sujetando las riendas. El Carro trae empuje y disciplina para llevar fuerzas opuestas en una dirección.',
    reversed:
      'Quizá tiras en dos direcciones o empujas demasiado. Para, elige un rumbo y vuelve a conducir.',
    love: 'Avanzar juntos; toma la iniciativa en lo que quieres.',
    work: 'Supera los retos; el éxito llega con enfoque y tesón.',
    advice: 'No pierdas de vista el destino.',
  },
  strength: {
    name: 'La Fuerza',
    up: ['valor', 'paciencia', 'compasión', 'fuerza interior'],
    rev: ['inseguridad', 'poca energía', 'emoción desbordada', 'dudas'],
    upright:
      'La verdadera fuerza es suave. Como la mujer que calma al león, enfrentas el miedo y la ira con paciencia y ganas sin forzar.',
    reversed:
      'La duda o la frustración ganan terreno. Sé amable contigo; la confianza vuelve con pasos pequeños.',
    love: 'Paciencia y ternura sanan la tensión; un amor valiente y dulce.',
    work: 'Mantén la calma bajo presión; tu firmeza gana respeto.',
    advice: 'Guía con el corazón sereno, no con la voz alta.',
  },
  hermit: {
    name: 'El Ermitaño',
    up: ['soledad', 'reflexión', 'guía interior', 'sabiduría'],
    rev: ['aislamiento', 'soledad no deseada', 'retirada', 'perder el camino'],
    upright:
      'Aléjate del ruido. El Ermitaño lleva su propia linterna: el tiempo a solas trae la claridad que los días agitados esconden.',
    reversed:
      'La soledad se ha vuelto aislamiento, o evitas el trabajo interior. Busca a alguien, o haz espacio real para reflexionar.',
    love: 'Tiempo para entenderte antes o dentro de una relación.',
    work: 'Trabajo profundo y concentrado; busca un mentor, no la multitud.',
    advice: 'Haz silencio y sigue tu propia luz.',
  },
  wheel: {
    name: 'La Rueda de la Fortuna',
    up: ['cambio', 'ciclos', 'suerte', 'punto de giro'],
    rev: ['mala racha', 'resistirse al cambio', 'patrones repetidos', 'contratiempos'],
    upright:
      'La rueda gira y la suerte cambia a tu favor. Fluye con el cambio: lo que se va, vuelve.',
    reversed:
      'Una racha baja o un patrón que se repite. No puedes parar la rueda, pero sí cambiar cómo respondes.',
    love: 'Encuentros predestinados o una nueva etapa en la relación.',
    work: 'Oportunidades inesperadas; el momento está de tu lado.',
    advice: 'Fluye con el cambio en vez de luchar.',
  },
  justice: {
    name: 'La Justicia',
    up: ['equidad', 'verdad', 'causa y efecto', 'responsabilidad'],
    rev: ['injusticia', 'deshonestidad', 'eludir responsabilidad', 'parcialidad'],
    upright:
      'Lo verdadero y justo saldrá a la luz. La Justicia pesa cada elección; actúa con integridad y el resultado estará a la altura.',
    reversed:
      'Algo parece injusto, o alguien evita su responsabilidad. Sé honesto contigo sobre tu parte.',
    love: 'Equilibrio y honestidad en la pareja; acuerdos justos.',
    work: 'Contratos y asuntos legales salen bien si eres honesto.',
    advice: 'Haz lo correcto, aunque nadie mire.',
  },
  hangedMan: {
    name: 'El Colgado',
    up: ['pausa', 'entrega', 'nueva perspectiva', 'soltar'],
    rev: ['estancamiento', 'resistencia', 'sacrificio inútil', 'indecisión'],
    upright:
      'El avance llega al detenerse. El Colgado ve el mundo al revés y encuentra una respuesta que solo la paciencia revela.',
    reversed:
      'Quizá esperas algo que no llegará, o te resistes a una pausa necesaria. Decide o suelta.',
    love: 'Dale espacio a la relación; mirar desde su lado lo cambia todo.',
    work: 'Un retraso que da mejor perspectiva; no fuerces el resultado.',
    advice: 'Dale la vuelta al problema.',
  },
  death: {
    name: 'La Muerte',
    up: ['finales', 'transformación', 'transición', 'hacer espacio'],
    rev: ['resistirse al cambio', 'estancamiento', 'miedo a los finales', 'aferrarse'],
    upright:
      'Casi nunca literal, la Muerte marca un final que deja espacio a lo nuevo. Deja que el capítulo viejo se cierre.',
    reversed: 'Quizá te aferras a algo que ya terminó. Retenerlo cuesta más que soltarlo.',
    love: 'La relación se transforma, o un capítulo se cierra para algo más sano.',
    work: 'Termina un puesto o proyecto; se forma un nuevo rumbo.',
    advice: 'Suelta lo que ya cumplió su estación.',
  },
  temperance: {
    name: 'La Templanza',
    up: ['equilibrio', 'moderación', 'paciencia', 'sanación'],
    rev: ['exceso', 'desequilibrio', 'impaciencia', 'fuerzas en choque'],
    upright:
      'Mezcla lo justo en la medida justa. La Templanza une opuestos despacio y el resultado es sanación y armonía.',
    reversed:
      'Algo se ha pasado de la raya: trabajo, comida, emociones o gastos. Vuelve a tu camino del medio.',
    love: 'Un vínculo sereno construido con acuerdos.',
    work: 'El progreso constante y el buen equipo ganan a las prisas.',
    advice: 'Ve despacio y encuentra la mezcla que funciona.',
  },
  devil: {
    name: 'El Diablo',
    up: ['apego', 'tentación', 'la sombra', 'restricción'],
    rev: ['liberación', 'romper cadenas', 'conciencia', 'recuperar el poder'],
    upright:
      'Algo te ata y podrías alejarte: un hábito, un deseo, un miedo. Las cadenas de la carta están flojas.',
    reversed: 'Empiezas a ver la cadena y a quitártela. La libertad de un viejo patrón está cerca.',
    love: 'Atracción intensa o un lazo poco sano; distingue cuál es.',
    work: 'Te sientes atrapado por dinero o un puesto; mira qué te ata de verdad.',
    advice: 'Nombra lo que te controla y afloja su agarre.',
  },
  tower: {
    name: 'La Torre',
    up: ['sacudida', 'cambio repentino', 'revelación', 'despertar'],
    rev: ['evitar el desastre', 'miedo al cambio', 'caída aplazada', 'cambio interior'],
    upright:
      'Lo construido sobre suelo inestable cae rápido. Es un golpe, pero abre paso a algo más auténtico.',
    reversed:
      'El cambio llegará igual; resistirse solo retrasa la caída. Quizá el cambio ocurre dentro de ti.',
    love: 'Sale a la luz una verdad repentina; lo que sobrevive es sincero.',
    work: 'Cambios inesperados en el trabajo; reconstruye sobre bases firmes.',
    advice: 'Déjalo caer y construye mejor.',
  },
  star: {
    name: 'La Estrella',
    up: ['esperanza', 'sanación', 'fe', 'renovación'],
    rev: ['desánimo', 'fe perdida', 'desconexión', 'falta de inspiración'],
    upright:
      'Tras la tormenta, una noche tranquila y esperanzada. La Estrella trae sanación, inspiración y la fe serena de que todo irá bien.',
    reversed: 'La esperanza parece lejos. Pequeños gestos de cuidado propio iluminarán el regreso.',
    love: 'Sanación y amor sincero; una conexión suave y esperanzada.',
    work: 'Vuelve la inspiración; sigue la meta que tiene sentido para ti.',
    advice: 'Sigue creyendo; la luz es real.',
  },
  moon: {
    name: 'La Luna',
    up: ['ilusión', 'intuición', 'sueños', 'lo desconocido'],
    rev: ['claridad que vuelve', 'miedo liberado', 'verdad revelada', 'la confusión se disipa'],
    upright:
      'No todo es lo que parece. La Luna ilumina el camino a medias; confía en tu intuición y avanza con cuidado.',
    reversed: 'La niebla se levanta y los miedos pierden fuerza. Lo oculto sale a la luz.',
    love: 'Sentimientos confusos o dudas; no supongas, pregunta.',
    work: 'Falta información; lee la letra pequeña antes de decidir.',
    advice: 'Siente el camino, pero comprueba los hechos.',
  },
  sun: {
    name: 'El Sol',
    up: ['alegría', 'éxito', 'vitalidad', 'optimismo'],
    rev: ['tristeza pasajera', 'éxito retrasado', 'exceso de confianza', 'niño interior herido'],
    upright:
      'Una de las cartas más luminosas. El Sol trae alegría, calidez, éxito y la libertad de ser plenamente tú.',
    reversed:
      'La luz solo está tras una nube. La alegría sigue ahí; quizá debas buscarla o bajar expectativas.',
    love: 'Amor feliz y abierto; una relación que puedes mostrar al mundo.',
    work: 'Reconocimiento y éxito; tu trabajo brilla.',
    advice: 'Disfrútalo del todo; te lo has ganado.',
  },
  judgement: {
    name: 'El Juicio',
    up: ['despertar', 'balance', 'renovación', 'responder a una llamada'],
    rev: ['dudas', 'ignorar la llamada', 'autocrítica dura', 'arrepentimiento'],
    upright:
      'Una llamada de atención. El Juicio te pide mirar atrás con honestidad, perdonar y elevarte hacia quien estás llamado a ser.',
    reversed:
      'Quizá te juzgas con demasiada dureza o ignoras una vocación. Aprende del pasado sin vivir en él.',
    love: 'Una segunda oportunidad o un punto de giro que revive la relación.',
    work: 'Una vocación se aclara; una gran decisión sobre tu camino.',
    advice: 'Responde a la llamada; perdona y empieza de nuevo.',
  },
  world: {
    name: 'El Mundo',
    up: ['culminación', 'plenitud', 'logro', 'viajes'],
    rev: ['asuntos pendientes', 'retrasos', 'falta de cierre', 'atajos'],
    upright:
      'Un ciclo se completa con belleza. El Mundo trae plenitud, logros y la sensación de que todo encaja.',
    reversed:
      'Algo está casi terminado, pero no del todo. Ata los cabos sueltos antes del próximo viaje.',
    love: 'Un vínculo completo y pleno; a veces un amor a distancia.',
    work: 'Meta cumplida; reconocimiento o trabajo que llega al extranjero.',
    advice: 'Termina bien y luego celebra.',
  },
}
