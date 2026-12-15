/* ───────────── Rihla — ilova mantig'i ───────────── */
(() => {
  "use strict";

  // ── Matnlar (UI tarjimasi) ──────────────────────────
  const I18N = {
    uz: {
      hello: "Xush kelibsiz, sayohatchi",
      title: "O‘zbekistonni <em>tinglab</em> kashf eting",
      search: "Manzil yoki shahar qidiring",
      all: "Barchasi", popular: "Mashhur manzillar", allPlaces: "Barcha manzillar",
      places: "ta manzil", discover: "Kashf etish", favorites: "Sevimlilar",
      emptyFav: "Hali sevimlilar yo‘q", emptyFavHint: "Yoqqan manzilingizdagi yurakchani bosing — u shu yerda saqlanadi.",
      noResults: "Hech narsa topilmadi", noResultsHint: "Boshqa so‘z bilan qidirib ko‘ring.",
      listen: "Tinglash", min: "daq", next: "Keyingi nuqta", about: "Manzil haqida",
      directions: "Yo‘nalish", directionsHere: "Bu yerga yo‘nalish", walk: "piyoda",
      offline: "Oflayn", offlineReady: "Ilova oflayn ishlashga tayyor ✓",
      chooseLang: "Tilni tanlang", favAdded: "Sevimlilarga qo‘shildi", favRemoved: "Sevimlilardan olindi",
      install: "Telefonga o‘rnating", installHint: "Internetsiz ham ishlaydi", installBtn: "O‘rnatish",
      tts: "ovozli sintez", noTts: "Bu qurilmada ovozli o‘qish mavjud emas",
      regions: "Viloyatlar", openRegion: "Barchasi", listenAll: "Hammasini tinglash", audioTotal: "audio", back: "Orqaga", region: "Viloyat",
      tabDiscover: "Kashf", food: "Restoran", hotels: "Hotel", saved: "Sevimli", settings: "Sozlama",
      foodTitle: "Mazali <em>joylar</em>", foodSub: "Restoran, choyxona va kafelarni toping",
      hotelTitle: "Qulay <em>tunash</em>", hotelSub: "Mehmonxona va mehmon uylarini toping",
      nearMeFood: "Yaqinimdagi restoranlar", nearMeHotel: "Yaqinimdagi mehmonxonalar", openMaps: "2GIS’da ochiladi",
      locating: "Joylashuv aniqlanmoqda…", noGeo: "Joylashuv aniqlanmadi — shahar bo‘yicha qidiramiz",
      chooseCity: "Shaharni tanlang", categories: "Nimani qidiryapsiz?", mustTry: "Albatta tatib ko‘ring", findIt: "Qayerda?",
      booking: "Booking.com’da narxlarni ko‘rish", tip: "Maslahat",
      hotelTipText: "Eski shahar ichidagi mehmon uylari — milliy uslubdagi hovli, uy nonushtasi va obidalargacha piyoda yo‘l.",
      nearFood: "Yaqin restoranlar", nearHotel: "Yaqin mehmonxonalar",
      settingsTitle: "Sozlamalar", mood: "Kayfiyat", moodHint: "Ilova ranglari kayfiyatingizga moslashadi",
      themeAuto: "Avto", themeAutoHint: "Kun vaqtiga qarab", themeDay: "Kunduzgi", themeDayHint: "Yorqin va toza",
      themeEvening: "Kechki", themeEveningHint: "Iliq shafaq", themeNight: "Tungi", themeNightHint: "Sokin, ko‘zga yoqimli",
      language: "Til", bgShow: "Fonda obidalar almashsin", bgShowHint: "Bosh ekranda suratlar har 9 soniyada almashadi",
      appAbout: "Ilova haqida", version: "Versiya", offlineMode: "Oflayn rejim", on: "Faol", afterInstall: "O‘rnatilgach", photos: "Suratlar",
      greetM: "Xayrli tong", greetD: "Xayrli kun", greetE: "Xayrli kech",
      subDemo: "Demo rejim", subSecure: "Xavfsiz to‘lov", subTitle: "Samarqand shahar sayohati", subItems: "Registon, Go‘ri Amir, Shohi Zinda",
      subTotal: "Jami", subPay: "To‘lash", subMethods: "Visa, Mastercard, Apple Pay, Google Pay", subDone: "Demo rejim: haqiqiy to‘lov olinmadi",
      subActive: "Obuna faol (demo)", subHead: "Obuna", subHeadHint: "Audio-gid sayohatlari",
      mvWalk: "Piyoda", mvCar: "Mashinada", mvLoading: "Yuklanmoqda…", mvYou: "Siz", mvNoLoc: "Joylashuvingiz aniqlanmadi — marshrut uchun ruxsat bering",
      mvNoRoute: "Marshrut topilmadi", mvOnFoot: "piyoda", mvByCar: "mashinada", mvPlaces: "Yaqin joylar", mvNone: "Hech narsa topilmadi", mvFar: "dan",
      authLogin: "Hisobingizga kiring", authReg: "Yangi hisob yarating",
      roleUser: "Foydalanuvchi", roleOwner: "Business owner",
      roleUserHint: "Audio-gid tinglang va manzillarni saqlang", roleOwnerHint: "Biznesingiz joyini qo‘shing va boshqaring",
      fName: "Ism", fEmail: "Email", fPass: "Parol (kamida 6 belgi)", fPassLogin: "Parol",
      doLogin: "Kirish", doReg: "Ro‘yxatdan o‘tish", noAcc: "Hisobingiz yo‘qmi?", haveAcc: "Hisobingiz bormi?",
      errName: "Ismni kiriting", errEmail: "Email noto‘g‘ri", errPass: "Parol kamida 6 belgidan iborat bo‘lsin",
      errTaken: "Bu email band", errBad: "Email yoki parol xato", errNet: "Server bilan aloqa yo‘q, qayta urinib ko‘ring",
      errIsOwner: "Bu hisob Business owner sifatida ochilgan", errIsUser: "Bu hisob Foydalanuvchi sifatida ochilgan",
      welcome: "Xush kelibsiz", account: "Hisob", logout: "Chiqish", loggedOut: "Tizimdan chiqdingiz",
      myPlaces: "Mening joylarim", myPlacesHint: "Business owner sifatida o‘z joylaringizni qo‘shing",
      placeName: "Joy nomi", placeCity: "Shahar", placeDesc: "Qisqa tavsif (audio-gid matni)", add: "Qo‘shish",
      fillAll: "Barcha maydonlarni to‘ldiring", noOwn: "Hali joy qo‘shmadingiz", del: "O‘chirish", placeAdded: "Joy qo‘shildi",
      mapTitle: "Xaritada", mapNoKey: "Xarita ulanmagan — 2GIS API kaliti kerak", mapFail: "Xaritani yuklab bo‘lmadi — internetni tekshiring",
    },
    en: {
      hello: "Welcome, traveller",
      title: "Discover Uzbekistan <em>by ear</em>",
      search: "Search a place or city",
      all: "All", popular: "Popular places", allPlaces: "All places",
      places: "places", discover: "Discover", favorites: "Favourites",
      emptyFav: "No favourites yet", emptyFavHint: "Tap the heart on a place you love — it will be saved here.",
      noResults: "Nothing found", noResultsHint: "Try a different word.",
      listen: "Listen", min: "min", next: "Next stop", about: "About this place",
      directions: "Directions", directionsHere: "Directions here", walk: "walk",
      offline: "Offline", offlineReady: "Ready to work offline ✓",
      chooseLang: "Choose language", favAdded: "Added to favourites", favRemoved: "Removed from favourites",
      install: "Install on your phone", installHint: "Works without internet", installBtn: "Install",
      tts: "speech synthesis", noTts: "Speech is not available on this device",
      regions: "Regions", openRegion: "See all", listenAll: "Listen to all", audioTotal: "audio", back: "Back", region: "Region",
      tabDiscover: "Discover", food: "Food", hotels: "Hotels", saved: "Saved", settings: "Settings",
      foodTitle: "Tasty <em>places</em>", foodSub: "Find restaurants, tea houses and cafés",
      hotelTitle: "A cosy <em>stay</em>", hotelSub: "Find hotels and guest houses",
      nearMeFood: "Restaurants near me", nearMeHotel: "Hotels near me", openMaps: "Opens in 2GIS",
      locating: "Finding your location…", noGeo: "Location unavailable — searching by city",
      chooseCity: "Choose a city", categories: "What are you looking for?", mustTry: "Must try", findIt: "Where?",
      booking: "See prices on Booking.com", tip: "Tip",
      hotelTipText: "Guest houses inside the old town offer a traditional courtyard, home-made breakfast and a short walk to the monuments.",
      nearFood: "Restaurants nearby", nearHotel: "Hotels nearby",
      settingsTitle: "Settings", mood: "Mood", moodHint: "The app’s colours follow your mood",
      themeAuto: "Auto", themeAutoHint: "Follows time of day", themeDay: "Day", themeDayHint: "Bright and clean",
      themeEvening: "Evening", themeEveningHint: "Warm sunset", themeNight: "Night", themeNightHint: "Calm and easy on the eyes",
      language: "Language", bgShow: "Rotate monuments", bgShowHint: "Home background changes every 9 seconds",
      appAbout: "About", version: "Version", offlineMode: "Offline mode", on: "On", afterInstall: "After install", photos: "Photos",
      greetM: "Good morning", greetD: "Good afternoon", greetE: "Good evening",
      subDemo: "Demo mode", subSecure: "Secure payment", subTitle: "Samarkand city tour", subItems: "Registan, Gur-Emir, Shah-i-Zinda",
      subTotal: "Total", subPay: "Pay", subMethods: "Visa, Mastercard, Apple Pay, Google Pay", subDone: "Demo mode: no real payment was made",
      subActive: "Subscription active (demo)", subHead: "Subscription", subHeadHint: "Audio guide tours",
      mvWalk: "Walk", mvCar: "Drive", mvLoading: "Loading…", mvYou: "You", mvNoLoc: "Your location is unavailable — allow access to build a route",
      mvNoRoute: "No route found", mvOnFoot: "on foot", mvByCar: "by car", mvPlaces: "Nearby places", mvNone: "Nothing found", mvFar: "away",
      authLogin: "Sign in to your account", authReg: "Create a new account",
      roleUser: "User", roleOwner: "Business owner",
      roleUserHint: "Listen to audio guides and save places", roleOwnerHint: "Add and manage your own places",
      fName: "Name", fEmail: "Email", fPass: "Password (at least 6 characters)", fPassLogin: "Password",
      doLogin: "Sign in", doReg: "Sign up", noAcc: "No account yet?", haveAcc: "Already have an account?",
      errName: "Enter your name", errEmail: "Invalid email", errPass: "Password must be at least 6 characters",
      errTaken: "This email is already taken", errBad: "Wrong email or password", errNet: "Can’t reach the server, please try again",
      errIsOwner: "This account was created as a Business owner", errIsUser: "This account was created as a User",
      welcome: "Welcome", account: "Account", logout: "Sign out", loggedOut: "You have signed out",
      myPlaces: "My places", myPlacesHint: "As an owner, add your own places",
      placeName: "Place name", placeCity: "City", placeDesc: "Short description (audio guide text)", add: "Add",
      fillAll: "Please fill in all fields", noOwn: "You haven’t added any places yet", del: "Delete", placeAdded: "Place added",
      mapTitle: "On the map", mapNoKey: "Map not connected — a 2GIS API key is required", mapFail: "Couldn’t load the map — check your connection",
    },
    ru: {
      hello: "Добро пожаловать",
      title: "Открывайте Узбекистан <em>на слух</em>",
      search: "Найдите место или город",
      all: "Все", popular: "Популярные места", allPlaces: "Все места",
      places: "мест", discover: "Обзор", favorites: "Избранное",
      emptyFav: "Пока пусто", emptyFavHint: "Нажмите на сердечко у понравившегося места — оно сохранится здесь.",
      noResults: "Ничего не найдено", noResultsHint: "Попробуйте другое слово.",
      listen: "Слушать", min: "мин", next: "Следующая точка", about: "О месте",
      directions: "Маршрут", directionsHere: "Маршрут сюда", walk: "пешком",
      offline: "Офлайн", offlineReady: "Готово к работе офлайн ✓",
      chooseLang: "Выберите язык", favAdded: "Добавлено в избранное", favRemoved: "Удалено из избранного",
      install: "Установите на телефон", installHint: "Работает без интернета", installBtn: "Установить",
      tts: "синтез речи", noTts: "Синтез речи недоступен на этом устройстве",
      regions: "Регионы", openRegion: "Все", listenAll: "Слушать всё", audioTotal: "аудио", back: "Назад", region: "Регион",
      tabDiscover: "Обзор", food: "Еда", hotels: "Отели", saved: "Избранное", settings: "Настройки",
      foodTitle: "Вкусные <em>места</em>", foodSub: "Рестораны, чайханы и кафе",
      hotelTitle: "Уютный <em>ночлег</em>", hotelSub: "Гостиницы и гостевые дома",
      nearMeFood: "Рестораны рядом со мной", nearMeHotel: "Отели рядом со мной", openMaps: "Откроется в 2GIS",
      locating: "Определяем местоположение…", noGeo: "Местоположение недоступно — ищем по городу",
      chooseCity: "Выберите город", categories: "Что вы ищете?", mustTry: "Обязательно попробуйте", findIt: "Где?",
      booking: "Цены на Booking.com", tip: "Совет",
      hotelTipText: "Гостевые дома в старом городе — традиционный дворик, домашний завтрак и памятники в шаговой доступности.",
      nearFood: "Рестораны рядом", nearHotel: "Отели рядом",
      settingsTitle: "Настройки", mood: "Настроение", moodHint: "Цвета приложения подстраиваются под настроение",
      themeAuto: "Авто", themeAutoHint: "По времени суток", themeDay: "Дневная", themeDayHint: "Светлая и чистая",
      themeEvening: "Вечерняя", themeEveningHint: "Тёплый закат", themeNight: "Ночная", themeNightHint: "Спокойная для глаз",
      language: "Язык", bgShow: "Смена памятников", bgShowHint: "Фон главного экрана меняется каждые 9 секунд",
      appAbout: "О приложении", version: "Версия", offlineMode: "Офлайн-режим", on: "Включён", afterInstall: "После установки", photos: "Фото",
      greetM: "Доброе утро", greetD: "Добрый день", greetE: "Добрый вечер",
      subDemo: "Демо-режим", subSecure: "Безопасная оплата", subTitle: "Обзорный тур по Самарканду", subItems: "Регистан, Гур-Эмир, Шахи-Зинда",
      subTotal: "Итого", subPay: "Оплатить", subMethods: "Visa, Mastercard, Apple Pay, Google Pay", subDone: "Демо-режим: реальная оплата не производилась",
      subActive: "Подписка активна (демо)", subHead: "Подписка", subHeadHint: "Аудиогид-туры",
      mvWalk: "Пешком", mvCar: "На машине", mvLoading: "Загрузка…", mvYou: "Вы", mvNoLoc: "Местоположение недоступно — разрешите доступ для маршрута",
      mvNoRoute: "Маршрут не найден", mvOnFoot: "пешком", mvByCar: "на машине", mvPlaces: "Места рядом", mvNone: "Ничего не найдено", mvFar: "от вас",
      authLogin: "Войдите в аккаунт", authReg: "Создайте новый аккаунт",
      roleUser: "Пользователь", roleOwner: "Business owner",
      roleUserHint: "Слушайте аудиогиды и сохраняйте места", roleOwnerHint: "Добавляйте и ведите свои места",
      fName: "Имя", fEmail: "Email", fPass: "Пароль (не менее 6 символов)", fPassLogin: "Пароль",
      doLogin: "Войти", doReg: "Зарегистрироваться", noAcc: "Нет аккаунта?", haveAcc: "Уже есть аккаунт?",
      errName: "Введите имя", errEmail: "Неверный email", errPass: "Пароль — не менее 6 символов",
      errTaken: "Этот email уже занят", errBad: "Неверный email или пароль", errNet: "Нет связи с сервером, попробуйте ещё раз",
      errIsOwner: "Этот аккаунт создан как Business owner", errIsUser: "Этот аккаунт создан как Пользователь",
      welcome: "Добро пожаловать", account: "Аккаунт", logout: "Выйти", loggedOut: "Вы вышли из аккаунта",
      myPlaces: "Мои места", myPlacesHint: "Как владелец, добавляйте свои места",
      placeName: "Название места", placeCity: "Город", placeDesc: "Краткое описание (текст аудиогида)", add: "Добавить",
      fillAll: "Заполните все поля", noOwn: "Вы ещё не добавили мест", del: "Удалить", placeAdded: "Место добавлено",
      mapTitle: "На карте", mapNoKey: "Карта не подключена — нужен API-ключ 2GIS", mapFail: "Не удалось загрузить карту — проверьте интернет",
    },
  };

  // ── Holat ──────────────────────────────────────────
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem("rihla:" + k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem("rihla:" + k, JSON.stringify(v)); } catch {} },
  };
  const state = {
    lang: store.get("lang", "uz"),
    favs: new Set(store.get("favs", [])),
    tab: "discover",
    city: "all",
    query: "",
    region: null,   // tanlangan viloyat oynasi (null — bosh ekran)
    theme: store.get("theme", "auto"),        // auto | day | evening | night
    slideshow: store.get("slideshow", true),  // bosh ekranda fon almashinuvi
    svcCity: "samarkand",                     // Restoran/Hotel bo'limidagi shahar
  };
  const byId = Object.fromEntries(PLACES.map(p => [p.id, p]));
  const t = k => I18N[state.lang][k] ?? k;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ── Ikonlar ───────────────────────────────────────
  const IC = {
    play: '<svg viewBox="0 0 24 24"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24"><rect x="5.5" y="4" width="4.5" height="16" rx="1.4"/><rect x="14" y="4" width="4.5" height="16" rx="1.4"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/></svg>',
    head: '<svg viewBox="0 0 24 24"><path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/></svg>',
  };

  // ── Rasm o'rniga: generativ SVG illyustratsiyalar ──
  const PALETTE = {
    turq:  ["#17A3A6", "#0B4A63", "#9BE3D7", "#06283A"],
    terra: ["#E4925A", "#8A3A22", "#FAD3A4", "#44190E"],
    ochre: ["#E9B45A", "#985A1E", "#FBE4B0", "#4A2A0B"],
    lapis: ["#4C6FD6", "#1A2D6E", "#B7C6F7", "#0C1638"],
  };
  let artSeq = 0;
  function art(place, cls = "") {
    const [c0, c1, light, dark] = PALETTE[CITIES[place.city].hue];
    const u = "a" + (++artSeq);
    const sil = `fill="${dark}" fill-opacity=".82"`;
    const cut = `fill="${light}" fill-opacity=".28"`;
    const shapes = {
      portal: `
        <rect x="70" y="250" width="22" height="250" ${sil}/><path d="M66 250h30l-4-18h-22z" ${sil}/>
        <rect x="308" y="250" width="22" height="250" ${sil}/><path d="M304 250h30l-4-18h-22z" ${sil}/>
        <path d="M112 500V300c0-30 40-40 40-40h96s40 10 40 40v200z" ${sil}/>
        <rect x="104" y="250" width="192" height="250" ${sil}/>
        <path d="M150 500V350q0-50 50-72 50 22 50 72v150z" ${cut}/>
        <path d="M118 262h164" stroke="${light}" stroke-opacity=".35" stroke-width="3"/>`,
      dome: `
        <path d="M118 300c0-92 164-92 164 0z" ${sil}/>
        <path d="M200 208v-26" stroke="${dark}" stroke-opacity=".82" stroke-width="5"/><circle cx="200" cy="178" r="7" ${sil}/>
        <path d="M150 300c4-50 22-76 50-92M250 300c-4-50-22-76-50-92M200 208v92" stroke="${light}" stroke-opacity=".3" stroke-width="2.5" fill="none"/>
        <rect x="128" y="296" width="144" height="40" ${sil}/>
        <rect x="96" y="336" width="208" height="164" ${sil}/>
        <path d="M168 500v-80q0-34 32-48 32 14 32 48v80z" ${cut}/>`,
      minaret: `
        <path d="M168 500l14-330h36l14 330z" ${sil}/>
        <rect x="172" y="146" width="56" height="26" rx="3" ${sil}/>
        <path d="M178 146q22-40 44 0z" ${sil}/>
        <path d="M176 240h48M174 300h52M172 360h56M170 420h60" stroke="${light}" stroke-opacity=".3" stroke-width="3"/>
        <rect x="30" y="400" width="120" height="100" ${sil}/><path d="M50 400c0-46 80-46 80 0z" ${sil}/>
        <rect x="250" y="380" width="130" height="120" ${sil}/><path d="M276 380c0-50 78-50 78 0z" ${sil}/>`,
      fortress: `
        <path d="M30 500V330l40-12 30 12v-12h200v12l30-12 40 12v170z" ${sil}/>
        ${Array.from({ length: 10 }, (_, i) => `<rect x="${104 + i * 20}" y="304" width="12" height="16" ${sil}/>`).join("")}
        <path d="M40 330q30-26 60 0M300 330q30-26 60 0" ${sil}/>
        <path d="M172 500v-74q0-30 28-42 28 12 28 42v74z" ${cut}/>
        <path d="M30 400h340" stroke="${light}" stroke-opacity=".18" stroke-width="3"/>`,
      bazaar: `
        <path d="M60 420c0-170 280-170 280 0z" ${sil}/>
        <path d="M110 420c6-80 40-120 90-130M290 420c-6-80-40-120-90-130M200 290v130" stroke="${light}" stroke-opacity=".3" stroke-width="3" fill="none"/>
        <rect x="40" y="416" width="320" height="84" ${sil}/>
        ${[80, 150, 220, 290].map(x => `<path d="M${x} 500v-38q0-18 15-24 15 6 15 24v38z" ${cut}/>`).join("")}`,
      square: `
        <rect x="40" y="370" width="320" height="130" ${sil}/>
        ${[60, 120, 180, 240, 300].map(x => `<path d="M${x} 500v-60q0-26 20-36 20 10 20 36v60z" ${cut}/>`).join("")}
        <path d="M80 370c0-40 60-40 60 0zM170 370c0-40 60-40 60 0zM260 370c0-40 60-40 60 0z" ${sil}/>
        <circle cx="40" cy="330" r="38" ${sil}/><circle cx="360" cy="320" r="44" ${sil}/>`,
    };
    return `<svg class="artsvg ${cls}" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c0}"/><stop offset="1" stop-color="${c1}"/></linearGradient>
        <pattern id="${u}p" width="56" height="56" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="${light}" stroke-opacity=".16" stroke-width="1.4">
            <rect x="16" y="16" width="24" height="24"/><rect x="16" y="16" width="24" height="24" transform="rotate(45 28 28)"/>
          </g>
        </pattern>
      </defs>
      <rect width="400" height="500" fill="url(#${u}g)"/>
      <rect width="400" height="500" fill="url(#${u}p)"/>
      <circle cx="300" cy="120" r="56" fill="${light}" fill-opacity=".35"/>
      ${shapes[place.shape] || shapes.portal}
    </svg>`;
  }

  // Surat bo'lsa — surat, bo'lmasa — chizma
  const cover = (p, eager = false) => p.img
    ? `<img class="photo" src="${p.img}" alt="${esc(p.name[state.lang])}" ${eager ? "" : 'loading="lazy"'} decoding="async">`
    : art(p);

  // ── Yordamchilar ─────────────────────────────────
  const cityName = id => CITIES[id][state.lang];
  const hue = p => CITIES[p.city].hue;
  const fmt = s => { s = Math.max(0, Math.floor(s || 0)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
  function distKm(a, b) {
    const R = 6371, r = x => x * Math.PI / 180;
    const dLat = r(b.lat - a.lat), dLng = r(b.lng - a.lng);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  // Kartadagi davomiylik: audio fayl bo'lsa — mins, bo'lmasa — sintez matni uzunligidan
  const durSec = p => p.audio?.[state.lang] ? p.mins * 60 : (p.name[state.lang].length + 2 + p.text[state.lang].length) / 14;
  const durLabel = p => p.audio?.[state.lang] ? `${p.mins} ${t("min")}` : fmt(durSec(p));
  const regionName = c => CITIES[c].region[state.lang];
  function nextPlace(p) {
    const same = PLACES.filter(x => x.city === p.city);
    return same[(same.indexOf(p) + 1) % same.length];
  }
  const norm = s => s.toLowerCase().replace(/[‘’ʻʼ'`]/g, "");
  function matches(p) {
    if (state.city !== "all" && p.city !== state.city) return false;
    if (!state.query) return true;
    const q = norm(state.query);
    const hay = [...Object.values(p.name), ...Object.values(CITIES[p.city])].map(norm).join(" ");
    return hay.includes(q);
  }

  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg; el.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  // ── Kartalar ─────────────────────────────────────
  const favBtn = p => `<button class="fav ${state.favs.has(p.id) ? "on" : ""}" data-fav="${p.id}" aria-label="${t("favorites")}">${IC.heart}</button>`;

  function heroCard(p) {
    return `<div class="hero-card" data-open="${p.id}" role="button" tabindex="0">
      <div class="art">${cover(p)}</div>
      ${favBtn(p)}
      <div class="meta">
        <div class="city">${esc(cityName(p.city))} · ${esc(p.year)}</div>
        <h3>${esc(p.name[state.lang])}</h3>
        <div class="row">
          <button class="listen" data-play="${p.id}"><span class="pb">${IC.play}</span>${t("listen")}</button>
          <span class="dur">${durLabel(p)}</span>
        </div>
      </div>
    </div>`;
  }
  function rowCard(p, i = 0) {
    const playing = Player.place === p;
    return `<div class="card ${playing ? "is-playing" : ""}" data-open="${p.id}" role="button" tabindex="0" style="animation-delay:${i * 40}ms">
      <div class="thumb">${cover(p)}</div>
      <div class="info">
        <div class="city c-${hue(p)}">${esc(cityName(p.city))}</div>
        <h3>${esc(p.name[state.lang])}</h3>
        <div class="sub"><span>${IC.head}${durLabel(p)}</span><span>${IC.clock}${esc(p.year)}</span></div>
      </div>
      ${favBtn(p)}
    </div>`;
  }
  function emptyState(title, hint, kind) {
    const ill = kind === "fav"
      ? `<svg class="ill" viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="#EDE3D1"/><path d="M60 88s-24-15-24-34a13 13 0 0 1 24-8 13 13 0 0 1 24 8c0 19-24 34-24 34z" fill="none" stroke="#C99A3B" stroke-width="4" stroke-linejoin="round"/><g fill="none" stroke="#0E7C86" stroke-opacity=".35" stroke-width="2"><rect x="48" y="12" width="24" height="24" transform="rotate(45 60 24)"/></g></svg>`
      : `<svg class="ill" viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="#EDE3D1"/><circle cx="54" cy="54" r="20" fill="none" stroke="#0E7C86" stroke-width="5"/><path d="M69 69l16 16" stroke="#0E7C86" stroke-width="6" stroke-linecap="round"/></svg>`;
    return `<div class="empty">${ill}<h3>${title}</h3><p>${hint}</p></div>`;
  }

  // ── Ko'rinishlar ─────────────────────────────────
  let deferredInstall = null;

  const chevron = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';
  const backIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>';

  // Viloyat kartasi (bosh ekrandagi 2×2 to'r)
  function regionTile(c, i) {
    const n = PLACES.filter(p => p.city === c).length;
    return `<button class="region-tile" data-region="${c}" style="animation-delay:${i * 60}ms">
      <img class="photo" src="${CITIES[c].cover}" alt="" loading="lazy" decoding="async">
      <span class="rt-shade b-${CITIES[c].hue}"></span>
      <span class="rt-meta"><b>${esc(cityName(c))}</b><small>${n} ${t("places")}</small></span>
    </button>`;
  }

  // Manzillarni viloyat bo'yicha guruhlash
  function grouped(list, withLink = true) {
    return Object.keys(CITIES).map(c => {
      const items = list.filter(p => p.city === c);
      if (!items.length) return "";
      return `<section class="group">
        <${withLink ? `button data-region="${c}"` : "div"} class="group-h">
          <i class="gdot b-${CITIES[c].hue}"></i>
          <span class="gt"><b>${esc(regionName(c))}</b><small>${items.length} ${t("places")}</small></span>
          ${withLink ? `<span class="gl">${t("openRegion")}${chevron}</span>` : ""}
        </${withLink ? "button" : "div"}>
        <div class="list">${items.map(rowCard).join("")}</div>
      </section>`;
    }).join("");
  }

  function renderDiscover() {
    const h = new Date().getHours();
    const greet = h < 12 ? t("greetM") : h < 18 ? t("greetD") : t("greetE");
    $("#view").innerHTML = `
      <section class="hello">
        <div class="eyebrow">${greet} 👋</div>
        <h1>${t("title")}</h1>
        <button class="bg-cap" id="bgCap"></button>
      </section>
      <label class="search">
        ${IC.search}
        <input id="q" type="search" autocomplete="off" placeholder="${t("search")}" value="${esc(state.query)}" />
        <button class="clear" id="qClear" ${state.query ? "" : "hidden"} aria-label="Clear">${IC.x}</button>
      </label>
      ${deferredInstall ? `<div class="install"><div class="t"><b>${t("install")}</b><span>${t("installHint")}</span></div><button id="installBtn">${t("installBtn")}</button></div>` : ""}
      <div id="results"></div>`;

    const q = $("#q");
    q.addEventListener("input", () => {
      state.query = q.value.trim();
      $("#qClear").hidden = !state.query;
      renderResults();
    });
    $("#qClear").addEventListener("click", e => {
      e.preventDefault(); q.value = ""; state.query = ""; $("#qClear").hidden = true; renderResults(); q.focus();
    });
    renderResults();
  }

  function renderResults() {
    const list = PLACES.filter(matches);
    let html = "";
    if (!state.query) {
      html += `<div class="section-h"><h2>${t("regions")}</h2></div>
        <div class="regions">${Object.keys(CITIES).map(regionTile).join("")}</div>
        <div class="section-h"><h2>${t("popular")}</h2></div>
        <div class="carousel">${list.filter(p => p.popular).map(heroCard).join("")}</div>`;
    }
    html += list.length ? grouped(list) : emptyState(t("noResults"), t("noResultsHint"), "search");
    $("#results").innerHTML = html;
  }

  // Viloyat oynasi
  function renderRegion() {
    const c = state.region, city = CITIES[c];
    const list = PLACES.filter(p => p.city === c);
    const total = list.reduce((s, p) => s + durSec(p), 0);
    $("#view").innerHTML = `
      <section class="r-hero">
        <button class="r-back" id="rBack" aria-label="${t("back")}">${backIcon}</button>
        <div class="r-eyebrow">${esc(regionName(c))}</div>
        <h1 class="r-title">${esc(cityName(c))}</h1>
        <p class="r-tag">${esc(city.tagline[state.lang])}</p>
        <div class="r-stats">
          <span><b>${list.length}</b> ${t("places")}</span><i></i>
          <span><b>${fmt(total)}</b> ${t("audioTotal")}</span>
        </div>
        <button class="r-play" data-play="${list[0].id}"><span class="pb">${IC.play}</span>${t("listenAll")}</button>
      </section>
      <div class="chips r-switch">
        ${Object.keys(CITIES).map(k => `<button class="chip ${k === c ? "is-active" : ""}" data-switch="${k}"><i class="b-${CITIES[k].hue}"></i>${esc(cityName(k))}</button>`).join("")}
      </div>
      <div class="map-card map-region" id="rMap"></div>
      <div class="list r-list">${list.map(rowCard).join("")}</div>`;
    $("#rBack").addEventListener("click", () => goHome());
    Maps.mount("region", $("#rMap"), list.map(p => ({ id: p.id, lat: p.lat, lng: p.lng })), { zoom: 12 });
  }

  function renderFavorites() {
    const list = PLACES.filter(p => state.favs.has(p.id));
    $("#view").innerHTML = `
      ${pageHero("♥ " + list.length + " " + t("places"), t("favorites"), "")}
      ${list.length ? grouped(list, false) : emptyState(t("emptyFav"), t("emptyFavHint"), "fav")}`;
  }

  // ── Orqa fon: har bir ekranda tarixiy obida surati ──
  // Bosh ekranda suratlar almashib turadi, boshqa bo'limlarda — mavzuga mos obida
  const SCENE_BG = {
    food: "images/lyabi-hauz.jpg",      // Labi Hovuz — choyxonalar maskani
    hotels: "images/tash-hauli.jpg",    // Toshhovli saroyi xonasi
    favorites: "images/shahi-zinda.jpg",
    settings: "images/kalta-minor.jpg",
  };
  const SLIDES = PLACES.filter(p => p.img);
  let bgFront = "bgA", bgUrl = null, slideTimer = null, slideIdx = 0;

  function showBg(url) {
    if (url === bgUrl) return;
    bgUrl = url;
    const cur = $("#" + bgFront), nextId = bgFront === "bgA" ? "bgB" : "bgA", nxt = $("#" + nextId);
    nxt.style.backgroundImage = `url("${url}")`;
    nxt.classList.remove("show"); void nxt.offsetWidth;   // ken-burns animatsiyasini qayta boshlash
    nxt.classList.add("show"); cur.classList.remove("show");
    bgFront = nextId;
  }
  function showSlide() {
    const p = SLIDES[slideIdx];
    showBg(p.img);
    const cap = $("#bgCap");
    if (cap) { cap.dataset.open = p.id; cap.innerHTML = `<i></i>${esc(p.name[state.lang])} · ${esc(cityName(p.city))}`; }
  }
  function applyScene() {
    const app = $("#app");
    clearInterval(slideTimer);
    const region = state.tab === "discover" && state.region;
    app.classList.toggle("is-region", !!region);
    if (region) {
      const h = CITIES[region].hue;
      app.style.setProperty("--rdark", PALETTE[h][3]);
      showBg(CITIES[region].cover);
    } else if (SCENE_BG[state.tab]) {
      showBg(SCENE_BG[state.tab]);
    } else {
      showSlide();
      if (state.slideshow) slideTimer = setInterval(() => { slideIdx = (slideIdx + 1) % SLIDES.length; showSlide(); }, 9000);
    }
    syncThemeColor();
  }

  // ── Mavzu (kayfiyat) ──────────────────────────────
  const autoTheme = () => { const h = new Date().getHours(); return h >= 6 && h < 17 ? "day" : h >= 17 && h < 20 ? "evening" : "night"; };
  function applyTheme() {
    document.documentElement.dataset.theme = state.theme === "auto" ? autoTheme() : state.theme;
    syncThemeColor();
  }
  function syncThemeColor() {
    const meta = document.querySelector('meta[name="theme-color"]');
    const app = $("#app");
    meta.content = app.classList.contains("is-region")
      ? getComputedStyle(app).getPropertyValue("--rdark").trim()
      : getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
  }
  setInterval(() => { if (state.theme === "auto") applyTheme(); }, 5 * 60 * 1000);

  // ── Restoran va Hotel ─────────────────────────────
  const cityCenter = c => { const p = PLACES.find(x => x.city === c); return { lat: p.lat, lng: p.lng }; };
  // Yaqinimdagi restoran/hotel — ilova ichidagi xaritada
  function nearMe(kind) {
    MapView.show({ q: kind === "food" ? "restaurants" : "hotels", nearMe: true, center: cityCenter(state.svcCity), title: t(kind === "food" ? "nearMeFood" : "nearMeHotel") });
  }

  const pageHero = (eyebrow, title, sub) => `
    <section class="page-hero">
      <div class="eyebrow">${eyebrow}</div>
      <h1>${title}</h1>
      ${sub ? `<p>${sub}</p>` : ""}
    </section>`;
  const cityChips = () => `<div class="chips">${Object.keys(CITIES).map(k =>
    `<button class="chip ${k === state.svcCity ? "is-active" : ""}" data-svc-city="${k}"><i class="b-${CITIES[k].hue}"></i>${esc(cityName(k))}</button>`).join("")}</div>`;
  const pinIc = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/></svg>';
  const extIc = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 5h5v5M19 5l-8 8M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4"/></svg>';
  const catCard = (c, i) => `<button class="cat" data-map-q="${esc(c.q)}" data-map-title="${esc(c.name[state.lang])}" style="animation-delay:${i * 40}ms">
      <span class="cat-ic">${c.icon}</span><b>${esc(c.name[state.lang])}</b><small>${esc(cityName(state.svcCity))} ${pinIc}</small></button>`;
  const nearBtn = kind => `<button class="near-btn" data-near="${kind}">
      <span class="nb-ic">${pinIc}</span>
      <span class="nb-t"><b>${t(kind === "food" ? "nearMeFood" : "nearMeHotel")}</b><small>${t("openMaps")}</small></span>${chevron}</button>`;

  function renderFood() {
    const c = state.svcCity;
    $("#view").innerHTML = `
      ${pageHero("🍽 " + t("food"), t("foodTitle"), t("foodSub"))}
      ${nearBtn("food")}
      <div class="section-h"><h2>${t("chooseCity")}</h2></div>
      ${cityChips()}
      <div class="section-h"><h2>${t("categories")}</h2></div>
      <div class="cat-grid">${FOOD_CATS.map(catCard).join("")}</div>
      <div class="section-h"><h2>${t("mustTry")}</h2><span>${esc(cityName(c))}</span></div>
      <div class="list">${DISHES[c].map((d, i) => `
        <div class="dish" style="animation-delay:${i * 60}ms">
          <span class="dish-ic">${d.icon}</span>
          <div class="info"><b>${esc(d.name[state.lang])}</b><p>${esc(d.text[state.lang])}</p></div>
          <button class="dish-go" data-map-q="${esc(d.q)}" data-map-title="${esc(d.name[state.lang])}">${t("findIt")}</button>
        </div>`).join("")}
      </div>`;
  }

  function renderHotels() {
    const c = state.svcCity;
    $("#view").innerHTML = `
      ${pageHero("🛏 " + t("hotels"), t("hotelTitle"), t("hotelSub"))}
      ${nearBtn("hotel")}
      <div class="section-h"><h2>${t("chooseCity")}</h2></div>
      ${cityChips()}
      <div class="section-h"><h2>${t("categories")}</h2></div>
      <div class="cat-grid">${HOTEL_CATS.map(catCard).join("")}</div>
      <a class="booking" href="https://www.booking.com/searchresults.html?ss=${encodeURIComponent(CITIES[c].en)}" target="_blank" rel="noopener">
        <span class="bk-logo">B.</span><span class="nb-t"><b>${t("booking")}</b><small>${esc(cityName(c))}</small></span>${extIc}
      </a>
      <div class="tip"><b>💡 ${t("tip")}</b><p>${t("hotelTipText")}</p></div>`;
  }

  function renderSettings() {
    const themes = [["auto", "themeAuto"], ["day", "themeDay"], ["evening", "themeEvening"], ["night", "themeNight"]];
    const installed = !!navigator.serviceWorker?.controller;
    $("#view").innerHTML = `
      ${pageHero("⚙ Rihla", t("settingsTitle"), "")}
      ${accountCards()}
      ${subCard()}
      <div class="set-card">
        <div class="set-h"><b>${t("mood")}</b><small>${t("moodHint")}</small></div>
        <div class="themes">${themes.map(([k, l]) => `
          <button class="theme-opt ${state.theme === k ? "is-active" : ""}" data-theme-opt="${k}">
            <span class="sw sw-${k}"><span class="sw-top"></span><span class="sw-line"></span><span class="sw-line s"></span></span>
            <b>${t(l)}</b><small>${t(l + "Hint")}</small>
          </button>`).join("")}
        </div>
      </div>
      <div class="set-card">
        <div class="set-h"><b>${t("language")}</b></div>
        <div class="seg seg-set">${["uz", "en", "ru"].map(l => `<button class="${state.lang === l ? "is-active" : ""}" data-lang-opt="${l}">${{ uz: "O‘zbek", en: "English", ru: "Русский" }[l]}</button>`).join("")}</div>
      </div>
      <div class="set-card set-row">
        <div class="set-h"><b>${t("bgShow")}</b><small>${t("bgShowHint")}</small></div>
        <button class="switch ${state.slideshow ? "on" : ""}" id="slideToggle" role="switch" aria-checked="${state.slideshow}"><i></i></button>
      </div>
      <div class="set-card">
        <div class="set-h"><b>${t("appAbout")}</b></div>
        <ul class="about">
          <li><span>${t("version")}</span><b>1.1</b></li>
          <li><span>${t("offlineMode")}</span><b>${installed ? "✓ " + t("on") : t("afterInstall")}</b></li>
          <li><span>${t("photos")}</span><b>Wikimedia Commons</b></li>
        </ul>
      </div>`;
    Owner.refresh();
  }

  function openRegion(c, replace = false) {
    state.region = c; state.tab = "discover"; state.svcCity = c;
    replace ? history.replaceState({ region: c }, "") : history.pushState({ region: c }, "");
    render(); window.scrollTo({ top: 0, behavior: replace ? "smooth" : "auto" });
  }
  function goHome() {
    if (history.state?.region) history.back();
    else { state.region = null; render(); }
  }

  function render() {
    Maps.destroy("region");
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    $("#langLabel").textContent = state.lang.toUpperCase();
    document.querySelectorAll(".tab").forEach(b => b.classList.toggle("is-active", b.dataset.tab === state.tab));
    const n = state.favs.size;
    $("#favBadge").hidden = !n; $("#favBadge").textContent = n;
    applyTheme();
    const views = { discover: state.region ? renderRegion : renderDiscover, food: renderFood, hotels: renderHotels, favorites: renderFavorites, settings: renderSettings };
    views[state.tab]();
    applyScene();
  }

  // ── Sevimlilar ───────────────────────────────────
  function toggleFav(id) {
    const on = !state.favs.has(id);
    on ? state.favs.add(id) : state.favs.delete(id);
    store.set("favs", [...state.favs]);
    toast(on ? t("favAdded") : t("favRemoved"));
    document.querySelectorAll(`[data-fav="${id}"]`).forEach(b => {
      b.classList.toggle("on", on); b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
    });
    const n = state.favs.size; $("#favBadge").hidden = !n; $("#favBadge").textContent = n;
    if (Player.place?.id === id) syncFavBtn();
    if (state.tab === "favorites" && !on) setTimeout(renderFavorites, 250);
  }

  // ── Audio dvigateli ──────────────────────────────
  // Rejim "file": audio/<id>-<til>.mp3 (data.js dagi `audio` maydoni orqali)
  // Rejim "tts":  fayl bo'lmasa — qurilmaning ovozli sintezi (oflayn ham ishlaydi)
  const TTS_LANG = { uz: ["uz", "tr"], en: ["en"], ru: ["ru"] };
  const TTS_CODE = { uz: "uz-UZ", en: "en-US", ru: "ru-RU" };
  const CHARS_PER_SEC = 14;

  const Player = {
    place: null, lang: "uz", mode: "tts", audio: null,
    duration: 0, pos: 0, playing: false,
    text: "", utter: null, anchorPos: 0, anchorT: 0, raf: 0,

    load(place, lang) {
      this.stop();
      this.place = place; this.lang = lang; this.pos = 0;
      this.text = `${place.name[lang]}. ${place.text[lang]}`;
      const src = place.audio?.[lang];
      if (src) {
        this.mode = "file";
        const a = this.audio = new Audio(src);
        a.preload = "metadata";
        this.duration = place.mins * 60;
        // Eski (to'xtatilgan) audio hodisalari yangisiga tegmasligi uchun `this.audio !== a` tekshiriladi
        a.addEventListener("loadedmetadata", () => { if (this.audio !== a) return; this.duration = a.duration; ui.tick(); });
        a.addEventListener("ended", () => { if (this.audio === a) this.onEnded(); });
        a.addEventListener("error", () => { // fayl topilmasa — sintezga o'tamiz
          if (this.audio !== a) return;
          const was = this.playing; this.audio = null; this.useTts(); if (was) this.play();
        });
      } else this.useTts();
      this.setMediaSession();
      ui.tick();
    },
    useTts() {
      this.mode = "tts";
      this.duration = this.text.length / CHARS_PER_SEC;
    },
    play() {
      if (!this.place) return;
      if (this.pos >= this.duration - 0.2) this.pos = 0;
      this.playing = true;
      if (this.mode === "file" && this.audio) {
        this.audio.currentTime = this.pos;
        this.audio.play().catch(() => { this.audio = null; this.useTts(); this.speakFrom(this.pos); });
      } else this.speakFrom(this.pos);
      this.loop(); ui.state();
    },
    pause() {
      this.playing = false;
      if (this.mode === "file" && this.audio) this.audio.pause();
      else this.cancelTts();
      cancelAnimationFrame(this.raf); ui.state(); ui.tick();
    },
    toggle() { this.playing ? this.pause() : this.play(); },
    seek(sec) {
      this.pos = Math.max(0, Math.min(this.duration, sec));
      if (this.mode === "file" && this.audio) this.audio.currentTime = this.pos;
      else if (this.playing) { this.cancelTts(); this.speakFrom(this.pos); }
      ui.tick();
    },
    stop() {
      this.playing = false; cancelAnimationFrame(this.raf);
      if (this.audio) { this.audio.pause(); this.audio.src = ""; this.audio = null; }
      this.cancelTts();
    },
    onEnded() {
      this.playing = false; this.pos = this.duration; cancelAnimationFrame(this.raf);
      ui.state(); ui.tick();
    },

    // Ovozli sintez
    pickVoice() {
      const voices = speechSynthesis.getVoices();
      for (const code of TTS_LANG[this.lang]) {
        const v = voices.find(v => v.lang.toLowerCase().startsWith(code));
        if (v) return v;
      }
      return null;
    },
    speakFrom(sec) {
      if (!("speechSynthesis" in window)) { toast(t("noTts")); this.playing = false; ui.state(); return; }
      const len = this.text.length;
      let start = Math.floor((sec / this.duration) * len);
      if (start > 0) { const sp = this.text.lastIndexOf(" ", start); start = sp < 0 ? 0 : sp + 1; }
      const u = new SpeechSynthesisUtterance(this.text.slice(start));
      u.lang = TTS_CODE[this.lang];
      const v = this.pickVoice(); if (v) u.voice = v;
      u.rate = 0.95;
      u.onboundary = e => {
        if (this.utter !== u) return;
        this.anchorPos = ((start + e.charIndex) / len) * this.duration;
        this.anchorT = performance.now();
      };
      u.onend = () => { if (this.utter === u) { this.utter = null; this.onEnded(); } };
      this.utter = u;
      this.anchorPos = (start / len) * this.duration; this.anchorT = performance.now();
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    },
    cancelTts() {
      if (this.utter) { this.utter = null; try { speechSynthesis.cancel(); } catch {} }
    },

    loop() {
      cancelAnimationFrame(this.raf);
      const step = () => {
        if (!this.playing) return;
        if (this.mode === "file" && this.audio) this.pos = this.audio.currentTime;
        else this.pos = Math.min(this.duration, this.anchorPos + (performance.now() - this.anchorT) / 1000);
        ui.tick();
        this.raf = requestAnimationFrame(step);
      };
      this.raf = requestAnimationFrame(step);
    },

    setMediaSession() {
      if (!("mediaSession" in navigator) || !this.place) return;
      navigator.mediaSession.metadata = new MediaMetadata({
        title: this.place.name[this.lang], artist: "Rihla", album: cityName(this.place.city),
        artwork: [this.place.img
          ? { src: this.place.img, sizes: "1200x800", type: "image/jpeg" }
          : { src: "icons/icon.svg", sizes: "any", type: "image/svg+xml" }],
      });
      const ms = navigator.mediaSession;
      ms.setActionHandler("play", () => this.play());
      ms.setActionHandler("pause", () => this.pause());
      ms.setActionHandler("seekbackward", () => this.seek(this.pos - 15));
      ms.setActionHandler("seekforward", () => this.seek(this.pos + 15));
    },
  };
  if ("speechSynthesis" in window) speechSynthesis.onvoiceschanged = () => {};

  // ── Pleyer UI ────────────────────────────────────
  const BARS = 54;
  function waveHeights(seedStr) {
    let s = [...seedStr].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
    const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
    const raw = Array.from({ length: BARS }, rnd);
    return raw.map((_, i) => {
      const n = (raw[i - 1] ?? raw[i]) * .25 + raw[i] * .5 + (raw[i + 1] ?? raw[i]) * .25;
      const env = Math.sin(Math.PI * (i + .5) / BARS) * .35 + .65;
      return Math.round((18 + n * 82) * env);
    });
  }

  const ui = {
    open: false,
    build() {
      const p = Player.place;
      $("#pHero").querySelector(".artsvg, .photo")?.remove();
      $("#pHero").insertAdjacentHTML("afterbegin", cover(p, true));
      $("#pCity").textContent = `${cityName(p.city)} · ${p.year}`;
      $("#pTitle").textContent = p.name[Player.lang];
      $("#pText").textContent = p.text[Player.lang];
      $("#pNear").innerHTML = `
        <button class="near-chip" data-near-q="restaurants" data-title="${esc(t("nearFood"))}"><span>🍽</span>${t("nearFood")}</button>
        <button class="near-chip" data-near-q="hotels" data-title="${esc(t("nearHotel"))}"><span>🛏</span>${t("nearHotel")}</button>`;
      const cr = PHOTO_CREDITS[p.id];
      $("#pCredit").innerHTML = cr ? `📷 <a href="${cr.url}" target="_blank" rel="noopener">${esc(cr.by)}</a> · ${esc(cr.lic)} · Wikimedia Commons` : "";
      document.querySelectorAll("#pLang button").forEach(b => b.classList.toggle("is-active", b.dataset.lang === Player.lang));
      $("#wave").innerHTML = waveHeights(p.id + Player.lang).map(h => `<i style="height:${h}%"></i>`).join("");
      $("#srcNote").textContent = Player.mode === "tts" ? t("tts") : "";
      syncFavBtn();

      const n = nextPlace(p);
      const km = distKm(p, n);
      const dist = km < 1 ? `${Math.round(km * 100) * 10} m` : `${km.toFixed(1)} km`;
      const walkMin = Math.max(1, Math.round(km / 4.8 * 60));
      $("#pNext").innerHTML = `
        <button class="next-row" data-next="${n.id}">
          <div class="thumb">${cover(n)}</div>
          <div class="t"><small>${t("next")}</small><b>${esc(n.name[Player.lang])}</b><span>${dist} · ${walkMin} ${t("min")} ${t("walk")}</span></div>
          <span class="go">${IC.play}</span>
        </button>
        <button class="dir-btn solid" data-route-to="${n.id}">${IC.pin.replace("<svg", '<svg fill="none" stroke="currentColor" stroke-width="2"')}${t("directions")}</button>`;

      Maps.mount("player", $("#pMap"), [{ id: p.id, lat: p.lat, lng: p.lng }], { zoom: 16, sig: p.id });
      $("#miniArt").innerHTML = cover(p, true);
      $("#miniTitle").textContent = p.name[Player.lang];
      this.state(); this.tick();
    },
    state() {
      const icon = Player.playing ? IC.pause : IC.play;
      $("#pPlay").innerHTML = icon;
      $("#miniPlay").innerHTML = icon;
      $("#wave").classList.toggle("playing", Player.playing);
      $("#srcNote").textContent = Player.mode === "tts" ? t("tts") : "";
      document.querySelectorAll(".card").forEach(c => c.classList.toggle("is-playing", c.dataset.open === Player.place?.id));
      $("#mini").hidden = !Player.place || this.open;
      if ("mediaSession" in navigator) navigator.mediaSession.playbackState = Player.playing ? "playing" : "paused";
    },
    tick() {
      const d = Player.duration || 1, r = Math.min(1, Player.pos / d);
      $("#tCur").textContent = fmt(Player.pos);
      $("#tDur").textContent = fmt(Player.duration);
      $("#miniProg").style.width = (r * 100) + "%";
      const bars = $("#wave").children, lit = Math.round(r * bars.length);
      for (let i = 0; i < bars.length; i++) {
        bars[i].classList.toggle("on", i < lit);
        bars[i].classList.toggle("edge", i === lit - 1);
      }
    },
  };
  function syncFavBtn() {
    $("#pFav").classList.toggle("on", !!Player.place && state.favs.has(Player.place.id));
  }

  function openPlayer(id, autoplay = false) {
    const p = byId[id];
    if (Player.place !== p || Player.lang !== state.lang) Player.load(p, state.lang);
    ui.build();
    if (!ui.open) {
      ui.open = true;
      $("#player").classList.add("open");
      $("#player").setAttribute("aria-hidden", "false");
      $("#player .player-scroll").scrollTop = 0;
      history.pushState({ player: true }, "");
    }
    ui.state();
    if (autoplay && !Player.playing) Player.play();
  }
  function closePlayer(fromPop = false) {
    if (!ui.open) return;
    ui.open = false;
    $("#player").classList.remove("open");
    $("#player").setAttribute("aria-hidden", "true");
    ui.state();
    if (!fromPop && history.state?.player) history.back();
  }
  window.addEventListener("popstate", e => {
    if (MapView.open) return MapView.close(true);
    if (MapView.skipPop) { MapView.skipPop = false; return; }
    if (ui.open) return closePlayer(true);
    const r = e.state?.region || null;
    if (r !== state.region) { state.region = r; state.tab = "discover"; render(); window.scrollTo({ top: 0 }); }
  });

  // ── Hodisalar ────────────────────────────────────
  $("#view").addEventListener("click", e => {
    if (accountClick(e)) return;
    const mq = e.target.closest("[data-map-q]");
    if (mq) return MapView.show({ q: mq.dataset.mapQ, center: cityCenter(state.svcCity), title: mq.dataset.mapTitle });
    const fav = e.target.closest("[data-fav]");
    if (fav) { e.stopPropagation(); return toggleFav(fav.dataset.fav); }
    const play = e.target.closest("[data-play]");
    if (play) { e.stopPropagation(); return openPlayer(play.dataset.play, true); }
    const sc = e.target.closest("[data-svc-city]");
    if (sc) { state.svcCity = sc.dataset.svcCity; return render(); }
    const near = e.target.closest("[data-near]");
    if (near) return nearMe(near.dataset.near);
    const th = e.target.closest("[data-theme-opt]");
    if (th) { state.theme = th.dataset.themeOpt; store.set("theme", state.theme); return render(); }
    const lo = e.target.closest("[data-lang-opt]");
    if (lo) { setLang(lo.dataset.langOpt); if (Player.place) { Player.load(Player.place, state.lang); ui.build(); } return; }
    if (e.target.closest("#slideToggle")) { state.slideshow = !state.slideshow; store.set("slideshow", state.slideshow); return render(); }
    const reg = e.target.closest("[data-region]");
    if (reg) return openRegion(reg.dataset.region);
    const sw = e.target.closest("[data-switch]");
    if (sw) return sw.dataset.switch !== state.region && openRegion(sw.dataset.switch, true);
    if (e.target.closest("#installBtn")) return doInstall();
    const open = e.target.closest("[data-open]");
    if (open) openPlayer(open.dataset.open);
  });
  $("#view").addEventListener("submit", e => { if (e.target.id === "ownForm") { e.preventDefault(); Owner.add(); } });
  $("#view").addEventListener("keydown", e => {
    if (e.key === "Enter" && e.target.matches("[data-open]")) openPlayer(e.target.dataset.open);
  });

  document.querySelectorAll(".tab").forEach(b => b.addEventListener("click", () => {
    if (state.region) { state.region = null; history.replaceState({}, ""); }
    state.tab = b.dataset.tab; render(); window.scrollTo({ top: 0 });
  }));

  $("#pPlay").addEventListener("click", () => Player.toggle());
  $("#back15").addEventListener("click", () => Player.seek(Player.pos - 15));
  $("#fwd15").addEventListener("click", () => Player.seek(Player.pos + 15));
  $("#pClose").addEventListener("click", () => closePlayer());
  $("#pFav").addEventListener("click", () => {
    const b = $("#pFav"); toggleFav(Player.place.id);
    b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
  });
  $("#pLang").addEventListener("click", e => {
    const b = e.target.closest("[data-lang]"); if (!b || b.dataset.lang === Player.lang) return;
    const wasPlaying = Player.playing;
    setLang(b.dataset.lang);
    Player.load(Player.place, state.lang); ui.build();
    if (wasPlaying) Player.play();
  });
  $("#pDir").addEventListener("click", () => { const p = Player.place; MapView.show({ dest: { lat: p.lat, lng: p.lng, name: p.name[state.lang] }, title: p.name[state.lang] }); });
  $("#pNear").addEventListener("click", e => {
    const b = e.target.closest("[data-near-q]"), p = Player.place;
    if (b) MapView.show({ q: b.dataset.nearQ, center: { lat: p.lat, lng: p.lng }, title: b.dataset.title });
  });
  $("#pNext").addEventListener("click", e => {
    const r = e.target.closest("[data-route-to]");
    if (r) { const n = byId[r.dataset.routeTo]; return MapView.show({ dest: { lat: n.lat, lng: n.lng, name: n.name[state.lang] }, title: n.name[state.lang] }); }
    const n = e.target.closest("[data-next]");
    if (n) { Player.load(byId[n.dataset.next], state.lang); openPlayer(n.dataset.next, true); $("#player .player-scroll").scrollTo({ top: 0, behavior: "smooth" }); }
  });

  // To'lqin chizig'i orqali o'tkazish
  const wave = $("#wave");
  const seekAt = x => { const r = wave.getBoundingClientRect(); Player.seek(((x - r.left) / r.width) * Player.duration); };
  let dragging = false;
  wave.addEventListener("pointerdown", e => { dragging = true; wave.setPointerCapture(e.pointerId); seekAt(e.clientX); });
  wave.addEventListener("pointermove", e => { if (dragging && Player.mode === "file") seekAt(e.clientX); });
  wave.addEventListener("pointerup", e => { if (dragging) { dragging = false; seekAt(e.clientX); } });

  $("#mini").addEventListener("click", e => {
    if (e.target.closest("#miniPlay")) { e.stopPropagation(); return Player.toggle(); }
    openPlayer(Player.place.id);
  });

  // Til
  function setLang(l) { state.lang = l; store.set("lang", l); render(); }
  $("#langBtn").addEventListener("click", () => {
    document.querySelectorAll(".sheet-opt").forEach(b => b.classList.toggle("is-active", b.dataset.lang === state.lang));
    $("#langSheet").hidden = false;
  });
  $("#langSheet").addEventListener("click", e => {
    const b = e.target.closest("[data-lang]");
    if (b) {
      setLang(b.dataset.lang);
      if (Player.place) { const was = Player.playing; Player.load(Player.place, state.lang); ui.build(); if (was) Player.play(); }
    }
    if (b || e.target === $("#langSheet")) $("#langSheet").hidden = true;
  });

  // ── Oflayn va o'rnatish ──────────────────────────
  const syncOnline = () => { $("#offlinePill").hidden = navigator.onLine; };
  window.addEventListener("online", syncOnline);
  window.addEventListener("offline", syncOnline);

  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault(); deferredInstall = e;
    if (state.tab === "discover") renderDiscover();
  });
  async function doInstall() {
    if (!deferredInstall) return;
    deferredInstall.prompt();
    await deferredInstall.userChoice.catch(() => {});
    deferredInstall = null; renderDiscover();
  }

  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", () => {
      const firstInstall = !navigator.serviceWorker.controller;
      navigator.serviceWorker.register("sw.js").then(reg => {
        reg.addEventListener("updatefound", () => {
          const w = reg.installing;
          w?.addEventListener("statechange", () => { if (w.state === "activated" && firstInstall) toast(t("offlineReady")); });
        });
      }).catch(() => {});
    });
  }

  window.addEventListener("scroll", () => $("#app").classList.toggle("scrolled", window.scrollY > 40), { passive: true });


  // ── 2GIS xarita (MapGL) ───────────────────────────
  // Kalit: backend /api/config (.env → DGIS_API_KEY) → config.js → #dgis=KALIT (demo uchun)
  const Maps = {
    key: "", sdk: null, inst: {}, sig: {}, seq: { player: 0, region: 0 },
    async getKey() {
      if (this.key) return this.key;
      let k = "";
      try { const r = await fetch("/api/config", { cache: "no-store" }); if (r.ok) k = ((await r.json()).dgisKey || "").trim(); } catch {}
      k = k || (window.RIHLA_CONFIG?.dgisKey || "").trim() || String(store.get("dgis", "") || "").trim();
      return (this.key = k);
    },
    load() {
      if (window.mapgl) return Promise.resolve(window.mapgl);
      return this.sdk ||= new Promise((res, rej) => {
        const el = document.createElement("script");
        el.src = "https://mapgl.2gis.com/api/js/v1"; el.async = true;
        el.onload = () => window.mapgl ? res(window.mapgl) : (this.sdk = null, rej(new Error("mapgl")));
        el.onerror = () => { this.sdk = null; rej(new Error("load")); };
        document.head.appendChild(el);
      });
    },
    destroy(slot) {
      this.seq[slot]++; delete this.sig[slot];
      const m = this.inst[slot]; if (!m) return;
      try { m.markers.forEach(x => x.destroy()); m.map.destroy(); } catch {}
      delete this.inst[slot];
    },
    async mount(slot, el, pts, { zoom = 15, sig = null } = {}) {
      if (!el || !pts.length) return;
      if (sig && this.sig[slot] === sig && this.inst[slot]) return;   // shu joy allaqachon ko'rsatilgan
      this.destroy(slot);
      const my = this.seq[slot];
      const msg = k => { el.classList.add("is-msg"); el.innerHTML = `<span>${t(k)}</span>`; };
      el.classList.remove("is-msg"); el.textContent = "";
      const key = await this.getKey();
      if (my !== this.seq[slot]) return;
      if (!key) return msg("mapNoKey");
      let g;
      try { g = await this.load(); } catch { if (my === this.seq[slot]) msg("mapFail"); return; }
      if (my !== this.seq[slot] || !el.isConnected) return;
      try {
        const lat = pts.reduce((a, p) => a + p.lat, 0) / pts.length, lng = pts.reduce((a, p) => a + p.lng, 0) / pts.length;
        const map = new g.Map(el, { center: [lng, lat], zoom, key });
        const markers = pts.map(p => {
          const m = new g.Marker(map, { coordinates: [p.lng, p.lat] });
          if (pts.length > 1) m.on("click", () => openPlayer(p.id));
          return m;
        });
        if (pts.length > 1) {
          const la = pts.map(p => p.lat), ln = pts.map(p => p.lng);
          try { map.fitBounds({ southWest: [Math.min(...ln), Math.min(...la)], northEast: [Math.max(...ln), Math.max(...la)] }, { padding: { top: 40, bottom: 40, left: 40, right: 40 } }); } catch {}
        }
        this.inst[slot] = { map, markers }; if (sig) this.sig[slot] = sig;
      } catch (e) { console.warn("2GIS:", e); msg("mapFail"); }
    },
  };


  // ── Ilova ichidagi xarita va marshrut (2GIS MapGL + Routing + Catalog API) ──
  const RU_TERMS = [[/boutique/i, "бутик отель"], [/guest house/i, "гостевой дом"], [/hostel/i, "хостел"], [/hotel/i, "гостиница"],
    [/plov/i, "плов"], [/chaikhana|tea house/i, "чайхана"], [/cafe|coffee/i, "кафе"], [/fast food/i, "фастфуд"], [/samsa/i, "самса"],
    [/non|bakery/i, "пекарня"], [/barak/i, "бараки"], [/shivit/i, "шивит оши"], [/norin/i, "нарын"], [/restaurant|cuisine/i, "ресторан"]];
  const searchTerm = q => (RU_TERMS.find(([re]) => re.test(q)) || [null, q])[1];
  const fmtDist = m => m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(1)} km`;
  const fmtTime = sec => { const m = Math.max(1, Math.round(sec / 60)); return m < 60 ? `${m} ${t("min")}` : `${Math.floor(m / 60)} h ${m % 60} ${t("min")}`; };
  const ROUTE_COLOR = "#0E7C86";

  const MapView = {
    open: false, map: null, g: null, mode: "walk", dest: null, me: null, key: "", seq: 0,
    marks: [], line: null, dirs: null,
    clear() {
      this.marks.forEach(m => { try { m.destroy(); } catch {} }); this.marks = [];
      try { this.line?.destroy(); } catch {} this.line = null;
      try { this.dirs?.clear(); } catch {}
    },
    destroyMap() { this.clear(); try { this.map?.destroy(); } catch {} this.map = null; this.dirs = null; },
    msg(k) { $("#mvInfo").textContent = t(k); },
    async show(ctx) {
      const my = ++this.seq;
      this.q = ctx.q || null; this.nearMe = !!ctx.nearMe; this.center = ctx.center || ctx.dest || null;
      this.dest = ctx.dest || null; this.me = null; this.mode = "walk";
      $("#mvTitle").textContent = ctx.title || "";
      $("#mvInfo").textContent = t("mvLoading"); $("#mvList").innerHTML = "";
      $("#mvMode").hidden = !this.dest; this.syncMode();
      const view = $("#mapView");
      if (!this.open) { this.open = true; history.pushState({ map: true }, ""); }
      view.classList.add("open"); view.setAttribute("aria-hidden", "false");
      this.destroyMap(); $("#mvMap").classList.remove("is-msg"); $("#mvMap").textContent = "";
      const fail = k => { $("#mvMap").classList.add("is-msg"); $("#mvMap").innerHTML = `<span>${t(k)}</span>`; $("#mvInfo").textContent = ""; };
      this.key = await Maps.getKey();
      if (my !== this.seq) return;
      if (!this.key) return fail("mapNoKey");
      try { this.g = await Maps.load(); } catch { return my === this.seq && fail("mapFail"); }
      if (my !== this.seq) return;
      const c0 = this.dest || this.center;
      try { this.map = new this.g.Map($("#mvMap"), { center: [c0.lng, c0.lat], zoom: this.dest ? 16 : 14, key: this.key }); }
      catch (e) { console.warn("2GIS:", e); return fail("mapFail"); }
      if (this.dest) { await this.locate(my); if (my !== this.seq) return; this.drawDest(); this.route(my); }
      if (this.q) {
        if (this.nearMe) await this.locate(my);
        if (my !== this.seq) return;
        this.search(my);
      }
    },
    close(fromPop = false) {
      if (!this.open) return;
      this.open = false; this.seq++;
      $("#mapView").classList.remove("open"); $("#mapView").setAttribute("aria-hidden", "true");
      this.destroyMap();
      if (!fromPop && history.state?.map) { this.skipPop = true; history.back(); }
    },
    syncMode() { document.querySelectorAll("#mvMode button").forEach(b => b.classList.toggle("is-active", b.dataset.mode === this.mode)); },
    locate(my) {
      return new Promise(res => {
        if (!navigator.geolocation) return res(null);
        navigator.geolocation.getCurrentPosition(pos => {
          if (my !== this.seq) return res(null);
          this.me = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          try {
            const g = this.g;
            this.marks.push(g.CircleMarker
              ? new g.CircleMarker(this.map, { coordinates: [this.me.lng, this.me.lat], radius: 9, color: ROUTE_COLOR, strokeColor: "#ffffff", strokeWidth: 3 })
              : new g.Marker(this.map, { coordinates: [this.me.lng, this.me.lat] }));
          } catch {}
          res(this.me);
        }, () => res(null), { timeout: 8000, maximumAge: 60000, enableHighAccuracy: true });
      });
    },
    drawDest() {
      const d = this.dest; if (!d || !this.map) return;
      try {
        this.destMark?.destroy();
        this.destMark = new this.g.Marker(this.map, { coordinates: [d.lng, d.lat] }); this.marks.push(this.destMark);
      } catch {}
    },
    fit(points) {
      try {
        const la = points.map(p => p.lat), ln = points.map(p => p.lng);
        this.map.fitBounds({ southWest: [Math.min(...ln), Math.min(...la)], northEast: [Math.max(...ln), Math.max(...la)] },
          { padding: { top: 70, bottom: 300, left: 50, right: 50 } });
      } catch {}
    },
    async route(my = this.seq) {
      const { me, dest, g, map } = this; if (!dest) return;
      try { this.line?.destroy(); } catch {} this.line = null; try { this.dirs?.clear(); } catch {}
      if (!me) { this.msg("mvNoLoc"); return; }
      this.msg("mvLoading");
      const car = this.mode === "car", label = t(car ? "mvByCar" : "mvOnFoot");
      let coords = null, dist = 0, dur = 0;
      // 1) Routing API
      for (const type of car ? ["stop"] : ["walking", "stop"]) {
        try {
          const r = await fetch(`https://routing.api.2gis.com/routing/7.0.0/global?key=${encodeURIComponent(this.key)}`, {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ points: [{ type, lon: me.lng, lat: me.lat }, { type, lon: dest.lng, lat: dest.lat }], transport: car ? "driving" : "pedestrian", output: "detailed", locale: state.lang === "uz" ? "ru" : state.lang }),
          });
          const j = await r.json(); const res = j?.result?.[0]; if (!res) continue;
          const pts = []; JSON.stringify(res).replace(/LINESTRING\(([^)]*)\)/g, (_, body) => { body.split(",").forEach(pr => { const [x, y] = pr.trim().split(/\s+/).map(Number); if (isFinite(x) && isFinite(y)) pts.push([x, y]); }); return ""; });
          if (pts.length > 1) { coords = pts; dist = res.total_distance || 0; dur = res.total_duration || 0; break; }
        } catch {}
      }
      if (my !== this.seq || !this.map) return;
      if (coords) {
        try { this.line = new g.Polyline(map, { coordinates: coords, color: ROUTE_COLOR, width: 7 }); } catch {}
      } else {
        // 2) MapGL Directions plagini
        try {
          if (!g.Directions) await new Promise((res, rej) => { const s = document.createElement("script"); s.src = "https://unpkg.com/@2gis/mapgl-directions@^2/dist/directions.js"; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
          this.dirs ||= new g.Directions(map, { directionsApiKey: this.key });
          const pts = [[me.lng, me.lat], [dest.lng, dest.lat]];
          await (car ? this.dirs.carRoute({ points: pts }) : this.dirs.pedestrianRoute({ points: pts }));
          coords = true;
        } catch (e) { console.warn("2GIS route:", e); }
      }
      if (my !== this.seq) return;
      if (!coords) {   // 3) Yo'l topilmadi — to'g'ri chiziq va masofa
        try { this.line = new g.Polyline(map, { coordinates: [[me.lng, me.lat], [dest.lng, dest.lat]], color: ROUTE_COLOR, width: 4 }); } catch {}
        dist = distKm(me, dest) * 1000; dur = 0;
        $("#mvInfo").innerHTML = `<b>${fmtDist(dist)}</b> · ${t("mvNoRoute")}`;
      } else if (dist) $("#mvInfo").innerHTML = `<b>${fmtDist(dist)}</b> · ${fmtTime(dur)} ${label}`;
      else $("#mvInfo").innerHTML = `<b>${fmtDist(distKm(me, dest) * 1000)}</b> · ${label}`;
      this.fit([me, dest]);
    },
    async search(my) {
      const origin = this.me || this.center;
      $("#mvInfo").textContent = t("mvLoading");
      let items = [];
      try {
        const u = `https://catalog.api.2gis.com/3.0/items?q=${encodeURIComponent(searchTerm(this.q))}&point=${origin.lng},${origin.lat}&sort_point=${origin.lng},${origin.lat}&sort=distance&radius=3000&page_size=12&fields=items.point&key=${encodeURIComponent(this.key)}`;
        const j = await (await fetch(u)).json();
        items = (j?.result?.items || []).filter(i => i.point).map(i => ({ id: i.id, name: i.name, addr: i.address_name || "", lat: i.point.lat, lng: i.point.lon }));
      } catch {}
      if (my !== this.seq || !this.map) return;
      this.items = items;
      if (!items.length) { this.msg("mvNone"); return; }
      $("#mvInfo").textContent = `${t("mvPlaces")}: ${items.length}`;
      items.forEach((it, i) => {
        try {
          const m = new this.g.Marker(this.map, { coordinates: [it.lng, it.lat], label: { text: it.name, fontSize: 12 } });
          m.on("click", () => this.pick(i)); this.marks.push(m);
        } catch {}
      });
      $("#mvList").innerHTML = items.map((it, i) => `<button class="mv-item" data-pick="${i}">
        <span class="mv-ic">${pinIc}</span><span class="mv-t"><b>${esc(it.name)}</b><small>${esc(it.addr)}</small></span>
        <em>${fmtDist(distKm(origin, it) * 1000)}</em></button>`).join("");
      this.fit([origin, ...items.slice(0, 6)]);
    },
    async pick(i) {
      const it = this.items[i]; if (!it) return;
      this.dest = { lat: it.lat, lng: it.lng, name: it.name }; this.mode = "walk"; this.syncMode(); $("#mvMode").hidden = false;
      $("#mvTitle").textContent = it.name;
      try { this.line?.destroy(); } catch {} this.line = null;
      this.drawDest();
      if (!this.me) { const my = this.seq; await this.locate(my); if (my !== this.seq) return; }
      this.route();
    },
  };
  $("#mvClose").addEventListener("click", () => MapView.close());
  $("#mvMode").addEventListener("click", e => { const b = e.target.closest("[data-mode]"); if (b) { MapView.mode = b.dataset.mode; MapView.syncMode(); MapView.route(); } });
  $("#mvList").addEventListener("click", e => { const b = e.target.closest("[data-pick]"); if (b) MapView.pick(+b.dataset.pick); });

  // ── Kirish / ro'yxatdan o'tish (Foydalanuvchi va Egasi) ──
  // Backend (FastAPI) ishlasa — server orqali; ishlamasa — qurilma ichidagi (localStorage) demo rejim.
  const Auth = { me: store.get("me", null), tok: store.get("tok", null), mode: "login", role: "user", busy: false };
  const roleLabel = r => t(r === "owner" ? "roleOwner" : "roleUser");

  async function api(method, url, body) {
    const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 8000);
    try {
      const r = await fetch("/api" + url, {
        method, signal: ctl.signal,
        headers: { "Content-Type": "application/json", ...(Auth.tok ? { Authorization: "Bearer " + Auth.tok } : {}) },
        body: body ? JSON.stringify(body) : undefined,
      });
      const j = await r.json().catch(() => null);
      if (!r.ok) { const e = new Error(typeof j?.detail === "string" ? j.detail : "http"); e.status = r.status; throw e; }
      if (j === null) throw new Error("bad");
      return j;
    } finally { clearTimeout(to); }
  }
  let apiUp = null, apiAt = 0;
  async function hasApi() {
    if (apiUp !== null && Date.now() - apiAt < 20000) return apiUp;
    try { apiUp = (await api("GET", "/health")).ok === true; } catch { apiUp = false; }
    apiAt = Date.now(); return apiUp;
  }
  async function sha(s) {
    try {
      const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("rihla:" + s));
      return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
    } catch { let h = 5381; for (const c of "rihla:" + s) h = ((h << 5) + h + c.charCodeAt(0)) >>> 0; return "w" + h; }
  }

  const MARK = '<svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2l3.5 6.2L26 6l-2.2 6.5L30 16l-6.2 3.5L26 26l-6.5-2.2L16 30l-3.5-6.2L6 26l2.2-6.5L2 16l6.2-3.5L6 6l6.5 2.2z"/><circle cx="16" cy="16" r="4.2"/></svg>';
  function renderAuth() {
    const reg = Auth.mode === "reg", ow = Auth.role === "owner";
    const keep = id => document.getElementById(id)?.value ?? "";
    const v = { n: keep("aName"), e: keep("aEmail"), p: keep("aPass") };
    $("#auth").innerHTML = `
      <div class="auth-hero">
        <img class="photo" src="images/registan.jpg" alt="">
        <div class="auth-top">
          <div class="brand">${MARK}<span class="brand-name">Rihla</span></div>
          <div class="auth-langs">${["uz", "en", "ru"].map(l => `<button class="${state.lang === l ? "is-active" : ""}" data-auth-lang="${l}">${l.toUpperCase()}</button>`).join("")}</div>
        </div>
      </div>
      <form class="auth-card" id="authForm" novalidate>
        <h1>${reg ? t("authReg") : t("authLogin")}</h1>
        <div class="seg seg-set auth-seg" role="tablist">
          <button type="button" class="${ow ? "" : "is-active"}" data-auth-role="user">${t("roleUser")}</button>
          <button type="button" class="${ow ? "is-active" : ""}" data-auth-role="owner">${t("roleOwner")}</button>
        </div>
        <p class="auth-hint">${t(ow ? "roleOwnerHint" : "roleUserHint")}</p>
        ${reg ? `<input class="auth-in" id="aName" autocomplete="name" placeholder="${t("fName")}" value="${esc(v.n)}" maxlength="60">` : ""}
        <input class="auth-in" id="aEmail" type="email" inputmode="email" autocomplete="email" autocapitalize="off" placeholder="${t("fEmail")}" value="${esc(v.e)}">
        <input class="auth-in" id="aPass" type="password" autocomplete="${reg ? "new-password" : "current-password"}" placeholder="${t(reg ? "fPass" : "fPassLogin")}" value="${esc(v.p)}" maxlength="100">
        <div class="auth-err" id="authErr" role="alert"></div>
        <button class="auth-btn" type="submit" id="authSubmit">${t(reg ? "doReg" : "doLogin")}</button>
        <div class="auth-sw">${t(reg ? "haveAcc" : "noAcc")} <button type="button" data-auth-mode="${reg ? "login" : "reg"}">${t(reg ? "doLogin" : "doReg")}</button></div>
      </form>`;
  }
  function showAuth() {
    $("#auth").hidden = false; document.body.classList.add("auth-open");
    Player.stop(); ui.state(); if (ui.open) closePlayer(true);
    renderAuth();
  }
  function hideAuth() { $("#auth").hidden = true; document.body.classList.remove("auth-open"); }
  function finishLogin(user, welcome = true) {
    Auth.me = { name: user.name, email: user.email, role: user.role };
    store.set("me", Auth.me);
    hideAuth(); render(); window.scrollTo({ top: 0 });
    if (welcome) toast(`${t("welcome")}, ${user.name}!`);
  }
  function logout() {
    Auth.me = null; Auth.tok = null; store.set("me", null); store.set("tok", null);
    Auth.mode = "login"; Auth.role = "user";
    showAuth(); toast(t("loggedOut"));
  }
  async function submitAuth() {
    if (Auth.busy) return;
    const reg = Auth.mode === "reg";
    const name = reg ? $("#aName").value.trim() : "", email = $("#aEmail").value.trim().toLowerCase(), pw = $("#aPass").value;
    const err = m => { $("#authErr").textContent = m; };
    if (reg && !name) return err(t("errName"));
    if (!/^\S+@\S+\.\S+$/.test(email)) return err(t("errEmail"));
    if (pw.length < 6) return err(t("errPass"));
    err(""); Auth.busy = true; $("#authSubmit").disabled = true;
    try {
      if (await hasApi()) {
        const j = await api("POST", reg ? "/register" : "/login", { name, email, password: pw, role: Auth.role });
        Auth.tok = j.token; store.set("tok", j.token); finishLogin(j.user);
      } else {
        const users = store.get("users", []), f = users.find(u => u.email === email), h = await sha(pw);
        if (reg) {
          if (f) return err(t("errTaken"));
          const u = { name, email, h, role: Auth.role }; users.push(u); store.set("users", users); finishLogin(u);
        } else {
          if (!f || f.h !== h) return err(t("errBad"));
          if (f.role !== Auth.role) return err(t(f.role === "owner" ? "errIsOwner" : "errIsUser"));
          finishLogin(f);
        }
      }
    } catch (e) {
      err(e.status === 409 ? t("errTaken")
        : e.status === 401 ? t("errBad")
        : e.status === 403 ? t(Auth.role === "owner" ? "errIsUser" : "errIsOwner")
        : e.status === 422 ? t("errEmail")
        : t("errNet"));
    } finally { Auth.busy = false; $("#authSubmit")?.removeAttribute("disabled"); }
  }
  $("#auth").addEventListener("submit", e => { e.preventDefault(); submitAuth(); });
  $("#auth").addEventListener("click", e => {
    const r = e.target.closest("[data-auth-role]"); if (r) { Auth.role = r.dataset.authRole; return renderAuth(); }
    const m = e.target.closest("[data-auth-mode]"); if (m) { Auth.mode = m.dataset.authMode; return renderAuth(); }
    const l = e.target.closest("[data-auth-lang]"); if (l) { setLang(l.dataset.authLang); return renderAuth(); }
  });

  // Sozlamalardagi hisob kartasi (+ Egasi uchun "Mening joylarim")
  function accountCards() {
    const m = Auth.me; if (!m) return "";
    let h = `<div class="set-card acc-card">
      <div class="acc-row">
        <span class="acc-ava">${esc((m.name || "?").trim().charAt(0).toUpperCase())}</span>
        <div class="set-h"><b>${esc(m.name)}</b><small>${esc(m.email)}</small></div>
        <span class="acc-badge ${m.role === "owner" ? "is-owner" : ""}">${roleLabel(m.role)}</span>
      </div>
      <button class="acc-out" data-logout>${t("logout")}</button>
    </div>`;
    if (m.role === "owner") h += `<div class="set-card">
      <div class="set-h"><b>${t("myPlaces")}</b><small>${t("myPlacesHint")}</small></div>
      <form class="own-form" id="ownForm" novalidate>
        <input class="auth-in" id="oName" placeholder="${t("placeName")}" maxlength="80">
        <input class="auth-in" id="oCity" placeholder="${t("placeCity")}" maxlength="40">
        <textarea class="auth-in" id="oDesc" rows="3" placeholder="${t("placeDesc")}" maxlength="1500"></textarea>
        <div class="auth-err" id="ownErr" role="alert"></div>
        <button class="auth-btn" type="submit">${t("add")}</button>
      </form>
      <div class="own-list" id="ownList"></div>
    </div>`;
    return h;
  }

  // ── Obuna narxi (DEMO — haqiqiy to'lov olinmaydi) ──
  const SUB = { usd: 15, uzs: 190000 };
  const money = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  function subCard() {
    const on = !!store.get("sub", null);
    return `<div class="set-card pay-card">
      <div class="pay-top"><span class="pay-badge">${t("subDemo")}</span>
        <span class="pay-secure"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>${t("subSecure")}</span></div>
      <h3 class="pay-title">${t("subTitle")}</h3>
      <p class="pay-items">${t("subItems")}</p>
      <div class="pay-total"><span>${t("subTotal")}</span><b>$${SUB.usd}.00 <small>≈ ${money(SUB.uzs)} UZS</small></b></div>
      <button class="pay-btn ${on ? "is-done" : ""}" data-pay>${on
        ? `✓ ${t("subActive")}`
        : `<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M7 15h4"/></svg>${t("subPay")} $${SUB.usd}.00`}</button>
      <p class="pay-methods">${t("subMethods")}</p>
    </div>`;
  }
  const Owner = {
    async list() {
      if (await hasApi()) return (await api("GET", "/places")).filter(p => p.owner_email === Auth.me.email);
      return store.get("ownPlaces", []).filter(p => p.owner_email === Auth.me.email);
    },
    async refresh() {
      const box = $("#ownList"); if (!box || Auth.me?.role !== "owner") return;
      let items = []; try { items = await this.list(); } catch {}
      if (!$("#ownList")) return;
      $("#ownList").innerHTML = items.length ? items.map(p => `<div class="own-item">
          <div><b>${esc(p.name)}</b><small>${esc(p.city)}</small></div>
          <button data-own-del="${p.id}" aria-label="${t("del")}">${t("del")}</button></div>`).join("")
        : `<p class="own-empty">${t("noOwn")}</p>`;
    },
    async add() {
      const name = $("#oName").value.trim(), city = $("#oCity").value.trim(), description = $("#oDesc").value.trim();
      const err = m => { $("#ownErr").textContent = m; };
      if (!name || !city || !description) return err(t("fillAll"));
      err("");
      try {
        if (await hasApi()) await api("POST", "/places", { name, city, description });
        else { const L = store.get("ownPlaces", []); L.push({ id: "l" + Date.now(), owner_email: Auth.me.email, name, city, description }); store.set("ownPlaces", L); }
        ["#oName", "#oCity", "#oDesc"].forEach(s => { $(s).value = ""; });
        toast(t("placeAdded")); this.refresh();
      } catch (e) { err(e.status === 401 ? t("errBad") : t("errNet")); }
    },
    async del(id) {
      try {
        if (await hasApi()) await api("DELETE", "/places/" + id);
        else store.set("ownPlaces", store.get("ownPlaces", []).filter(p => String(p.id) !== String(id) || p.owner_email !== Auth.me.email));
      } catch {}
      this.refresh();
    },
  };
  function accountClick(e) {
    if (e.target.closest("[data-logout]")) { logout(); return true; }
    if (e.target.closest("[data-pay]")) { store.set("sub", { plan: "samarkand-tour", demo: true, at: Date.now() }); toast(t("subDone")); render(); return true; }
    const d = e.target.closest("[data-own-del]"); if (d) { Owner.del(d.dataset.ownDel); return true; }
    return false;
  }

  // ── Ishga tushirish ──────────────────────────────
  render();
  syncOnline();
  // Havola orqali ochish: index.html#p=registan
  const deep = location.hash.match(/^#p=([\w-]+)/);
  if (deep && byId[deep[1]]) openPlayer(deep[1]);
  // Bo'lim va mavzu havolasi: index.html#t=food&theme=night
  const qs = new URLSearchParams(location.hash.slice(1));
  if (["auto", "day", "evening", "night"].includes(qs.get("theme"))) { state.theme = qs.get("theme"); }
  if (["food", "hotels", "favorites", "settings"].includes(qs.get("t"))) state.tab = qs.get("t");
  if (qs.has("theme") || qs.has("t")) render();
  // Demo uchun 2GIS kalitini havola orqali berish: index.html#dgis=KALIT
  if (qs.get("dgis")) { store.set("dgis", qs.get("dgis")); Maps.key = ""; }
  // Kirish: tizimga kirmagan bo'lsa — kirish ekrani; kirgan bo'lsa tokenni fonda tekshiramiz
  if (!Auth.me) showAuth();
  else if (Auth.tok) hasApi().then(up => up && api("GET", "/me")).catch(e => { if (e.status === 401) logout(); });
  // Viloyat havolasi: index.html#r=samarkand
  const deepR = location.hash.match(/^#r=([\w-]+)/);
  if (deepR && CITIES[deepR[1]]) openRegion(deepR[1], true);
})();
