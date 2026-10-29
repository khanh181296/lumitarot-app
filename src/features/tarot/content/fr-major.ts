import type { MajorId } from '../deck'
import type { CardText } from './types'

export const FR_MAJOR: Record<MajorId, CardText> = {
  fool: {
    name: 'Le Mat',
    up: ['nouveau départ', 'confiance', 'spontanéité', 'saut dans l’inconnu'],
    rev: ['imprudence', 'hésitation', 'naïveté', 'départ manqué'],
    upright:
      'Un nouveau chapitre s’ouvre et vous n’avez pas besoin de toutes les réponses pour commencer. Le Mat avance le cœur ouvert, confiant que la route lui apprendra ce qu’il faut.',
    reversed:
      'Vous foncez peut-être sans regarder, ou vous vous retenez par peur. Cherchez le juste milieu : gardez le courage, ajoutez un peu de prudence.',
    love: 'Un début léger et joyeux, ou la chance d’aimer autrement.',
    work: 'Un travail, un projet ou une voie inédite ; apprenez en avançant.',
    advice: 'Dites oui à l’aventure, mais emportez l’essentiel.',
  },
  magician: {
    name: 'Le Bateleur',
    up: ['volonté', 'savoir-faire', 'manifestation', 'concentration'],
    rev: ['énergie dispersée', 'manipulation', 'talent inexploité', 'tromperie'],
    upright:
      'Tout ce qu’il vous faut est déjà sur la table. Le Bateleur transforme l’intention en action : nommez ce que vous voulez et mettez vos talents au travail.',
    reversed:
      'Un talent dort, ou quelqu’un promet plus qu’il ne peut tenir. Vérifiez les intentions, y compris les vôtres.',
    love: 'Une attirance claire et assumée ; dites ce que vous voulez au lieu de suggérer.',
    work: 'Bon moment pour présenter, lancer ou montrer ce dont vous êtes capable.',
    advice: 'Choisissez un but et dirigez-y tous vos outils.',
  },
  highPriestess: {
    name: 'La Papesse',
    up: ['intuition', 'mystère', 'savoir intérieur', 'silence'],
    rev: ['secrets', 'intuition ignorée', 'confusion', 'pensée superficielle'],
    upright:
      'La réponse est plus discrète que prévu. La Papesse vous invite à écouter en vous, à noter rêves et signes, et à attendre avant d’agir.',
    reversed:
      'Vous ignorez peut-être votre instinct, ou quelque chose est caché. Faites place au silence et la vérité remontera.',
    love: 'Des sentiments non dits ; un lien qui grandit avec patience.',
    work: 'Gardez vos plans pour vous et fiez-vous à votre ressenti sur les gens.',
    advice: 'Restez immobile assez longtemps pour vous entendre.',
  },
  empress: {
    name: 'L’Impératrice',
    up: ['abondance', 'soin', 'créativité', 'beauté'],
    rev: ['blocage créatif', 'dépendance', 'oubli de soi', 'étouffement'],
    upright:
      'La vie mûrit et s’épanouit. L’Impératrice apporte confort, plaisir et idées fertiles ; prenez soin de ce que vous aimez et cela fleurira.',
    reversed:
      'Vous donnez peut-être tant que vous êtes à sec, ou la créativité est bloquée. Soignez d’abord votre propre jardin.',
    love: 'Chaleur, tendresse et attachement profond ; parfois une nouvelle de famille.',
    work: 'Les projets créatifs prospèrent ; laissez les idées grandir sans forcer.',
    advice: 'Nourrissez-vous comme vous nourrissez les autres.',
  },
  emperor: {
    name: 'L’Empereur',
    up: ['structure', 'autorité', 'stabilité', 'leadership'],
    rev: ['contrôle', 'rigidité', 'domination', 'manque de discipline'],
    upright:
      'L’ordre apporte la sécurité. L’Empereur bâtit des bases solides avec des règles, des plans et une direction ferme ; prenez les rênes.',
    reversed:
      'La structure est devenue une cage, ou il n’y en a aucune. Voyez où le contrôle est trop serré ou trop lâche.',
    love: 'Engagement et protection ; veillez à ce que le soin ne devienne pas contrôle.',
    work: 'Dirigez avec un plan clair ; un supérieur ou un mentor compte beaucoup.',
    advice: 'Posez des limites et tenez-les avec douceur.',
  },
  hierophant: {
    name: 'Le Pape',
    up: ['tradition', 'guidance', 'apprentissage', 'valeurs partagées'],
    rev: ['rébellion', 'dogme', 'voies atypiques', 'remise en question'],
    upright:
      'Il y a de la sagesse dans ce qui a fait ses preuves. Le Pape montre les maîtres, les rituels et les communautés qui vous font grandir.',
    reversed:
      'Les anciennes règles ne vous conviennent peut-être plus. Questionner la tradition et suivre votre voie est permis, si vous savez pourquoi.',
    love: 'Un lien sérieux et traditionnel ; parfois mariage ou rencontre de la famille.',
    work: 'Études, certification ou mentor ; suivez la méthode éprouvée.',
    advice: 'Apprenez bien les règles avant de les briser.',
  },
  lovers: {
    name: 'L’Amoureux',
    up: ['amour', 'union', 'choix', 'harmonie'],
    rev: ['désaccord', 'déséquilibre', 'choix difficile', 'valeurs divergentes'],
    upright:
      'Une connexion profonde ou un choix du cœur. L’Amoureux vous demande de choisir ce qui correspond vraiment à vos valeurs.',
    reversed:
      'Quelque chose est déséquilibré entre vous et l’autre, ou entre tête et cœur. Une parole sincère rétablit l’harmonie.',
    love: 'Attirance profonde et partenariat ; une relation qui semble évidente.',
    work: 'Un partenariat ou une décision qui doit respecter vos valeurs.',
    advice: 'Choisissez avec tout votre être.',
  },
  chariot: {
    name: 'Le Chariot',
    up: ['détermination', 'victoire', 'volonté', 'élan'],
    rev: ['manque de direction', 'agressivité', 'obstacles', 'perte de contrôle'],
    upright:
      'Vous gagnez en tenant les rênes. Le Chariot apporte élan et discipline pour mener des forces opposées dans une même direction.',
    reversed:
      'Vous êtes peut-être tiré de deux côtés ou vous forcez trop. Arrêtez-vous, choisissez un cap et reprenez la route.',
    love: 'Avancer ensemble ; prenez l’initiative de ce que vous désirez.',
    work: 'Surmontez les défis ; le succès vient de la concentration et de la ténacité.',
    advice: 'Gardez les yeux sur la destination.',
  },
  strength: {
    name: 'La Force',
    up: ['courage', 'patience', 'compassion', 'force intérieure'],
    rev: ['doute de soi', 'manque d’énergie', 'émotions brutes', 'insécurité'],
    upright:
      'La vraie force est douce. Comme la femme qui apaise le lion, vous affrontez peur et colère avec patience et vous gagnez sans forcer.',
    reversed:
      'Le doute ou la frustration prennent le dessus. Soyez bienveillant avec vous ; la confiance revient par petits pas.',
    love: 'Patience et tendresse apaisent les tensions ; un amour courageux et doux.',
    work: 'Restez calme sous pression ; votre constance inspire le respect.',
    advice: 'Guidez avec un cœur serein, pas une voix forte.',
  },
  hermit: {
    name: 'L’Hermite',
    up: ['solitude', 'réflexion', 'guide intérieur', 'sagesse'],
    rev: ['isolement', 'solitude subie', 'repli', 's’égarer'],
    upright:
      'Éloignez-vous du bruit. L’Hermite porte sa propre lanterne : le temps seul apporte la clarté que les journées chargées cachent.',
    reversed:
      'La solitude est devenue isolement, ou vous évitez le travail intérieur. Tendez la main, ou prenez un vrai temps pour réfléchir.',
    love: 'Le moment de se comprendre avant ou au sein d’une relation.',
    work: 'Un travail profond et concentré ; cherchez un mentor plutôt que la foule.',
    advice: 'Faites silence et suivez votre propre lumière.',
  },
  wheel: {
    name: 'La Roue de Fortune',
    up: ['changement', 'cycles', 'chance', 'tournant'],
    rev: ['malchance', 'résistance au changement', 'schémas répétés', 'revers'],
    upright:
      'La roue tourne et la chance passe de votre côté. Suivez le mouvement : ce qui part revient.',
    reversed:
      'Une période creuse ou un schéma qui se répète. Vous ne pouvez pas arrêter la roue, mais vous pouvez changer votre réaction.',
    love: 'Des rencontres qui semblent écrites ou une nouvelle phase du couple.',
    work: 'Des opportunités inattendues ; le moment est favorable.',
    advice: 'Accompagnez le changement au lieu de le combattre.',
  },
  justice: {
    name: 'La Justice',
    up: ['équité', 'vérité', 'cause et effet', 'responsabilité'],
    rev: ['injustice', 'malhonnêteté', 'fuite des responsabilités', 'partialité'],
    upright:
      'Ce qui est vrai et juste sera reconnu. La Justice pèse chaque choix ; agissez avec intégrité et le résultat suivra.',
    reversed:
      'Quelque chose semble injuste, ou quelqu’un fuit ses responsabilités. Soyez honnête sur votre propre part.',
    love: 'Équilibre et honnêteté dans le couple ; des accords justes.',
    work: 'Contrats et démarches légales se passent bien avec honnêteté.',
    advice: 'Faites ce qui est juste, même sans témoin.',
  },
  hangedMan: {
    name: 'Le Pendu',
    up: ['pause', 'lâcher-prise', 'nouveau regard', 'acceptation'],
    rev: ['enlisement', 'résistance', 'sacrifice inutile', 'indécision'],
    upright:
      'Le progrès vient de l’arrêt. Le Pendu voit le monde à l’envers et trouve une réponse que seule la patience révèle.',
    reversed:
      'Vous attendez peut-être quelque chose qui ne viendra pas, ou vous refusez une pause nécessaire. Décidez ou lâchez prise.',
    love: 'Donnez de l’espace à la relation ; voir les choses de son côté change tout.',
    work: 'Un retard qui offre un meilleur point de vue ; ne forcez pas le résultat.',
    advice: 'Regardez le problème à l’envers.',
  },
  death: {
    name: 'L’Arcane sans nom',
    up: ['fin', 'transformation', 'transition', 'faire de la place'],
    rev: ['refus du changement', 'stagnation', 'peur des fins', 's’accrocher'],
    upright:
      'Rarement littérale, cette carte marque une fin qui fait place au neuf. Laissez le vieux chapitre se refermer pour que le suivant commence.',
    reversed:
      'Vous vous accrochez peut-être à ce qui est déjà fini. Retenir coûte plus que lâcher.',
    love: 'La relation se transforme, ou un chapitre se ferme pour quelque chose de plus sain.',
    work: 'Un poste ou un projet se termine ; une nouvelle direction se dessine.',
    advice: 'Laissez partir ce qui a fait son temps.',
  },
  temperance: {
    name: 'La Tempérance',
    up: ['équilibre', 'modération', 'patience', 'guérison'],
    rev: ['excès', 'déséquilibre', 'impatience', 'forces opposées'],
    upright:
      'Mélangez ce qu’il faut dans la bonne mesure. La Tempérance unit les contraires lentement et le résultat est guérison et harmonie.',
    reversed:
      'Quelque chose est excessif : travail, nourriture, émotions ou dépenses. Retrouvez votre juste milieu.',
    love: 'Un lien serein construit sur des compromis.',
    work: 'Des progrès réguliers et un bon travail d’équipe valent mieux que la hâte.',
    advice: 'Allez doucement et trouvez le bon dosage.',
  },
  devil: {
    name: 'Le Diable',
    up: ['attachement', 'tentation', 'part d’ombre', 'enfermement'],
    rev: ['libération', 'briser ses chaînes', 'prise de conscience', 'reprendre le pouvoir'],
    upright:
      'Quelque chose vous retient alors que vous pourriez partir : une habitude, un désir, une peur. Les chaînes de la carte sont lâches.',
    reversed:
      'Vous commencez à voir la chaîne et à l’enlever. La liberté face à un vieux schéma est proche.',
    love: 'Une attirance intense ou un lien malsain ; faites la différence.',
    work: 'Se sentir piégé par l’argent ou un poste ; voyez ce qui vous lie vraiment.',
    advice: 'Nommez ce qui vous contrôle, puis desserrez son emprise.',
  },
  tower: {
    name: 'La Maison Dieu',
    up: ['bouleversement', 'changement soudain', 'révélation', 'réveil'],
    rev: ['catastrophe évitée', 'peur du changement', 'chute retardée', 'changement intérieur'],
    upright:
      'Ce qui était bâti sur un sol fragile s’effondre vite. C’est un choc, mais il ouvre la voie à quelque chose de plus vrai.',
    reversed:
      'Le changement viendra de toute façon ; résister ne fait que retarder la chute. Il se passe peut-être en vous.',
    love: 'Une vérité soudaine éclate ; ce qui reste est sincère.',
    work: 'Un changement inattendu au travail ; reconstruisez sur des bases solides.',
    advice: 'Laissez tomber, et bâtissez mieux.',
  },
  star: {
    name: 'L’Étoile',
    up: ['espoir', 'guérison', 'foi', 'renouveau'],
    rev: ['découragement', 'foi perdue', 'déconnexion', 'manque d’inspiration'],
    upright:
      'Après la tempête, une nuit calme et pleine d’espoir. L’Étoile apporte guérison, inspiration et la foi tranquille que tout ira bien.',
    reversed:
      'L’espoir semble loin en ce moment. De petits gestes pour vous-même rallumeront le chemin.',
    love: 'Guérison et amour sincère ; une connexion douce et pleine d’espoir.',
    work: 'L’inspiration revient ; suivez le but qui a du sens pour vous.',
    advice: 'Continuez d’y croire ; la lumière est réelle.',
  },
  moon: {
    name: 'La Lune',
    up: ['illusion', 'intuition', 'rêves', 'l’inconnu'],
    rev: ['clarté retrouvée', 'peur libérée', 'vérité révélée', 'confusion dissipée'],
    upright:
      'Tout n’est pas ce qu’il paraît. La Lune n’éclaire le chemin qu’à moitié ; fiez-vous à votre intuition et avancez prudemment.',
    reversed: 'Le brouillard se lève et les peurs perdent leur force. Ce qui était caché apparaît.',
    love: 'Des sentiments flous ou des doutes ; ne supposez pas, demandez.',
    work: 'Il manque des informations ; lisez les détails avant de décider.',
    advice: 'Suivez votre ressenti, mais vérifiez les faits.',
  },
  sun: {
    name: 'Le Soleil',
    up: ['joie', 'réussite', 'vitalité', 'optimisme'],
    rev: [
      'morosité passagère',
      'réussite retardée',
      'excès de confiance',
      'enfant intérieur blessé',
    ],
    upright:
      'L’une des cartes les plus lumineuses du jeu. Le Soleil apporte joie, chaleur, réussite et la liberté d’être pleinement vous-même.',
    reversed:
      'La lumière n’est cachée que par un nuage. La joie est toujours là ; il faut peut-être la chercher ou baisser vos attentes.',
    love: 'Un amour heureux et ouvert ; une relation que vous pouvez montrer au monde.',
    work: 'Reconnaissance et succès ; votre travail rayonne.',
    advice: 'Profitez-en pleinement ; vous l’avez mérité.',
  },
  judgement: {
    name: 'Le Jugement',
    up: ['éveil', 'bilan', 'renaissance', 'répondre à un appel'],
    rev: ['doute de soi', 'appel ignoré', 'autocritique sévère', 'regrets'],
    upright:
      'Un réveil. Le Jugement vous demande de regarder en arrière avec honnêteté, de pardonner et de vous élever vers la personne que vous êtes appelé à devenir.',
    reversed:
      'Vous vous jugez peut-être trop durement ou ignorez une vocation. Apprenez du passé sans y vivre.',
    love: 'Une seconde chance ou un tournant qui ranime la relation.',
    work: 'Une vocation se précise ; une grande décision sur votre chemin.',
    advice: 'Répondez à l’appel ; pardonnez et recommencez.',
  },
  world: {
    name: 'Le Monde',
    up: ['accomplissement', 'plénitude', 'réussite', 'voyage'],
    rev: ['affaires inachevées', 'retards', 'manque de conclusion', 'raccourcis'],
    upright:
      'Un cycle s’achève magnifiquement. Le Monde apporte accomplissement, réussite et le sentiment que tout s’emboîte.',
    reversed:
      'Quelque chose est presque fini, mais pas tout à fait. Bouclez les détails avant le prochain voyage.',
    love: 'Un lien complet et épanouissant ; parfois un amour lointain.',
    work: 'Objectif atteint ; reconnaissance ou travail qui s’ouvre à l’étranger.',
    advice: 'Finissez bien, puis célébrez.',
  },
}
