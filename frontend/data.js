// Rihla — manzillar ma'lumotlari
// Haqiqiy audio qo'shish: faylni audio/ papkaga qo'ying va manzilga `audio` maydonini yozing:
//   audio: { uz: "audio/registan-uz.mp3", en: "audio/registan-en.mp3", ru: "audio/registan-ru.mp3" },
// Surat: `img` maydoni (images/<id>.jpg). Bo'lmasa — generativ chizma ko'rsatiladi.
// Fayl bo'lmasa, ilova matnni qurilmaning ovozli sintezi orqali o'qib beradi.

// Viloyatlar: har birining o'z orqa foni (cover) va shiori bor
const CITIES = {
  samarkand: {
    uz: "Samarqand", en: "Samarkand", ru: "Самарканд", hue: "turq", cover: "images/registan.jpg",
    region: { uz: "Samarqand viloyati", en: "Samarkand Region", ru: "Самаркандская область" },
    tagline: { uz: "Temuriylar poytaxti — moviy gumbazlar shahri", en: "Capital of the Timurids — city of azure domes", ru: "Столица Тимуридов — город лазурных куполов" },
  },
  bukhara: {
    uz: "Buxoro", en: "Bukhara", ru: "Бухара", hue: "terra", cover: "images/poi-kalon.jpg",
    region: { uz: "Buxoro viloyati", en: "Bukhara Region", ru: "Бухарская область" },
    tagline: { uz: "Muqaddas Buxoro — 2500 yillik tirik muzey", en: "Holy Bukhara — a living museum of 2,500 years", ru: "Священная Бухара — живой музей возрастом 2500 лет" },
  },
  khiva: {
    uz: "Xiva", en: "Khiva", ru: "Хива", hue: "ochre", cover: "images/itchan-kala.jpg",
    region: { uz: "Xorazm viloyati", en: "Khorezm Region", ru: "Хорезмская область" },
    tagline: { uz: "Xiva — devorlar ortidagi ertak shahar", en: "Khiva — a fairytale city behind its walls", ru: "Хива — сказочный город за крепостными стенами" },
  },
  tashkent: {
    uz: "Toshkent", en: "Tashkent", ru: "Ташкент", hue: "lapis", cover: "images/hazrati-imam.jpg",
    region: { uz: "Toshkent shahri", en: "Tashkent City", ru: "Город Ташкент" },
    tagline: { uz: "Sharq va zamonaviylik chorrahasi", en: "Where the East meets the modern", ru: "Перекрёсток Востока и современности" },
  },
};

// shape: portal | dome | minaret | fortress | bazaar | square
const PLACES = [
  // ── SAMARQAND ───────────────────────────────────────────
  {
    id: "registan", img: "images/registan.jpg", city: "samarkand", popular: true, shape: "portal", year: "XV–XVII",
    lat: 39.6547, lng: 66.9758, mins: 4,
    name: { uz: "Registon maydoni", en: "Registan Square", ru: "Площадь Регистан" },
    text: {
      uz: "Registon — Samarqandning yuragi. Maydonni uchta buyuk madrasa o‘rab turadi: Ulug‘bek, Sherdor va Tillakori. Ularning moviy koshinlari va ulkan peshtoqlari besh asrdan beri sayohatchilarni hayratga solib keladi.",
      en: "Registan is the heart of Samarkand. Three great madrasas frame the square: Ulugh Beg, Sher-Dor and Tilya-Kori. Their turquoise tiles and towering portals have amazed travellers for five centuries.",
      ru: "Регистан — сердце Самарканда. Площадь обрамляют три великих медресе: Улугбека, Шердор и Тилля-Кари. Их бирюзовые изразцы и величественные порталы восхищают путешественников уже пять веков.",
    },
  },
  {
    id: "gur-emir", img: "images/gur-emir.jpg", city: "samarkand", popular: true, shape: "dome", year: "1404",
    lat: 39.6483, lng: 66.9690, mins: 3,
    name: { uz: "Go‘ri Amir maqbarasi", en: "Gur-e-Amir Mausoleum", ru: "Мавзолей Гур-Эмир" },
    text: {
      uz: "Go‘ri Amir — Amir Temur va uning avlodlari dafn etilgan maqbara. Qovurg‘ali moviy gumbazi keyinchalik Hindistondagi Toj Mahal kabi inshootlarga ilhom bergan.",
      en: "Gur-e-Amir is the resting place of Amir Timur and his descendants. Its ribbed azure dome later inspired monuments such as the Taj Mahal in India.",
      ru: "Гур-Эмир — усыпальница Амира Темура и его потомков. Его ребристый лазурный купол позднее вдохновил такие памятники, как Тадж-Махал в Индии.",
    },
  },
  {
    id: "shahi-zinda", img: "images/shahi-zinda.jpg", city: "samarkand", popular: false, shape: "dome", year: "XI–XIX",
    lat: 39.6630, lng: 66.9877, mins: 3,
    name: { uz: "Shohi Zinda majmuasi", en: "Shah-i-Zinda Necropolis", ru: "Ансамбль Шахи-Зинда" },
    text: {
      uz: "Shohi Zinda — “Tirik shoh” degan ma’noni anglatadi. Tor ko‘cha bo‘ylab tizilgan maqbaralar O‘rta Osiyodagi eng nafis koshinkori namunalarini saqlab qolgan.",
      en: "Shah-i-Zinda means “The Living King”. The mausoleums lining its narrow lane preserve some of the finest tilework in Central Asia.",
      ru: "Шахи-Зинда означает «Живой царь». Мавзолеи вдоль узкой улочки хранят одни из лучших образцов изразцового искусства Средней Азии.",
    },
  },
  {
    id: "bibi-khanym", img: "images/bibi-khanym.jpg", city: "samarkand", popular: false, shape: "portal", year: "1404",
    lat: 39.6608, lng: 66.9794, mins: 3,
    name: { uz: "Bibixonim masjidi", en: "Bibi-Khanym Mosque", ru: "Мечеть Биби-Ханым" },
    text: {
      uz: "Bibixonim masjidi Amir Temur buyrug‘i bilan Hindiston yurishidan so‘ng qurilgan. O‘z davrida u islom olamidagi eng katta masjidlardan biri bo‘lgan.",
      en: "Bibi-Khanym Mosque was built by order of Amir Timur after his Indian campaign. In its day it was one of the largest mosques in the Islamic world.",
      ru: "Мечеть Биби-Ханым построена по приказу Амира Темура после индийского похода. В своё время она была одной из крупнейших мечетей исламского мира.",
    },
  },

  // ── BUXORO ──────────────────────────────────────────────
  {
    id: "poi-kalon", img: "images/poi-kalon.jpg", city: "bukhara", popular: true, shape: "minaret", year: "1127",
    lat: 39.7759, lng: 64.4146, mins: 1,
    audio: { uz: "audio/minorai-kalon-uz.mp3", en: "audio/minorai-kalon-en.mp3", ru: "audio/minorai-kalon-ru.mp3" },
    name: { uz: "Poyi Kalon majmuasi", en: "Po-i-Kalyan Complex", ru: "Комплекс Пои-Калян" },
    text: {
      uz: "Poyi Kalon — Buxoroning ramzi. Uning markazidagi 46 metrli Minorai Kalonni hatto Chingizxon ham buzdirmagan. Minora atrofida Kalon masjidi va Mir Arab madrasasi joylashgan.",
      en: "Po-i-Kalyan is the symbol of Bukhara. Even Genghis Khan spared its 46-metre Kalyan Minaret. Around it stand the Kalyan Mosque and the Mir-i-Arab Madrasa.",
      ru: "Пои-Калян — символ Бухары. Даже Чингисхан пощадил его 46-метровый минарет Калян. Вокруг него стоят мечеть Калян и медресе Мири-Араб.",
    },
  },
  {
    id: "ark", img: "images/ark.jpg", city: "bukhara", popular: true, shape: "fortress", year: "V asr",
    lat: 39.7778, lng: 64.4106, mins: 3,
    name: { uz: "Ark qal’asi", en: "Ark Fortress", ru: "Крепость Арк" },
    text: {
      uz: "Ark — Buxoro amirlarining qadimiy qarorgohi. Baland devorlari ortida saroylar, masjidlar va xazina joylashgan bo‘lib, qal’a ming yildan ortiq shahar hokimiyatining markazi bo‘lgan.",
      en: "The Ark was the ancient residence of the Emirs of Bukhara. Behind its high walls lay palaces, mosques and a treasury; for over a thousand years it was the seat of power.",
      ru: "Арк — древняя резиденция бухарских эмиров. За его высокими стенами располагались дворцы, мечети и казна; более тысячи лет крепость была центром власти.",
    },
  },
  {
    id: "lyabi-hauz", img: "images/lyabi-hauz.jpg", city: "bukhara", popular: false, shape: "square", year: "1620",
    lat: 39.7737, lng: 64.4198, mins: 3,
    name: { uz: "Labi Hovuz", en: "Lyabi-Hauz", ru: "Ляби-Хауз" },
    text: {
      uz: "Labi Hovuz — “hovuz bo‘yi” demakdir. Qari tutlar soyasidagi bu maydon asrlar davomida buxoroliklarning choy ichib, suhbatlashadigan sevimli joyi bo‘lib kelgan.",
      en: "Lyabi-Hauz means “by the pond”. Shaded by ancient mulberry trees, this square has been Bukhara’s favourite place for tea and conversation for centuries.",
      ru: "Ляби-Хауз означает «у водоёма». В тени старых тутовых деревьев эта площадь веками была любимым местом бухарцев для чаепития и бесед.",
    },
  },
  {
    id: "samanid", img: "images/samanid.jpg", city: "bukhara", popular: false, shape: "dome", year: "X asr",
    lat: 39.7765, lng: 64.4011, mins: 2,
    name: { uz: "Somoniylar maqbarasi", en: "Samanid Mausoleum", ru: "Мавзолей Саманидов" },
    text: {
      uz: "Somoniylar maqbarasi — O‘rta Osiyodagi eng qadimiy saqlanib qolgan islomiy inshootlardan biri. Uning g‘ishtdan to‘qilgan naqshlari kun davomida yorug‘lik bilan rang o‘zgartiradi.",
      en: "The Samanid Mausoleum is one of the oldest surviving Islamic buildings in Central Asia. Its woven brick patterns change character with the light throughout the day.",
      ru: "Мавзолей Саманидов — одно из древнейших сохранившихся исламских сооружений Средней Азии. Его «плетёный» кирпичный узор меняется вместе со светом в течение дня.",
    },
  },

  // ── XIVA ────────────────────────────────────────────────
  {
    id: "itchan-kala", img: "images/itchan-kala.jpg", city: "khiva", popular: true, shape: "fortress", year: "X–XIX",
    lat: 41.3784, lng: 60.3637, mins: 4,
    name: { uz: "Ichan qal’a", en: "Itchan Kala", ru: "Ичан-Кала" },
    text: {
      uz: "Ichan qal’a — devorlar bilan o‘ralgan ichki shahar va ochiq osmon ostidagi muzey. Uning ichida ellikdan ortiq tarixiy obida va yuzlab qadimiy uylar saqlanib qolgan.",
      en: "Itchan Kala is a walled inner city and an open-air museum. More than fifty historic monuments and hundreds of old houses survive within its walls.",
      ru: "Ичан-Кала — окружённый стенами внутренний город и музей под открытым небом. В его стенах сохранились более пятидесяти памятников и сотни старинных домов.",
    },
  },
  {
    id: "kalta-minor", img: "images/kalta-minor.jpg", city: "khiva", popular: true, shape: "minaret", year: "1855",
    lat: 41.3786, lng: 60.3588, mins: 2,
    name: { uz: "Kalta Minor", en: "Kalta Minor Minaret", ru: "Минарет Кальта-Минор" },
    text: {
      uz: "Kalta Minor — “kalta minora” degani. U dunyodagi eng baland minora bo‘lishi kerak edi, ammo qurilish to‘xtab qolgan. Bugun u butunlay moviy koshin bilan qoplangan noyob minoradir.",
      en: "Kalta Minor means “short minaret”. It was meant to be the tallest in the world, but construction stopped. Today it is a unique tower clad entirely in turquoise tiles.",
      ru: "Кальта-Минор означает «короткий минарет». Он должен был стать самым высоким в мире, но стройка остановилась. Сегодня это уникальная башня, целиком покрытая бирюзовой плиткой.",
    },
  },
  {
    id: "juma-khiva", img: "images/juma-khiva.jpg", city: "khiva", popular: false, shape: "portal", year: "X–XVIII",
    lat: 41.3790, lng: 60.3610, mins: 3,
    name: { uz: "Juma masjidi", en: "Juma Mosque", ru: "Джума-мечеть" },
    text: {
      uz: "Xiva Juma masjidining tomini 213 ta o‘ymakor yog‘och ustun ko‘tarib turadi. Ularning ba’zilari ming yildan ortiq tarixga ega.",
      en: "The roof of Khiva’s Juma Mosque rests on 213 carved wooden columns. Some of them are more than a thousand years old.",
      ru: "Крышу хивинской Джума-мечети держат 213 резных деревянных колонн. Некоторым из них более тысячи лет.",
    },
  },
  {
    id: "tash-hauli", img: "images/tash-hauli.jpg", city: "khiva", popular: false, shape: "fortress", year: "1830",
    lat: 41.3792, lng: 60.3636, mins: 3,
    name: { uz: "Toshhovli saroyi", en: "Tash-Hauli Palace", ru: "Дворец Таш-Хаули" },
    text: {
      uz: "Toshhovli — Xiva xonlarining saroyi. Uning ayvonlaridagi moviy-oq naqshlar va o‘ymakor ustunlar Xorazm hunarmandlarining mahoratidan dalolat beradi.",
      en: "Tash-Hauli was the palace of the Khans of Khiva. The blue-and-white tiles and carved columns of its iwans show the mastery of Khorezm’s craftsmen.",
      ru: "Таш-Хаули — дворец хивинских ханов. Сине-белые изразцы и резные колонны его айванов говорят о мастерстве хорезмских ремесленников.",
    },
  },

  // ── TOSHKENT ────────────────────────────────────────────
  {
    id: "hazrati-imam", img: "images/hazrati-imam.jpg", city: "tashkent", popular: true, shape: "portal", year: "XVI",
    lat: 41.3389, lng: 69.2401, mins: 3,
    name: { uz: "Hazrati Imom majmuasi", en: "Hazrati Imam Complex", ru: "Комплекс Хазрати Имам" },
    text: {
      uz: "Hazrati Imom — Toshkentning ma’naviy markazi. Bu yerda dunyodagi eng qadimiy Qur’on qo‘lyozmalaridan biri — Usmon Mushafi saqlanadi.",
      en: "Hazrati Imam is the spiritual centre of Tashkent. It houses the Uthman Quran, one of the oldest surviving Quran manuscripts in the world.",
      ru: "Хазрати Имам — духовный центр Ташкента. Здесь хранится Коран Усмана — одна из древнейших сохранившихся рукописей Корана в мире.",
    },
  },
  {
    id: "chorsu", img: "images/chorsu.jpg", city: "tashkent", popular: false, shape: "bazaar", year: "XX",
    lat: 41.3266, lng: 69.2356, mins: 2,
    name: { uz: "Chorsu bozori", en: "Chorsu Bazaar", ru: "Базар Чорсу" },
    text: {
      uz: "Chorsu — “to‘rt yo‘l” degani. Ulkan moviy gumbaz ostidagi bu bozorda ziravorlar, quruq mevalar va issiq nonning hidi sizni qadimiy Ipak yo‘liga qaytaradi.",
      en: "Chorsu means “four roads”. Under its huge blue dome, the scent of spices, dried fruit and warm bread takes you back to the ancient Silk Road.",
      ru: "Чорсу означает «четыре дороги». Под огромным синим куполом ароматы специй, сухофруктов и горячих лепёшек переносят вас на древний Шёлковый путь.",
    },
  },
  {
    id: "kukeldash", img: "images/kukeldash.jpg", city: "tashkent", popular: false, shape: "portal", year: "1570",
    lat: 41.3253, lng: 69.2377, mins: 2,
    name: { uz: "Ko‘kaldosh madrasasi", en: "Kukeldash Madrasa", ru: "Медресе Кукельдаш" },
    text: {
      uz: "Ko‘kaldosh madrasasi Toshkentdagi eng katta saqlanib qolgan madrasalardan biri. U Chorsu bozori yonidagi tepalikda shahar ustida mag‘rur turibdi.",
      en: "Kukeldash is one of the largest surviving madrasas in Tashkent. It stands proudly on a hill above the city, right next to Chorsu Bazaar.",
      ru: "Кукельдаш — одно из крупнейших сохранившихся медресе Ташкента. Оно гордо возвышается на холме рядом с базаром Чорсу.",
    },
  },
  {
    id: "amir-timur", img: "images/amir-timur.jpg", city: "tashkent", popular: false, shape: "square", year: "1993",
    lat: 41.3113, lng: 69.2797, mins: 2,
    name: { uz: "Amir Temur xiyoboni", en: "Amir Timur Square", ru: "Сквер Амира Темура" },
    text: {
      uz: "Amir Temur xiyoboni — zamonaviy Toshkentning markazi. Bu yerda buyuk sarkardaning otliq haykali va Temuriylar tarixi davlat muzeyi joylashgan.",
      en: "Amir Timur Square is the centre of modern Tashkent. Here stand the equestrian statue of the great conqueror and the State Museum of Timurid History.",
      ru: "Сквер Амира Темура — центр современного Ташкента. Здесь стоят конная статуя великого полководца и Государственный музей истории Темуридов.",
    },
  },
];

// Suratlar: Wikimedia Commons (erkin litsenziyalar). Mualliflikni ko'rsatish shart.
const PHOTO_CREDITS = {
  "registan": { by: "Gustavo Jeronimo, MrPanyGoff", lic: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File%3ARegistanSquare_Samarkand.jpg" },
  "gur-emir": { by: "Willard84", lic: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File%3AShrineofAmirTimur.jpg" },
  "shahi-zinda": { by: "Petar Milošević", lic: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File%3AShah-i-Zinda%2C_Samarkand_%28Shohi-Zinda_majmuasi%2C_Samarqand%2C_%D0%A8%D0%B0%D1%85%D0%B8_%D0%97%D0%B8%D0%BD%D0%B4%D0%B0%29.jpg" },
  "bibi-khanym": { by: "Шухрат Саъдиев", lic: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File%3A%D0%9C%D0%B5%D1%87%D0%B5%D1%82%D1%8C_%D0%91%D0%B8%D0%B1%D0%B8_%D0%A5%D0%B0%D0%BD%D1%83%D0%BC._%D0%A1%D0%B0%D0%BC%D0%B0%D1%80%D0%BA%D0%B0%D0%BD%D0%B4.jpg" },
  "poi-kalon": { by: "O‘zbekiston Madaniy meros agentligi", lic: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File%3APoi_Kalon.jpg" },
  "ark": { by: "ほっきー", lic: "CC0", url: "https://commons.wikimedia.org/wiki/File%3AArk_of_Bukhara_2023.9.jpg" },
  "lyabi-hauz": { by: "Mario J. Schwaiger", lic: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File%3ANadir_Divan-Beghi_Madrassah.JPG" },
  "samanid": { by: "Apfel51", lic: "Public domain", url: "https://commons.wikimedia.org/wiki/File%3AUZ_Bukhara_Samanid-mausoleum.jpg" },
  "itchan-kala": { by: "Bgag", lic: "CC0", url: "https://commons.wikimedia.org/wiki/File%3AIslam_Khodja_Madrasa_01.jpg" },
  "juma-khiva": { by: "Dan Lundberg", lic: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File%3AJuma_Mosque_20140927_Uzbekistan_0284_Khiva_%2815638472913%29.jpg" },
  "kukeldash": { by: "Ymblanter", lic: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File%3AKukeldash_Madrasah_inner_yard.jpg" },
  "amir-timur": { by: "Doris Ingeborg Lohse", lic: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File%3AAmir-Timur-Platz_vom_Hotel_Usbekistan_in_Richtung_Westen.jpg" },
  "tash-hauli": { by: "Bgag", lic: "CC0", url: "https://commons.wikimedia.org/wiki/File%3ARoom_in_Tach_Khaouli.jpg" },
  "hazrati-imam": { by: "Ymblanter", lic: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File%3ABarakhan_Madrasah_Tashkent.jpg" },
  "chorsu": { by: "Theklan", lic: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File%3AChorsu_Market_general_view.jpg" },
  "kalta-minor": { by: "pastaitaken", lic: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File%3AKalta_Minar.jpg" },
};

// ── Ovqat va tunash: turkumlar (2GIS'da qidiriladi) ──
const FOOD_CATS = [
  { icon: "🍲", q: "Uzbek national cuisine restaurant", name: { uz: "Milliy taomlar", en: "Uzbek cuisine", ru: "Национальная кухня" } },
  { icon: "🍛", q: "plov center", name: { uz: "Osh markazlari", en: "Plov centres", ru: "Плов-центры" } },
  { icon: "🫖", q: "chaikhana tea house", name: { uz: "Choyxonalar", en: "Tea houses", ru: "Чайханы" } },
  { icon: "☕", q: "cafe coffee", name: { uz: "Kafe va qahva", en: "Cafés & coffee", ru: "Кафе и кофе" } },
  { icon: "🍷", q: "best restaurant", name: { uz: "Restoranlar", en: "Fine dining", ru: "Рестораны" } },
  { icon: "🥙", q: "fast food", name: { uz: "Tezkor taomlar", en: "Fast food", ru: "Фастфуд" } },
];
const HOTEL_CATS = [
  { icon: "🏨", q: "hotel", name: { uz: "Mehmonxonalar", en: "Hotels", ru: "Гостиницы" } },
  { icon: "✨", q: "boutique hotel", name: { uz: "Butik mehmonxonalar", en: "Boutique hotels", ru: "Бутик-отели" } },
  { icon: "🏡", q: "guest house", name: { uz: "Mehmon uylari", en: "Guest houses", ru: "Гостевые дома" } },
  { icon: "🎒", q: "hostel", name: { uz: "Hostellar", en: "Hostels", ru: "Хостелы" } },
];

// Har bir viloyatda albatta tatib ko'rish kerak bo'lgan taomlar
const DISHES = {
  samarkand: [
    { icon: "🍛", q: "Samarkand plov",
      name: { uz: "Samarqand oshi", en: "Samarkand plov", ru: "Самаркандский плов" },
      text: { uz: "Sariq sabzi va qo‘y go‘shti qatlam-qatlam qo‘yilib, aralashtirilmasdan pishiriladi.", en: "Layered with yellow carrots and lamb and cooked without stirring.", ru: "Готовится слоями с жёлтой морковью и бараниной, без перемешивания." } },
    { icon: "🫓", q: "Samarkand non bakery",
      name: { uz: "Samarqand noni", en: "Samarkand bread", ru: "Самаркандская лепёшка" },
      text: { uz: "Qalin, yaltiroq va uzoq saqlanadigan mashhur non — eng yaxshi sovg‘a.", en: "Thick, glossy and long-lasting — the city’s most famous bread and best souvenir.", ru: "Толстая, глянцевая и долго хранящаяся — лучший сувенир из города." } },
  ],
  bukhara: [
    { icon: "🍚", q: "Bukhara plov oshi sofi",
      name: { uz: "Oshi sofi", en: "Oshi sofi plov", ru: "Оши софи" },
      text: { uz: "Buxoroning o‘ziga xos palovi — yengil va xushbo‘y.", en: "Bukhara’s own style of plov — light and fragrant.", ru: "Бухарский плов особого приготовления — лёгкий и ароматный." } },
    { icon: "🥟", q: "tandir samsa",
      name: { uz: "Tandir somsa", en: "Tandoor samsa", ru: "Тандырная самса" },
      text: { uz: "Tandir devorida pishgan qarsildoq somsa — issiq holida yeyiladi.", en: "Crisp pastry baked on the wall of a clay oven — best eaten hot.", ru: "Хрустящая самса из тандыра — вкуснее всего горячей." } },
  ],
  khiva: [
    { icon: "🥟", q: "tukhum barak Khiva",
      name: { uz: "Tuxum barak", en: "Tukhum barak", ru: "Тухум барак" },
      text: { uz: "Ichiga tuxum solingan nozik chuchvara — Xorazmning faxri.", en: "Delicate dumplings filled with egg — the pride of Khorezm.", ru: "Нежные пельмени с яичной начинкой — гордость Хорезма." } },
    { icon: "🍜", q: "shivit oshi Khiva",
      name: { uz: "Shivit oshi", en: "Shivit oshi", ru: "Шивит оши" },
      text: { uz: "Shivit qo‘shilgan yashil lag‘mon, ustiga go‘shtli qayla qo‘yiladi.", en: "Green dill noodles served with a meat and vegetable topping.", ru: "Зелёная лапша с укропом под мясной подливкой." } },
  ],
  tashkent: [
    { icon: "🍛", q: "Tashkent plov center",
      name: { uz: "To‘y oshi", en: "Tashkent wedding plov", ru: "Свадебный плов" },
      text: { uz: "Toshkentcha palov — to‘y va bayramlarning asosiy taomi.", en: "Tashkent-style plov — the centrepiece of weddings and celebrations.", ru: "Ташкентский плов — главное блюдо свадеб и праздников." } },
    { icon: "🍝", q: "norin Tashkent",
      name: { uz: "Norin", en: "Norin", ru: "Нарын" },
      text: { uz: "Mayda to‘g‘ralgan xamir va ot go‘shtidan tayyorlanadigan sovuq taom.", en: "A cold dish of finely cut noodles and horse meat.", ru: "Холодное блюдо из мелко нарезанного теста и конины." } },
  ],
};
