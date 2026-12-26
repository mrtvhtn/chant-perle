var WORDS = {
  royaume: { fr: 'Le royaume de mon Père', tr: '[лё руайо́м дё мон пэр]', note: 'Царство моего Отца. Буква «y» между гласными распадается на два «i», поэтому читается мягко: [руайом].', ex: 'Je me souviens du royaume de lumière — Я помню о царстве света.' },
  perle: { fr: 'La perle unique', tr: '[ля пэрль юни́к]', note: 'Единственная жемчужина. Сочетание «qu» на конце слова всегда даёт твёрдый звук [к], а конечная «e» не читается.', ex: 'C’est une perle d’un grand prix — Это жемчужина великой цены.' },
  robe: { fr: 'La robe de lumière', tr: '[ля роб дё люмье́р]', note: 'Одеяние света. Французское «u» произносится как [ю] с губами трубочкой, а «ière» звучит открыто и певуче: [ьер].', ex: 'Ma robe resplendissante — Моё сияющее одеяние.' },
  oublier: { fr: 'J’ai oublié mon nom', tr: '[жэ ублие́ мон нон]', note: 'Я забыл своё имя. Сочетание «ou» даёт чистый [у], а «om» на конце — носовой [он].', ex: 'Ne t’oublie jamais toi-même — Никогда не забывай самого себя.' },
  aigle: { fr: 'Comme un aigle qui vole', tr: '[ком эн эгль ки воль]', note: 'Словно летящий орёл. Слышим связывание: «un + aigle» -> [эн-эгль], сочетание «ai» читается как открытое [э].', ex: 'La lettre s’envola comme un aigle — Письмо взлетело подобно орлу.' },
  eveille: { fr: 'Éveille-toi et lève-toi', tr: '[эвэ́й-туа э лэв-туа]', note: 'Пробудись и восстань! Сочетание «ille» после гласной даёт мягкий звук [й]: [эвэй].', ex: 'L’âme s’éveille de son sommeil — Душа пробуждается от сна.' }
};

var CHAPTERS = [
  { num: 'Chant I • Песнь I', title: 'Дом Отца и завет о Жемчужине',
    syr: 'ܟܕ ܛܠܐ ܗܘܝܬ ܒܡܠܟܘܬܐ ܕܐܒܝ • Kad ṭlē hwīt b-malkūṯā d-Āvī',
    words: ['royaume', 'perle', 'robe'],
    fr: 'Quand j’étais petit enfant et que j’habitais dans <span class="w" data-w="royaume">le royaume de mon Père</span>, mes parents m’ont envoyé chercher <span class="w" data-w="perle">la perle unique</span> qui repose au fond de la mer, près du serpent sifflant. Ils m’ont ôté <span class="w" data-w="robe">ma robe de lumière</span> tissée pour moi avec amour.',
    ru: 'Когда я был малым дитятей и жил в царстве Отца моего, родители отправили меня добыть единственную Жемчужину, покоящуюся на дне моря близ шипящего Змея. Они сняли с меня моё Одеяние Света, сотканное для меня с любовью.',
    meaning: 'Тайный смысл: Одеяние Света — это изначальная небесная природа души, оставленная «на хранение» на время земного пути, чтобы человек добровольно добыл опыт и мудрость (Жемчужину).' },
  { num: 'Chant II • Песнь II', title: 'Чужая земля и забвение своего Имени',
    syr: 'ܘܛܥܝܬ ܕܒܪ ܡܠܟܐ ܐܢܐ • W-ṭʿīṯ d-ḇar malkā nā',
    words: ['oublier'],
    fr: 'Je suis descendu en Égypte et j’ai revêtu leurs vêtements pour ne pas paraître étranger. Mais j’ai goûté à leur nourriture, je suis tombé dans un profond sommeil, et <span class="w" data-w="oublier">j’ai oublié mon nom</span> ainsi que la perle pour laquelle j’étais venu.',
    ru: 'Я сошёл в Египет и надел их одежды, чтобы не казаться чужеземцем. Но я вкусил их пищи, погрузился в глубокий сон и забыл своё имя, как и Жемчужину, ради которой пришёл.',
    meaning: 'Тайный смысл: «Египет» в древних свитках — символ материальной суеты и чужих ролей. Вкусить их пищи означает принять чужие страхи и забыть своё истинное Имя и предназначение.' },
  { num: 'Chant III • Песнь III', title: 'Письмо-Орёл и пробуждение',
    syr: 'ܐܬܬܥܝܪ ܘܩܘܡ ܡܢ ܫܢܬܟ • Ettʿīr w-qūm men šenṯāḵ',
    words: ['aigle', 'eveille'],
    fr: 'Alors mes parents m’ont écrit une lettre scellée de leur droite. Elle s’est envolée <span class="w" data-w="aigle">comme un aigle qui vole</span> et s’est posée près de moi en devenant tout entière parole : « <span class="w" data-w="eveille">Éveille-toi et lève-toi</span> de ton sommeil ! Souviens-toi que tu es fils de roi ! »',
    ru: 'Тогда родители написали мне письмо, запечатанное их десницей. Оно взлетело, словно летящий орёл, опустилось рядом со мной и само стало живым словом: «Пробудись и восстань от сна твоего! Вспомни, что ты — сын Царя!»',
    meaning: 'Тайный смысл: Письмо-Орёл — это голос интуиции, совести и памяти, который пробивается сквозь сон и возвращает человеку его подлинное Имя, перед которым бессилен любой страх.' },
  { num: 'Chant IV • Песнь IV', title: 'Возвращение домой и встреча с Одеянием Света',
    syr: 'ܘܚܙܝܬܗ ܠܐܣܛܠܝ ܐܝܟ ܡܚܙܝܬܐ • W-ḥzīṯāh l-esṭlī aḵ maḥzīṯā',
    words: ['perle', 'robe'],
    fr: 'J’ai charmé le terrible serpent en prononçant le nom de mon Père, j’ai saisi <span class="w" data-w="perle">la perle unique</span> et j’ai repris le chemin de la lumière. À la frontière, <span class="w" data-w="robe">ma robe de lumière</span> est venue à ma rencontre comme un miroir fidèle où mon vrai nom brillait.',
    ru: 'Я усыпил грозного Змея, произнеся Имя моего Отца, взял единственную Жемчужину и обратился к пути света. На границе моё Одеяние Света вышло мне навстречу, словно верное зеркало, на котором сияло моё истинное Имя.',
    meaning: 'Тайный смысл: Страх (Змей) побеждается не борьбой, а тихим произнесением своего Имени и памяти о Доме. Когда душа пробуждается, её небесное Одеяние (её подлинное «Я») узнаёт её, как зеркало.' }
];
