export const touristAttractions = [
  {
    id: 1,
    name: 'Ақкөл көлі',
    nameEn: 'Akkol Lake',
    description: 'Тихое озеро с прозрачной водой и широкими берегами. Подходит для прогулок и отдыха на природе.',
    descriptionEn: 'A quiet lake with clear water and wide shores. Good for walks and nature rest.',
    descriptionKz: 'Таза суы бар, кең жағалаулары бар тыныш көл. Жаяу серуен мен демалыс үшін жарамды.',
    photo: 'https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&w=800&q=80',
    distance: '5 км от центра',
    difficulty: 'Легко',
    type: 'природа',
  },
  {
    id: 2,
    name: 'Ақкөл ормандары',
    nameEn: 'Akkol Forests',
    description: 'Густые лесные массивы с чистым воздухом и историческими тропами. Отлично подходит для дневных маршрутов вокруг Ақкөл.',
    descriptionEn: 'Dense forests with fresh air and historic paths. Great for day trips around Akkol.',
    descriptionKz: 'Таза ауасы мен тарихи соқпақтары бар қалың ормандар. Ақкөл маңындағы күндік сапарларға өте қолайлы.',
    photo: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=80',
    distance: '20 км',
    difficulty: 'Средняя',
    type: 'приключение',
  },
  {
    id: 3,
    name: 'Сосновый бор',
    nameEn: 'Pine Forest',
    description: 'Прогулка среди сосен с чистым воздухом и тенистыми тропами. Хорошо для семейного отдыха.',
    descriptionEn: 'A walk among pines with fresh air and shaded trails. Good for family rest.',
    descriptionKz: 'Қара және таза ауа, көлеңкелі тректер бар сексеуіл арасы. Отбасы демалысына лайық.',
    photo: 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=800&q=80',
    distance: '3 км',
    difficulty: 'Легко',
    type: 'природа',
  },
  {
    id: 4,
    name: 'Степная панорама',
    nameEn: 'Steppe Panorama',
    description: 'Широкие открытые виды на степь и чистое небо. Подходит для наблюдения за закатами.',
    descriptionEn: 'Wide open views of the steppe and clear skies. Good for sunset watching.',
    descriptionKz: 'Дала мен ашық аспан көрінісі. Күн батқан кезде тамашалауға арналған.',
    photo: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=800&q=80',
    distance: '8 км',
    difficulty: 'Легко',
    type: 'панорама',
  },
];

export const ecologyData = {
  astanaProblems: [
    {
      title: 'Загрязнение воздуха',
      description: 'Нур-Султан страдает от смога в зимний период из-за транспорта и промышленности.',
      stats: 'Индекс загрязнения достигает 150-200 AQI зимой.',
      solution: 'Переход на электротранспорт и снижение выбросов.',
    },
    {
      title: 'Река Нура',
      description: 'Река испытывает нагрузку от промышленных и хозяйственных сбросов.',
      stats: 'Концентрация токсичных веществ выше нормы в нескольких участках.',
      solution: 'Контроль сточных вод и восстановление береговой растительности.',
    },
    {
      title: 'Дефицит воды',
      description: 'Активное использование подземных вод создает давление на запасы.',
      stats: 'Уровень подземных вод снижается на 0.5 м в год.',
      solution: 'Рациональное водопользование и модернизация ирригации.',
    },
  ],
  akkolProblems: [
    {
      title: 'Туристическое давление на озеро',
      description: 'Увеличение отдыхающих требует планирования и контроля отходов.',
      stats: 'Сохранение баланса экосистемы важно для стабильных популяций.',
      solution: 'Организация зон отдыха и информационные кампании.',
    },
    {
      title: 'Земельная эрозия',
      description: 'Перевыпас и безконтрольный проезд по степи ухудшают почву.',
      stats: 'Большая часть береговых зон нуждается в восстановлении.',
      solution: 'Восстановление растительности и ограничение доступа транспорта.',
    },
    {
      title: 'Мусор на берегах',
      description: 'Некоторые места нуждаются в регулярной уборке и просвещении туристов.',
      stats: 'Отходы составляют значительную часть воздействия на ландшафт.',
      solution: 'Образовательные программы и инициативы по очистке территории.',
    },
  ],
  globalFacts: [
    {
      fact: '50% видов рыб находятся под угрозой из-за загрязнения и интенсивного лова.',
      region: 'Мировые воды',
    },
    {
      fact: 'Каждый день исчезают десятки видов растений из-за утраты среды обитания.',
      region: 'Глобально',
    },
    {
      fact: 'Загрязнение воздуха влияет на здоровье миллионов людей в год.',
      region: 'Глобально',
    },
    {
      fact: 'Казахстан сохраняет более 600 редких видов растений, важны меры защиты.',
      region: 'Казахстан',
    },
    {
      fact: 'Снежный покров в регионе сокращается из-за изменения климата.',
      region: 'Казахстан',
    },
  ],
};

export const tipsForTourists = [
  'Не оставляйте мусор в природе. Возьмите отходы с собой.',
  'Разводите костры только в разрешенных местах и полностью гасите их.',
  'Не беспокойте животных и не кормите их.',
  'Не срывайте редкие растения и цветы.',
  'Экономьте воду при использовании природных источников.',
  'Разбивайте лагерь вдали от озер и рек.',
  'Оставайтесь на тропах, чтобы не нарушать экосистему.',
  'Фотографируйте, не приближаясь к животным.',
];

export const akkolFacts = {
  kz: [
    { id: 1, title: 'Тарих', text: 'Ақкөл 1887 жылы Алексеевка деген атпен құрылған. Көптеген ғасырлар бойы бұл жер керуен жолдарының қиылысында жатқан.' },
    { id: 2, title: 'Атауының мағынасы', text: '"Ақкөл" қазақ тілінен аударғанда "Ақ көл" дегенді білдіреді, бұл жергілікті таза суқоймаларын бейнелейді.' },
    { id: 3, title: 'Ғарыш байланыс орталығы', text: 'Ақкөлде Қазақстанның жерсеріктерін басқаратын ғаламдық байланыс станциясы орналасқан.' },
  ],
  ru: [
    { id: 1, title: 'История', text: 'Акколь был основан в 1887 году под названием Алексеевка. Многие века эта территория находилась на пересечении караванных путей.' },
    { id: 2, title: 'Значение названия', text: 'В переводе с казахского "Ақкөл" означает "Белое озеро", что отражает чистоту местных водоемов.' },
    { id: 3, title: 'Центр космической связи', text: 'В Акколе расположена глобальная станция космической связи, управляющая спутниками Казахстана.' },
  ],
  en: [
    { id: 1, title: 'History', text: 'Akkol was founded in 1887 under the name Alekseyevka. For centuries, it lay on the crossroads of caravan routes.' },
    { id: 2, title: 'Meaning', text: '"Akkol" translates from Kazakh as "White Lake", symbolizing the purity of its local water bodies.' },
    { id: 3, title: 'Space Communication Center', text: 'Akkol is home to a global space communication station managing Kazakhstan`s satellites.' },
  ],
};

export const mediaLinks = [
  {
    id: 1,
    titleKz: 'Ақкөл көліндегі күн батуы',
    titleRu: 'Закат на озере Акколь',
    titleEn: 'Sunset at Akkol Lake',
    type: 'Видео',
    thumbnail: 'https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&q=80&w=800',
    url: 'https://www.youtube.com/results?search_query=Akkol+lake'
  },
  {
    id: 2,
    titleKz: 'Орман алқаптары: виртуалды тур',
    titleRu: 'Лесные массивы: виртуальный тур',
    titleEn: 'Forest Areas: Virtual Tour',
    type: 'Жаңалықтар',
    thumbnail: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=800',
    url: 'https://kazinform.kz/search?q=Akkol+Forest'
  },
  {
    id: 3,
    titleKz: 'Ақкөл: Smart City жобасы',
    titleRu: 'Акколь: проект Smart City',
    titleEn: 'Akkol: Smart City Project',
    type: 'Мақала',
    thumbnail: 'https://images.unsplash.com/photo-1576404740263-1492ba68b449?auto=format&fit=crop&q=80&w=800',
    url: 'https://astanatimes.com/?s=Akkol'
  }
];

export const volunteerProjects = [
  {
    id: 1,
    titleKz: '"Таза жағалау" эко-науқаны',
    titleRu: 'Эко-кампания "Чистый берег"',
    titleEn: 'Eco-campaign "Clean Shore"',
    descriptionKz: 'Ақкөл жағалауын қалдықтардан тазарту бойынша ай сайынғы волонтерлық бастама.',
    descriptionRu: 'Ежемесячная волонтерская инициатива по очистке прибрежной зоны Акколя от мусора.',
    descriptionEn: 'Monthly volunteer initiative to clean Akkol coastal zones from waste.',
    effectiveness: 85, 
    effTextKz: 'Тонналаған қоқыс жиналды',
    effTextRu: 'Собраны тонны мусора',
    effTextEn: 'Tons of waste collected',
    image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&q=80&w=800',
    url: 'https://www.instagram.com/explore/tags/cleanakkol/'
  },
  {
    id: 2,
    titleKz: 'Жасыл желектерді отырғызу',
    titleRu: 'Высадка зеленых насаждений',
    titleEn: 'Green Planting Drive',
    descriptionKz: 'Мектеп оқушылары мен тұрғындардың күшімен қала саябағында 500+ ағаш отырғызылды.',
    descriptionRu: 'Силами школьников и местных жителей в городском парке высажено более 500 деревьев.',
    descriptionEn: 'Over 500 trees were planted in the city park by students and local residents.',
    effectiveness: 98,
    effTextKz: 'Ағаштардың тамыр алуы',
    effTextRu: 'Приживаемость деревьев',
    effTextEn: 'Trees survival rate',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800',
    url: 'https://www.worldwildlife.org/initiatives/forests'
  }
];
