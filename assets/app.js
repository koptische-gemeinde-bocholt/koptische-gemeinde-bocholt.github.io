/* Coptic Orthodox Church Bocholt – small static site, no build step, no trackers. */
(function () {
  "use strict";

  // ---------- Translations ----------
  var T = {
    de: {
      "nav.home": "Start", "nav.services": "Gottesdienste", "nav.books": "Gebetbücher", "nav.calendar": "Kalender", "nav.links": "Links",
      welcome: "Herzlich willkommen", welcomeText: "Koptisch-Orthodoxe Gemeinde Bocholt",
      nextService: "Nächster Gottesdienst", allServices: "Alle Gottesdienste", place: "Ort", route: "Route planen",
      openOsm: "In OpenStreetMap öffnen", today: "Heute", copticDate: "Koptisches Datum", prayNow: "Jetzt beten",
      weekly: "Jede Woche", upcoming: "Die nächsten Termine", addCal: "In Kalender", addAll: "Alle wöchentlichen Termine in meinen Kalender",
      provisional: "vorläufig – noch nicht bestätigt", noServices: "Die Zeiten werden bald hier veröffentlicht.",
      books: "Gebetbücher", booksIntro: "Gebete für jeden Tag. Weitere Bücher kommen später dazu.",
      hours: "Die Stunden", hourNow: "jetzt", psalms: "Psalmen", gospel: "Evangelium", watch: "Nachtwache",
      readAll: "Alle Psalmen lesen", structure: "Ablauf jeder Stunde",
      structureText: "Vaterunser · Dankgebet · Psalm 50 (51) · Psalmen der Stunde · Evangelium · Litaneien · Trisagion · Glaubensbekenntnis · Absolution · Schlussgebet",
      textSrc: "Bibeltext: Elberfelder Bibel 1905 (gemeinfrei). Psalmen in der Agpeya nach der Zählung der Septuaginta, in Klammern die heutige Zählung.",
      fullText: "Den vollständigen Text aller Gebete finden Sie in Ihrer Agpeya oder online:",
      back: "← zurück", fontBigger: "A+", fontSmaller: "A−",
      calendar: "Koptischer Kalender", seasonNow: "Zeit im Kirchenjahr", feasts: "Feste und Fasten", date: "Datum", event: "Fest / Fasten",
      noSeason: "Gewöhnliche Zeit", wedfri: "Mittwoch und Freitag sind Fastentage (außer in der Freudenzeit nach Ostern und von Weihnachten bis Epiphanie).",
      links: "Nützliche Links", "foot.texts": "Bibeltexte: Van Dyck (Arabisch), King James, Elberfelder 1905, Statenvertaling (gemeinfrei). Es werden keine Cookies und keine Tracker verwendet.",
      "foot.unofficial": "Gemeinde-Website · Inhalte ohne Gewähr.",
      days: ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"],
      arNote: "", textLang: "Textsprache", "nav.social": "Soziale Medien", "nav.about": "Über uns", churchSearch: "Wir suchen eine Kirche", donate: "Spenden", donateText: "Wir freuen uns über jede Unterstützung unserer Gemeinde.", "nav.activities": "Aktivitäten", contact: "Kontakt", photos: "Fotos", morePhotos: "Mehr Fotos auf der Webseite der Kirche", photoCredit: "Fotos: koptische-kirche-bocholt.com", followUs: "Folgen Sie uns", locLiturgy: "Orte der Liturgie", locService: "Sonntagsschule und Familientreffen", news: "Neuigkeiten", "nav.faq": "Fragen", faqTitle: "Häufige Fragen", faqIntro: "Kurze Antworten von unserer Gemeinde.", faqMore: "Mehr dazu auf St-Takla.org", fastToday: "Heute ist ein Fastentag", noFast: "Heute ist kein Fastentag", fastWhy: "Mittwoch/Freitag", untilFeast: "Tage bis", today0: "Heute ist", verseDay: "Vers des Tages", monthView: "Monatsansicht", dlFeasts: "Alle Feste und Fasten in meinen Kalender", share: "Seite teilen", copied: "Link kopiert", fastDay: "Fastentag", feastDay: "Fest", legend: "✝️ Fest · 🕯️ Fasten · 🌿 Freudenzeit", todayCard: "Heute in der Kirche", readings: "Lesungen von heute (Katameros)", saint: "Heilige des Tages (Synaxarium)", stTakla: "Mehr auf St-Takla.org", openPdf: "Im Browser öffnen", downloadPdf: "Herunterladen", pdfHint: "Tipp: Auf den Inhaltsverzeichnis-Seiten kann man auf ein Kapitel tippen. Die Datei ist groß, am besten im WLAN öffnen."
    },
    en: {
      "nav.home": "Home", "nav.services": "Services", "nav.books": "Prayer books", "nav.calendar": "Calendar", "nav.links": "Links",
      welcome: "Welcome", welcomeText: "Coptic Orthodox Church Bocholt",
      nextService: "Next service", allServices: "All services", place: "Location", route: "Get directions",
      openOsm: "Open in OpenStreetMap", today: "Today", copticDate: "Coptic date", prayNow: "Pray now",
      weekly: "Every week", upcoming: "Upcoming dates", addCal: "Add to calendar", addAll: "Add all weekly services to my calendar",
      provisional: "provisional – not yet confirmed", noServices: "Service times will be published here soon.",
      books: "Prayer books", booksIntro: "Prayers for every day. More books will be added later.",
      hours: "The hours", hourNow: "now", psalms: "Psalms", gospel: "Gospel", watch: "Watch",
      readAll: "Read all psalms", structure: "Order of every hour",
      structureText: "Lord's Prayer · Prayer of Thanksgiving · Psalm 50 (51) · Psalms of the hour · Gospel · Litanies · Trisagion · Creed · Absolution · Concluding prayer",
      textSrc: "Bible text: King James Version (public domain). Agpeya psalms use Septuagint numbering, modern numbering in brackets.",
      fullText: "For the full text of all prayers, use your Agpeya book or these sources:",
      back: "← back", fontBigger: "A+", fontSmaller: "A−",
      calendar: "Coptic calendar", seasonNow: "Church season", feasts: "Feasts and fasts", date: "Date", event: "Feast / fast",
      noSeason: "Ordinary time", wedfri: "Wednesdays and Fridays are fasting days (except in the fifty days after Easter and from Nativity to Theophany).",
      links: "Useful links", "foot.texts": "Bible texts: Van Dyck (Arabic), King James, Elberfelder 1905, Statenvertaling (public domain). No cookies, no trackers.",
      "foot.unofficial": "Community website · information without guarantee.",
      days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      arNote: "", textLang: "Text language", "nav.social": "Social media", "nav.about": "About us", churchSearch: "We are looking for a church", donate: "Donate", donateText: "We are thankful for every support of our community.", "nav.activities": "Activities", contact: "Contact", photos: "Photos", morePhotos: "More photos on the church website", photoCredit: "Photos: koptische-kirche-bocholt.com", followUs: "Follow us", locLiturgy: "Liturgy locations", locService: "Sunday school and family meeting", news: "News", "nav.faq": "Questions", faqTitle: "Frequently asked questions", faqIntro: "Short answers from our community.", faqMore: "More on St-Takla.org", fastToday: "Today is a fasting day", noFast: "Today is not a fasting day", fastWhy: "Wednesday/Friday", untilFeast: "days until", today0: "Today is", verseDay: "Verse of the day", monthView: "Month view", dlFeasts: "Add all feasts and fasts to my calendar", share: "Share this page", copied: "Link copied", fastDay: "Fasting day", feastDay: "Feast", legend: "✝️ Feast · 🕯️ Fast · 🌿 Joyful season", todayCard: "Today in the Church", readings: "Today's readings (Katameros)", saint: "Saint of the day (Synaxarium)", stTakla: "More on St-Takla.org", openPdf: "Open in browser", downloadPdf: "Download", pdfHint: "Tip: on the index pages you can tap a chapter. The file is large, best opened on Wi-Fi."
    },
    nl: {
      "nav.home": "Start", "nav.services": "Diensten", "nav.books": "Gebedenboeken", "nav.calendar": "Kalender", "nav.links": "Links",
      welcome: "Hartelijk welkom", welcomeText: "Koptisch-Orthodoxe Gemeenschap Bocholt",
      nextService: "Volgende dienst", allServices: "Alle diensten", place: "Locatie", route: "Route plannen",
      openOsm: "Openen in OpenStreetMap", today: "Vandaag", copticDate: "Koptische datum", prayNow: "Nu bidden",
      weekly: "Elke week", upcoming: "Komende data", addCal: "In agenda", addAll: "Alle wekelijkse diensten in mijn agenda",
      provisional: "voorlopig – nog niet bevestigd", noServices: "De tijden worden hier binnenkort gepubliceerd.",
      books: "Gebedenboeken", booksIntro: "Gebeden voor elke dag. Later komen er meer boeken bij.",
      hours: "De gebedsuren", hourNow: "nu", psalms: "Psalmen", gospel: "Evangelie", watch: "Nachtwake",
      readAll: "Alle psalmen lezen", structure: "Opbouw van elk uur",
      structureText: "Onze Vader · Dankgebed · Psalm 50 (51) · Psalmen van het uur · Evangelie · Litanieën · Trisagion · Geloofsbelijdenis · Absolutie · Slotgebed",
      textSrc: "Bijbeltekst: Statenvertaling (publiek domein). Psalmen in de Agpeya volgens de nummering van de Septuagint, tussen haakjes de huidige nummering.",
      fullText: "De volledige tekst van alle gebeden vindt u in uw Agpeya of online:",
      back: "← terug", fontBigger: "A+", fontSmaller: "A−",
      calendar: "Koptische kalender", seasonNow: "Kerkelijke tijd", feasts: "Feesten en vasten", date: "Datum", event: "Feest / vasten",
      noSeason: "Gewone tijd", wedfri: "Woensdag en vrijdag zijn vastendagen (behalve in de vijftig dagen na Pasen en van Kerstmis tot Epifanie).",
      links: "Nuttige links", "foot.texts": "Bijbelteksten: Van Dyck (Arabisch), King James, Elberfelder 1905, Statenvertaling (publiek domein). Geen cookies, geen trackers.",
      "foot.unofficial": "Website van de gemeenschap · informatie zonder garantie.",
      days: ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"],
      arNote: "", textLang: "Teksttaal", "nav.social": "Sociale media", "nav.about": "Over ons", churchSearch: "Wij zoeken een kerk", donate: "Doneren", donateText: "Wij zijn dankbaar voor elke steun aan onze gemeenschap.", "nav.activities": "Activiteiten", contact: "Contact", photos: "Foto's", morePhotos: "Meer foto's op de website van de kerk", photoCredit: "Foto's: koptische-kirche-bocholt.com", followUs: "Volg ons", locLiturgy: "Locaties van de liturgie", locService: "Zondagsschool en gezinsbijeenkomst", news: "Nieuws", "nav.faq": "Vragen", faqTitle: "Veelgestelde vragen", faqIntro: "Korte antwoorden van onze gemeenschap.", faqMore: "Meer op St-Takla.org", fastToday: "Vandaag is een vastendag", noFast: "Vandaag is geen vastendag", fastWhy: "woensdag/vrijdag", untilFeast: "dagen tot", today0: "Vandaag is", verseDay: "Vers van de dag", monthView: "Maandoverzicht", dlFeasts: "Alle feesten en vasten in mijn agenda", share: "Pagina delen", copied: "Link gekopieerd", fastDay: "Vastendag", feastDay: "Feest", legend: "✝️ Feest · 🕯️ Vasten · 🌿 Vreugdetijd", openPdf: "Openen in browser", downloadPdf: "Downloaden", pdfHint: "Tip: op de inhoudspagina's kunt u op een hoofdstuk tikken. Het bestand is groot, open het bij voorkeur via wifi.",
      todayCard: "Vandaag in de kerk", readings: "Lezingen van vandaag (Katameros)", saint: "Heilige van de dag (Synaxarium)", stTakla: "Meer op St-Takla.org"
    },
    ar: {
      "nav.home": "الرئيسية", "nav.services": "القداسات", "nav.books": "كتب الصلاة", "nav.calendar": "التقويم", "nav.links": "روابط",
      welcome: "أهلاً وسهلاً", welcomeText: "كنيسة الأقباط الأرثوذكس في بوخولت",
      nextService: "القداس القادم", allServices: "كل المواعيد", place: "المكان", route: "الاتجاهات",
      openOsm: "فتح في OpenStreetMap", today: "اليوم", copticDate: "التاريخ القبطي", prayNow: "صلِّ الآن",
      weekly: "كل أسبوع", upcoming: "المواعيد القادمة", addCal: "إضافة للتقويم", addAll: "إضافة كل المواعيد الأسبوعية إلى تقويمي",
      provisional: "مؤقت – لم يتأكد بعد", noServices: "سيتم نشر المواعيد هنا قريباً.",
      books: "كتب الصلاة", booksIntro: "صلوات لكل يوم. ستُضاف كتب أخرى لاحقاً.",
      hours: "السواعي", hourNow: "الآن", psalms: "المزامير", gospel: "الإنجيل", watch: "الخدمة",
      readAll: "قراءة كل المزامير", structure: "ترتيب كل ساعة",
      structureText: "الصلاة الربانية · صلاة الشكر · المزمور الخمسون · مزامير الساعة · الإنجيل · القطع · الثلاثة تقديسات · قانون الإيمان · التحليل · الختام",
      textSrc: "النص العربي: ترجمة فان دايك (ملك عام). أرقام المزامير حسب الأجبية، وبين القوسين الترقيم الحديث.",
      fullText: "النص العربي الكامل للأجبية متاح في كتاب الأجبية أو على هذه المواقع:",
      back: "→ رجوع", fontBigger: "+أ", fontSmaller: "−أ",
      calendar: "التقويم القبطي", seasonNow: "الزمن الكنسي", feasts: "الأعياد والأصوام", date: "التاريخ", event: "عيد / صوم",
      noSeason: "أيام عادية", wedfri: "الأربعاء والجمعة أيام صوم (ما عدا الخماسين المقدسة ومن عيد الميلاد حتى عيد الغطاس).",
      links: "روابط مفيدة", "foot.texts": "نصوص الكتاب المقدس: ترجمة فان دايك العربية وترجمات قديمة أخرى (ملك عام). لا توجد ملفات تعريف ارتباط ولا تتبّع.",
      "foot.unofficial": "موقع الكنيسة · المعلومات بدون ضمان.",
      days: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"],
      arNote: "", textLang: "لغة النص", "nav.social": "التواصل الاجتماعي", "nav.about": "من نحن", churchSearch: "نبحث عن كنيسة", donate: "التبرعات", donateText: "نشكركم على كل دعم لكنيستنا.", "nav.activities": "الأنشطة", contact: "للتواصل", photos: "صور", morePhotos: "المزيد من الصور على موقع الكنيسة", photoCredit: "الصور: koptische-kirche-bocholt.com", followUs: "تابعونا", locLiturgy: "أماكن القداس", locService: "مدارس الأحد واجتماع الأسرة", news: "إعلانات", "nav.faq": "أسئلة", faqTitle: "أسئلة شائعة", faqIntro: "إجابات قصيرة من كنيستنا.", faqMore: "المزيد على موقع الأنبا تكلا", fastToday: "اليوم يوم صوم", noFast: "اليوم ليس يوم صوم", fastWhy: "الأربعاء/الجمعة", untilFeast: "يوم حتى", today0: "اليوم", verseDay: "آية اليوم", monthView: "عرض الشهر", dlFeasts: "إضافة كل الأعياد والأصوام إلى تقويمي", share: "مشاركة الصفحة", copied: "تم نسخ الرابط", fastDay: "يوم صوم", feastDay: "عيد", legend: "✝️ عيد · 🕯️ صوم · 🌿 زمن الفرح", todayCard: "اليوم في الكنيسة", readings: "قراءات اليوم (القطمارس)", saint: "سنكسار اليوم", stTakla: "المزيد على موقع الأنبا تكلا", openPdf: "فتح في المتصفح", downloadPdf: "تحميل", pdfHint: "ملاحظة: في صفحات الفهرس يمكنك الضغط على أي جزء. الملف كبير، يفضّل فتحه على الواي فاي."
    }
  };

  var LANGS = ["de", "ar", "en", "nl"];
  var lang = localStorage.getItem("lang") || (navigator.language || "de").slice(0, 2);
  if (LANGS.indexOf(lang) < 0) lang = "de";
  var textLang = localStorage.getItem("textLang") || lang;
  var fontScale = parseFloat(localStorage.getItem("fontScale") || "1");

  function t(k) { return (T[lang] && T[lang][k]) || T.de[k] || k; }
  function L(obj) { if (!obj) return ""; if (typeof obj === "string") return obj; return obj[lang] || (lang === "nl" ? obj.en : "") || obj.de || obj.en || ""; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var app = document.getElementById("app");

  // ---------- Data loading ----------
  var cache = {};
  function load(path) {
    if (!cache[path]) cache[path] = fetch(path, { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error(path); return r.json(); });
    return cache[path];
  }

  // ---------- Dates ----------
  function locale() { return { ar: "ar-EG", en: "en-GB", nl: "nl-NL" }[lang] || "de-DE"; }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function ymd(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function addDays(d, n) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); return x; }
  function dayOnly(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function fmtDate(d) {
    var loc = locale();
    return d.toLocaleDateString(loc, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  }
  function fmtShort(d) {
    var loc = locale();
    return d.toLocaleDateString(loc, { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  }

  // Julian Day Number of a Gregorian date (local calendar day)
  function jdn(d) {
    var y = d.getFullYear(), m = d.getMonth() + 1, day = d.getDate();
    var a = Math.floor((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3;
    return day + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
  }
  var COPTIC_EPOCH = 1825030; // JDN of 1 Thout, year 1 A.M.
  function copticFromJdn(j) {
    var y = Math.floor((4 * (j - COPTIC_EPOCH) + 1463) / 1461);
    var start = COPTIC_EPOCH + 365 * (y - 1) + Math.floor(y / 4);
    var doy = j - start;
    return { y: y, m: Math.floor(doy / 30) + 1, d: (doy % 30) + 1 };
  }
  var CMONTHS = {
    de: ["Thout", "Paopi", "Hathor", "Koiak", "Tobi", "Meschir", "Paremhat", "Parmuti", "Paschons", "Paoni", "Epip", "Mesori", "Nasie"],
    en: ["Thout", "Paopi", "Hathor", "Koiak", "Tobi", "Meshir", "Paremhat", "Parmouti", "Pashons", "Paoni", "Epip", "Mesori", "Nasie"],
    nl: ["Thout", "Paopi", "Hathor", "Koiak", "Tobi", "Mechir", "Paremhat", "Parmoeti", "Pasjons", "Paoni", "Epip", "Mesori", "Nasie"],
    ar: ["توت", "بابه", "هاتور", "كيهك", "طوبه", "أمشير", "برمهات", "برمودة", "بشنس", "بؤونة", "أبيب", "مسرى", "النسيء"]
  };
  function copticString(d) {
    var c = copticFromJdn(jdn(d));
    var m = (CMONTHS[lang] || CMONTHS.de)[c.m - 1];
    return lang === "ar" ? c.d + " " + m + " " + c.y + " ش" : c.d + ". " + m + " " + c.y + " A.M.";
  }

  // Coptic (Orthodox) Easter: Julian computus + 13 days (valid 1900–2099)
  function easter(y) {
    var a = y % 4, b = y % 7, c = y % 19, d = (19 * c + 15) % 30, e = (2 * a + 4 * b - d + 34) % 7;
    var month = Math.floor((d + e + 114) / 31), day = ((d + e + 114) % 31) + 1;
    return new Date(y, month - 1, day + 13);
  }
  function N(de, en, ar, nl) { return { de: de, en: en, ar: ar, nl: nl || en }; }
  // Returns list of {start, end, name, kind} for one Gregorian year (+ spill-over)
  function churchYear(y) {
    var E = easter(y), out = [];
    function add(s, e, name, kind) { out.push({ start: dayOnly(s), end: dayOnly(e || s), name: name, kind: kind }); }
    function F(m, d) { return new Date(y, m - 1, d); }
    add(F(1, 7), null, N("Weihnachten (Geburt Christi)", "Nativity of Christ", "عيد الميلاد المجيد", "Kerstmis (Geboorte van Christus)"), "feast");
    add(F(1, 14), null, N("Beschneidung des Herrn", "Circumcision of the Lord", "عيد الختان", "Besnijdenis van de Heer"), "feast");
    add(F(1, 19), null, N("Epiphanie (Taufe Christi)", "Theophany (Baptism of Christ)", "عيد الغطاس", "Epifanie (Doop van Christus)"), "feast");
    add(F(1, 21), null, N("Hochzeit zu Kana", "Wedding at Cana", "عرس قانا الجليل", "Bruiloft te Kana"), "feast");
    add(F(2, 15), null, N("Darstellung des Herrn im Tempel", "Entrance into the Temple", "دخول المسيح الهيكل", "Opdracht van de Heer in de tempel"), "feast");
    add(addDays(E, -69), addDays(E, -67), N("Jonasfasten", "Fast of Jonah", "صوم يونان", "Vasten van Jona"), "fast");
    add(addDays(E, -55), addDays(E, -8), N("Großes Fasten", "Great Lent", "الصوم الكبير", "Grote Vasten"), "fast");
    add(F(4, 7), null, N("Verkündigung", "Annunciation", "عيد البشارة", "Annunciatie (Maria-Boodschap)"), "feast");
    add(addDays(E, -7), null, N("Palmsonntag", "Palm Sunday", "أحد الشعانين", "Palmzondag"), "feast");
    add(addDays(E, -6), addDays(E, -1), N("Karwoche (Passionswoche)", "Holy Week (Pascha)", "أسبوع الآلام", "Goede Week (Pascha)"), "fast");
    add(addDays(E, -3), null, N("Gründonnerstag", "Covenant Thursday", "خميس العهد", "Witte Donderdag"), "feast");
    add(addDays(E, -2), null, N("Karfreitag", "Good Friday", "الجمعة العظيمة", "Goede Vrijdag"), "fast");
    add(E, null, N("Ostern (Auferstehung)", "Easter (Resurrection)", "عيد القيامة المجيد", "Pasen (Opstanding)"), "feast");
    add(addDays(E, 1), addDays(E, 49), N("Die heiligen fünfzig Tage", "The Holy Fifty Days", "الخماسين المقدسة", "De heilige vijftig dagen"), "joy");
    add(addDays(E, 39), null, N("Christi Himmelfahrt", "Ascension", "عيد الصعود", "Hemelvaart"), "feast");
    add(addDays(E, 49), null, N("Pfingsten", "Pentecost", "عيد العنصرة", "Pinksteren"), "feast");
    if (addDays(E, 50) <= F(7, 11)) add(addDays(E, 50), F(7, 11), N("Apostelfasten", "Apostles' Fast", "صوم الرسل", "Vasten van de Apostelen"), "fast");
    add(F(7, 12), null, N("Fest der Apostel Petrus und Paulus", "Feast of Sts. Peter and Paul", "عيد الرسل", "Feest van de HH. Petrus en Paulus"), "feast");
    add(F(6, 1), null, N("Einzug Christi in Ägypten", "Entry of Christ into Egypt", "دخول المسيح أرض مصر", "Intocht van Christus in Egypte"), "feast");
    add(F(8, 7), F(8, 21), N("Fasten der Jungfrau Maria", "Fast of St. Mary", "صوم السيدة العذراء", "Vasten van de H. Maagd Maria"), "fast");
    add(F(8, 19), null, N("Verklärung", "Transfiguration", "عيد التجلي", "Gedaanteverandering"), "feast");
    add(F(8, 22), null, N("Aufnahme der Jungfrau Maria", "Assumption of St. Mary", "عيد صعود جسد السيدة العذراء", "Tenhemelopneming van de H. Maagd Maria"), "feast");
    var nay = copticFromJdn(jdn(F(9, 11))).d === 1 ? F(9, 11) : F(9, 12);
    add(nay, null, N("Nayrouz (Koptisches Neujahr)", "Nayrouz (Coptic New Year)", "عيد النيروز", "Nayrouz (Koptisch Nieuwjaar)"), "feast");
    add(addDays(nay, 16), null, N("Fest des Kreuzes", "Feast of the Cross", "عيد الصليب", "Feest van het Kruis"), "feast");
    add(F(11, 25), new Date(y + 1, 0, 6), N("Weihnachtsfasten", "Nativity Fast", "صوم الميلاد", "Kerstvasten"), "fast");
    out.sort(function (a, b) { return a.start - b.start; });
    return out;
  }
  function seasonsOn(d) {
    var day = dayOnly(d), list = churchYear(d.getFullYear() - 1).concat(churchYear(d.getFullYear()));
    return list.filter(function (x) { return x.start <= day && day <= x.end; });
  }

  function allEvents(d) { return churchYear(d.getFullYear() - 1).concat(churchYear(d.getFullYear()), churchYear(d.getFullYear() + 1)); }
  function eventsOn(d, list) { var day = dayOnly(d); return (list || allEvents(d)).filter(function (x) { return x.start <= day && day <= x.end; }); }
  function fastInfo(d, list) {
    var ev = eventsOn(d, list), wd = d.getDay(), m = d.getMonth() + 1, dd = d.getDate();
    var feastToday = ev.some(function (x) { return x.kind === "feast" && +x.start === +dayOnly(d); });
    var joy = ev.some(function (x) { return x.kind === "joy"; }) || (m === 1 && dd >= 7 && dd <= 19);
    var fastSeason = ev.filter(function (x) { return x.kind === "fast"; })[0];
    if (fastSeason && !(feastToday && wd !== 3 && wd !== 5)) return { fast: true, why: L(fastSeason.name) };
    if (!joy && !feastToday && (wd === 3 || wd === 5)) return { fast: true, why: t("fastWhy") };
    return { fast: false };
  }
  var MAJOR = ["Nativity of Christ", "Theophany (Baptism of Christ)", "Annunciation", "Palm Sunday", "Easter (Resurrection)", "Ascension", "Pentecost", "Assumption of St. Mary", "Nayrouz (Coptic New Year)"];
  function nextMajor(now) {
    var today = dayOnly(now);
    return allEvents(now).filter(function (x) { return x.kind === "feast" && MAJOR.indexOf(x.name.en) >= 0 && x.start >= today; }).sort(function (a, b) { return a.start - b.start; })[0];
  }
  function feastsIcs() {
    var now = new Date(), today = dayOnly(now), list = allEvents(now).filter(function (x) { return x.end >= today && x.start <= addDays(today, 400); });
    var lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Kopten Bocholt//Feasts//DE", "CALSCALE:GREGORIAN"];
    function dv(d) { return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()); }
    list.forEach(function (x, i) {
      lines.push("BEGIN:VEVENT", "UID:feast-" + dv(x.start) + "-" + i + "@kopten-bocholt", "DTSTAMP:" + now.toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z",
        "DTSTART;VALUE=DATE:" + dv(x.start), "DTEND;VALUE=DATE:" + dv(addDays(x.end, 1)),
        "SUMMARY:" + icsEscape((x.kind === "fast" ? "🕯️ " : x.kind === "joy" ? "🌿 " : "✝️ ") + L(x.name)), "TRANSP:TRANSPARENT", "END:VEVENT");
    });
    lines.push("END:VCALENDAR");
    return lines.join("\r\n");
  }
  function shareBtn() { return '<button class="btn alt" data-share>' + t("share") + "</button>"; }
  function bindShare() {
    var b = app.querySelector("[data-share]"); if (!b) return;
    b.onclick = function () {
      var url = location.origin + location.pathname;
      if (navigator.share) navigator.share({ title: document.title, url: url }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { b.textContent = t("copied"); });
    };
  }

  // ---------- Services ----------
  function parseHM(s) { var p = s.split(":"); return [parseInt(p[0], 10), parseInt(p[1], 10)]; }
  function occurrences(church, days) {
    var now = new Date(), out = [], today = dayOnly(now);
    for (var i = 0; i < days; i++) {
      var d = addDays(today, i);
      (church.weekly || []).forEach(function (s) {
        if (s.day === d.getDay()) out.push(mk(d, s));
      });
    }
    (church.special || []).forEach(function (s) {
      var p = s.date.split("-"), d = new Date(+p[0], +p[1] - 1, +p[2]);
      if (d >= today && d <= addDays(today, days)) out.push(mk(d, s));
    });
    function mk(d, s) {
      var a = parseHM(s.start), b = parseHM(s.end || s.start);
      var st = new Date(d.getFullYear(), d.getMonth(), d.getDate(), a[0], a[1]);
      var en = new Date(d.getFullYear(), d.getMonth(), d.getDate(), b[0], b[1]);
      if (en <= st) en = new Date(st.getTime() + 2 * 3600e3);
      return { start: st, end: en, s: s };
    }
    return out.filter(function (o) { return o.end > now; }).sort(function (a, b) { return a.start - b.start; });
  }
  function icsStamp(d) { return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + "T" + pad(d.getHours()) + pad(d.getMinutes()) + "00"; }
  function icsEscape(s) { return String(s).replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n"); }
  function icsFile(church, events, recurring) {
    var lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Kopten Bocholt//DE", "CALSCALE:GREGORIAN"];
    var loc = icsEscape((church.address.lines || []).join(", "));
    var BYDAY = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
    events.forEach(function (o, i) {
      lines.push("BEGIN:VEVENT", "UID:" + icsStamp(o.start) + "-" + i + "@kopten-bocholt",
        "DTSTAMP:" + icsStamp(new Date()), "DTSTART;TZID=Europe/Berlin:" + icsStamp(o.start), "DTEND;TZID=Europe/Berlin:" + icsStamp(o.end),
        "SUMMARY:" + icsEscape(L(o.s.title) + " – " + L(church.name)), "LOCATION:" + loc);
      if (recurring) lines.push("RRULE:FREQ=WEEKLY;BYDAY=" + BYDAY[o.start.getDay()]);
      lines.push("END:VEVENT");
    });
    lines.push("END:VCALENDAR");
    return lines.join("\r\n");
  }
  function download(name, text) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/calendar" }));
    a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function timeRange(o) {
    var loc = locale();
    var f = { hour: "2-digit", minute: "2-digit" };
    return o.start.toLocaleTimeString(loc, f) + " – " + o.end.toLocaleTimeString(loc, f);
  }
  function socialHtml(church) {
    return '<div class="social">' + (church.social || []).map(function (x) {
      return '<a class="soc" target="_blank" rel="noopener" href="' + esc(x.url) + '">' + (x.icon ? '<img class="ico' + (/logo/.test(x.icon) ? " church" : "") + '" src="' + esc(x.icon) + '" alt="" width="22" height="22">' : '<span class="dot" style="background:' + esc(x.color || "#999") + '"></span>') + esc(x.short ? L(x.short) : x.name) + "</a>";
    }).join("") + "</div>";
  }
  function locationsHtml(church) {
    var locs = church.locations || [{ kind: "liturgy", lines: church.address.lines }], h = "";
    ["liturgy", "service"].forEach(function (k) {
      var list = locs.filter(function (l) { return l.kind === k; }); if (!list.length) return;
      h += '<div class="card"><strong>' + (k === "liturgy" ? "⛪ " + t("locLiturgy") : "👨‍👩‍👧 " + t("locService")) + "</strong>" +
        (k === "liturgy" && list.length > 1 ? '<p class="small muted">' + esc(L(church.note)) + "</p>" : "");
      list.forEach(function (l) { h += '<div class="loc"><div>' + l.lines.map(esc).join(", ") + "</div><div>" + mapLinks(l) + "</div></div>"; });
      h += "</div>";
    });
    return h;
  }
  function mapLinks(loc) {
    var a = loc.address || loc, q = encodeURIComponent(a.mapQuery || a.lines.join(", "));
    return '<a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=' + q + '">' + t("route") + "</a>" +
      '<a class="btn alt" target="_blank" rel="noopener" href="https://www.openstreetmap.org/search?query=' + q + '">' + t("openOsm") + "</a>";
  }
  function svcRow(o, i, next) {
    return '<div class="svc' + (next ? " next card" : "") + '"><div><div class="when">' + esc(fmtDate(o.start)) + "</div><div>" + esc(timeRange(o)) + " · " + esc(L(o.s.title)) +
      (o.s.note ? '<div class="small muted">' + esc(L(o.s.note)) + "</div>" : "") +
      '</div></div><button class="btn alt" data-ics="' + i + '">' + t("addCal") + "</button></div>";
  }
  function bindIcs(church, occ) {
    app.querySelectorAll("[data-ics]").forEach(function (b) {
      b.onclick = function () { download("gottesdienst.ics", icsFile(church, [occ[+b.dataset.ics]], false)); };
    });
    var all = app.querySelector("[data-ics-all]");
    if (all) all.onclick = function () {
      var seen = {}, list = occ.filter(function (o) { var k = o.s.day + o.s.start; if (o.s.day === undefined || seen[k]) return false; seen[k] = 1; return true; });
      download("gottesdienste.ics", icsFile(church, list, true));
    };
  }

  // ---------- Views ----------
  function viewHome() {
    return Promise.all([load("data/church.json"), load("books/index.json"), load("data/links.json")]).then(function (r) {
      var church = r[0], books = r[1], links = r[2], occ = occurrences(church, 60), now = new Date();
      function tagLink(tag, label) {
        var l = links.filter(function (x) { return x.tag === tag; })[0];
        return l ? '<a class="btn alt" target="_blank" rel="noopener" href="' + esc(lang === "ar" && l.url_ar ? l.url_ar : l.url) + '">' + t(label) + "</a>" : "";
      }
      var seasons = seasonsOn(now).filter(function (s) { return s.kind !== "feast" || +s.start === +dayOnly(now); });
      var h = '<section class="card hero"><img class="logo" src="assets/logo-cream.png" alt="" width="140" height="140"><h1>' + t("welcome") + '</h1><p>' + esc(L(church.name)) + "</p>" +
        '<p class="muted small">' + t("today") + ": " + esc(fmtDate(now)) + " · " + esc(copticString(now)) +
        (seasons.length ? " · " + seasons.map(function (s) { return esc(L(s.name)); }).join(", ") : "") + "</p></section>";
      var fi = fastInfo(now), nm = nextMajor(now), days = nm ? Math.round((nm.start - dayOnly(now)) / 864e5) : null;
      var ann = (church.announcements || []).filter(function (a) { return !a.until || new Date(a.until) >= dayOnly(now); });
      if (ann.length) h += '<div class="card ann"><strong>📢 ' + t("news") + "</strong>" + ann.map(function (a) { return "<p>" + esc(L(a.text)) + "</p>"; }).join("") + "</div>";
      h += "<h2>" + t("todayCard") + '</h2><div class="card"><p>' + (fi.fast ? "🕯️ <strong>" + t("fastToday") + "</strong> (" + esc(fi.why) + ")" : "🍞 " + t("noFast")) + "</p>" +
        (nm ? "<p>✝️ " + (days === 0 ? t("today0") + " <strong>" + esc(L(nm.name)) + "</strong>" : "<strong>" + days + "</strong> " + t("untilFeast") + " <strong>" + esc(L(nm.name)) + "</strong>") + "</p>" : "") +
        '<p>' + tagLink("readings", "readings") + tagLink("saint", "saint") + '</p></div>';
      h += '<div id="votd"></div>';
      h += "<h2>" + t("nextService") + "</h2>";
      if (occ.length) {
        h += svcRow(occ[0], 0, true);
        if (church.placeholder) h += '<p><span class="badge">' + t("provisional") + "</span></p>";
      } else h += '<p class="muted">' + t("noServices") + "</p>";
      h += '<p><a href="#services">' + t("allServices") + " →</a></p>";
      h += "<h2>" + t("place") + "</h2>" + locationsHtml(church);
      h += "<h2>" + t("books") + '</h2><div class="grid">' + books.map(bookTile).join("") + "</div>";
      h += '<p><a class="btn alt" href="#faq">' + t("faqTitle") + " →</a></p>";
      h += "<p>" + shareBtn() + "</p>";
      if ((church.social || []).length) h += "<h2>" + t("followUs") + '</h2><div class="card">' + socialHtml(church) + "</div>";
      app.innerHTML = h; bindIcs(church, occ); bindShare();
      load("data/verses.json").then(function (verses) {
        var v = verses[(jdn(now) * 7) % verses.length], box = document.getElementById("votd");
        var vl = lang, rtl = vl === "ar";
        if (v && box) box.innerHTML = "<h2>" + t("verseDay") + '</h2><div class="card votd"><p class="reader" dir="' + (rtl ? "rtl" : "ltr") + '">' + (rtl ? "«" : "“") + esc(v[vl] || v.en) + (rtl ? "»" : "”") + '</p><p class="small muted">' + esc(L(v.ref)) + "</p></div>";
      }).catch(function () {});
    });
  }
  function bookTile(b) {
    return '<a class="card tile" href="#books/' + esc(b.id) + '"><strong>' + esc(L(b.title)) + '</strong><span class="muted small">' + esc(L(b.subtitle)) + "</span></a>";
  }
  function viewServices() {
    return load("data/church.json").then(function (church) {
      var occ = occurrences(church, 56);
      var h = "<h1>" + t("nav.services") + "</h1>";
      if (church.placeholder) h += '<p class="warn">' + t("provisional") + "</p>";
      h += "<h2>" + t("weekly") + '</h2><div class="card">';
      if (!(church.weekly || []).length) h += '<p class="muted">' + t("noServices") + "</p>";
      (church.weekly || []).forEach(function (s) {
        h += '<div class="svc"><div><span class="when">' + esc(t("days")[s.day]) + "</span> · " + esc(s.start) + (s.end ? "–" + esc(s.end) : "") + " · " + esc(L(s.title)) + "</div></div>";
      });
      h += "</div>";
      if ((church.weekly || []).length) h += '<button class="btn" data-ics-all>' + t("addAll") + "</button>";
      h += "<h2>" + t("upcoming") + '</h2><div class="card">' + (occ.length ? occ.map(function (o, i) { return svcRow(o, i, false); }).join("") : '<p class="muted">' + t("noServices") + "</p>") + "</div>";
      h += "<h2>" + t("place") + "</h2>" + locationsHtml(church);
      if (church.links && church.links.livestream) h += '<p><a class="btn" target="_blank" rel="noopener" href="' + esc(church.links.livestream) + '">Livestream</a></p>';
      app.innerHTML = h; bindIcs(church, occ);
    });
  }
  function viewBooks() {
    return load("books/index.json").then(function (books) {
      app.innerHTML = "<h1>" + t("books") + '</h1><p class="muted">' + t("booksIntro") + '</p><div class="grid">' + books.map(bookTile).join("") + "</div>";
    });
  }
  function currentHourId(hours) {
    var now = new Date(), mins = now.getHours() * 60 + now.getMinutes(), best = null;
    hours.forEach(function (h) {
      if (h.id === "veil") return; // the Veil is for monasteries; suggest Compline/Midnight instead
      var hm = parseHM(h.time), m = hm[0] * 60 + hm[1];
      if (m <= mins && (!best || m >= best.m)) best = { id: h.id, m: m };
    });
    return best ? best.id : "midnight";
  }
  function textControls() {
    var h = '<div class="small muted" style="margin:6px 0">' + t("textLang") + ": ";
    ["ar", "de", "en", "nl"].forEach(function (l) { h += '<button class="chip' + (textLang === l ? " on" : "") + '" data-tl="' + l + '">' + { ar: "العربية", de: "Deutsch", en: "English", nl: "Nederlands" }[l] + "</button> "; });
    h += ' <button class="chip" data-fs="-1">' + t("fontSmaller") + '</button> <button class="chip" data-fs="1">' + t("fontBigger") + "</button></div>";
    return h;
  }
  function bindTextControls(rerender) {
    app.querySelectorAll("[data-tl]").forEach(function (b) { b.onclick = function () { textLang = b.dataset.tl; localStorage.setItem("textLang", textLang); rerender(); }; });
    app.querySelectorAll("[data-fs]").forEach(function (b) {
      b.onclick = function () { fontScale = Math.max(0.8, Math.min(1.8, fontScale + 0.1 * +b.dataset.fs)); localStorage.setItem("fontScale", fontScale); applyFont(); };
    });
    applyFont();
  }
  function applyFont() { app.querySelectorAll(".reader").forEach(function (r) { r.style.fontSize = (1.08 * fontScale) + "rem"; }); }
  function prettyRef(ref) {
    var names = {
      de: { Ps: "Psalm", Matt: "Matthäus", Mark: "Markus", Luke: "Lukas", John: "Johannes" },
      en: { Ps: "Psalm", Matt: "Matthew", Mark: "Mark", Luke: "Luke", John: "John" },
      nl: { Ps: "Psalm", Matt: "Matteüs", Mark: "Marcus", Luke: "Lucas", John: "Johannes" },
      ar: { Ps: "مزمور", Matt: "متى", Mark: "مرقس", Luke: "لوقا", John: "يوحنا" }
    };
    var p = ref.split(" "); return ((names[lang] || names.de)[p[0]] || p[0]) + " " + p.slice(1).join(" ");
  }
  function renderRef(bible, ref, title) {
    var segs = bible[ref]; if (!segs) return "";
    var h = "<h3>" + esc(title || prettyRef(ref)) + '</h3><p dir="' + (textLang === "ar" ? "rtl" : "ltr") + '" lang="' + textLang + '">';
    segs.forEach(function (s, i) {
      if (segs.length > 1) h += (i ? "<br>" : "") + '<strong class="small">' + s.c + "</strong> ";
      s.v.forEach(function (v) { h += '<span class="v">' + v[0] + "</span>" + esc(v[1]) + " "; });
    });
    return h + "</p>";
  }
  function psalmLabel(p) { return (lang === "ar" ? "مزمور " : "Ps ") + p.lxx + (p.ref.slice(3) !== p.lxx ? " (" + p.ref.slice(3) + ")" : ""); }
  function viewAgpeya(book, hourId) {
    return Promise.all([load(book.file), load("data/bible-" + textLang + ".json"), load("data/links.json")]).then(function (r) {
      var data = r[0], bible = r[1], links = r[2], hours = data.hours;
      var agLinks = links.filter(function (l) { return l.agpeya; });
      var linkList = '<ul>' + agLinks.map(function (l) { return '<li><a target="_blank" rel="noopener" href="' + esc(l.url) + '">' + esc(L(l.title)) + "</a></li>"; }).join("") + "</ul>";
      if (!hourId) {
        var nowId = currentHourId(hours);
        var h = '<a class="back" href="#books">' + t("back") + "</a><h1>" + esc(L(book.title)) + "</h1>" +
          '<div class="card"><strong>' + t("structure") + '</strong><p class="small">' + t("structureText") + "</p></div>" +
          '<p><a class="btn" href="#books/agpeya/' + nowId + '">' + t("prayNow") + ": " + esc(L(hours.filter(function (x) { return x.id === nowId; })[0].name)) + "</a></p>" +
          "<h2>" + t("hours") + '</h2><div class="hours">';
        hours.forEach(function (x) {
          h += '<a class="card tile hour' + (x.id === nowId ? " now" : "") + '" href="#books/agpeya/' + x.id + '"><span class="t">' + x.time + "</span>" +
            (x.id === nowId ? ' <span class="badge">' + t("hourNow") + "</span>" : "") + "<strong>" + esc(L(x.name)) + '</strong><span class="muted small">' + esc(L(x.theme)) + "</span></a>";
        });
        h += "</div>";
        app.innerHTML = h; return;
      }
      var hour = hours.filter(function (x) { return x.id === hourId; })[0];
      if (!hour) { location.hash = "#books/agpeya"; return; }
      var parts = hour.watches || [hour];
      var h2 = '<a class="back" href="#books/agpeya">' + t("back") + "</a><h1>" + esc(L(hour.name)) + '</h1><p class="muted">' + esc(L(hour.theme)) + "</p>" + textControls();
      
      h2 += '<div class="card reader">' + renderRef(bible, data.common.lordsPrayer, L(N("Das Vaterunser", "The Lord's Prayer", "الصلاة الربانية", "Het Onze Vader"))) +
        renderRef(bible, data.common.ps50.ref, "Ps 50 (51)") + "</div>";
      parts.forEach(function (w, wi) {
        if (hour.watches) h2 += "<h2>" + esc(L(w.name)) + "</h2>";
        h2 += '<div class="card"><strong>' + t("psalms") + '</strong><div class="chips">' +
          w.psalms.map(function (p, i) { return '<button class="chip" data-w="' + wi + '" data-p="' + i + '">' + esc(psalmLabel(p)) + "</button>"; }).join("") +
          '</div><button class="btn alt" data-all="' + wi + '">' + t("readAll") + '</button><div class="reader" id="rd' + wi + '"></div></div>';
        h2 += '<div class="card reader">' + renderRef(bible, w.gospel, t("gospel") + " – " + prettyRef(w.gospel)) + "</div>";
      });
      h2 += '<p class="src">' + t("textSrc") + "</p>";
      app.innerHTML = h2;
      app.querySelectorAll("[data-p]").forEach(function (b) {
        b.onclick = function () {
          var w = parts[+b.dataset.w], p = w.psalms[+b.dataset.p], box = document.getElementById("rd" + b.dataset.w);
          app.querySelectorAll('[data-w="' + b.dataset.w + '"]').forEach(function (x) { x.classList.remove("on"); });
          b.classList.add("on"); box.innerHTML = renderRef(bible, p.ref, psalmLabel(p)); applyFont();
        };
      });
      app.querySelectorAll("[data-all]").forEach(function (b) {
        b.onclick = function () {
          var w = parts[+b.dataset.all];
          document.getElementById("rd" + b.dataset.all).innerHTML = w.psalms.map(function (p) { return renderRef(bible, p.ref, psalmLabel(p)); }).join("");
          applyFont();
        };
      });
      bindTextControls(function () { route(); });
    });
  }
  function viewGeneric(book) {
    return Promise.all([load(book.file), load("data/bible-" + textLang + ".json")]).then(function (r) {
      var data = r[0], bible = r[1];
      var h = '<a class="back" href="#books">' + t("back") + "</a><h1>" + esc(L(book.title)) + "</h1>" + textControls();
      (data.sections || []).forEach(function (s) {
        h += '<div class="card reader"><h2>' + esc(L(s.title)) + "</h2>";
        (s.blocks || []).forEach(function (b) {
          if (b.type === "text") h += "<p>" + esc(L(b.text)) + "</p>";
          else if (b.type === "ref") h += renderRef(bible, b.ref, prettyRef(b.ref));
        });
        h += "</div>";
      });
      h += '<p class="src">' + t("textSrc") + "</p>";
      app.innerHTML = h; bindTextControls(function () { route(); });
    });
  }
  function viewPdf(book) {
    var h = '<a class="back" href="#books">' + t("back") + "</a><h1>" + esc(L(book.title)) + '</h1><p class="muted">' + esc(L(book.subtitle)) + "</p>" +
      '<p><a class="btn" target="_blank" rel="noopener" href="' + esc(book.file) + '">' + t("openPdf") + "</a>" +
      '<a class="btn alt" download href="' + esc(book.file) + '">' + t("downloadPdf") + (book.sizeMB ? " (" + book.sizeMB + " MB)" : "") + "</a></p>" +
      '<p class="small muted">' + t("pdfHint") + "</p>" +
      '<iframe class="pdf" title="' + esc(L(book.title)) + '" src="' + esc(book.file) + '#view=FitH" loading="lazy"></iframe>';
    app.innerHTML = h;
    return Promise.resolve();
  }
  function viewBook(id, sub) {
    return load("books/index.json").then(function (books) {
      var b = books.filter(function (x) { return x.id === id; })[0];
      if (!b) return viewBooks();
      if (b.kind === "pdf" || /\.pdf$/i.test(b.file)) return viewPdf(b);
      return b.kind === "agpeya" ? viewAgpeya(b, sub) : viewGeneric(b);
    });
  }
  var calCursor = null, calSel = null;
  function viewCalendar() {
    var now = new Date(), today = dayOnly(now);
    if (!calCursor) calCursor = new Date(now.getFullYear(), now.getMonth(), 1);
    if (!calSel) calSel = today;
    var list = allEvents(calCursor).concat(churchYear(calCursor.getFullYear() + 2));
    var seasons = eventsOn(now, list);
    var h = "<h1>" + t("calendar") + '</h1><div class="card"><div class="muted small">' + t("copticDate") + '</div><div class="coptic-date">' + esc(copticString(now)) +
      '</div><div class="small">' + esc(fmtDate(now)) + '</div><p><span class="muted small">' + t("seasonNow") + ':</span> <span class="season">' +
      (seasons.length ? seasons.map(function (s) { return esc(L(s.name)); }).join(", ") : t("noSeason")) + "</span></p></div>";
    // month grid
    var y = calCursor.getFullYear(), m = calCursor.getMonth(), first = new Date(y, m, 1), startOff = (first.getDay() + 6) % 7, nDays = new Date(y, m + 1, 0).getDate();
    var monthName = first.toLocaleDateString(locale(), { month: "long", year: "numeric" });
    h += "<h2>" + t("monthView") + '</h2><div class="card"><div class="calhead"><button class="chip" data-mv="-1" aria-label="previous">‹</button><strong>' + esc(monthName) +
      '</strong><button class="chip" data-mv="1" aria-label="next">›</button></div><div class="calgrid">';
    for (var w = 0; w < 7; w++) h += '<div class="wd">' + esc(new Date(2024, 0, 1 + w).toLocaleDateString(locale(), { weekday: "short" })) + "</div>";
    for (var e = 0; e < startOff; e++) h += "<div></div>";
    for (var d = 1; d <= nDays; d++) {
      var dt = new Date(y, m, d), ev = eventsOn(dt, list), fi = fastInfo(dt, list), c = copticFromJdn(jdn(dt));
      var feast = ev.some(function (x) { return x.kind === "feast" && +x.start === +dt; });
      var cls = "day" + (+dt === +today ? " today" : "") + (+dt === +calSel ? " sel" : "") + (feast ? " feast" : fi.fast ? " fast" : ev.some(function (x) { return x.kind === "joy"; }) ? " joy" : "");
      var cm = (CMONTHS[lang] || CMONTHS.en)[c.m - 1];
      h += '<button class="' + cls + '" data-day="' + d + '"><span class="g">' + d + '</span><span class="c">' + (c.d === 1 ? esc(cm.slice(0, 5)) + " " : "") + c.d + "</span>" + (feast ? '<span class="i">✝️</span>' : "") + "</button>";
    }
    h += '</div><p class="small muted">' + t("legend") + '</p><div id="daydetail"></div></div>';
    h += '<p><button class="btn" data-feast-ics>' + t("dlFeasts") + "</button></p>";
    var tl = list.filter(function (x) { return x.end >= today && x.start <= addDays(today, 370); }).sort(function (a, b) { return a.start - b.start; });
    h += "<h2>" + t("feasts") + '</h2><div class="card"><table><thead><tr><th>' + t("date") + "</th><th>" + t("event") + "</th></tr></thead><tbody>";
    tl.forEach(function (x) {
      var dts = esc(fmtShort(x.start)) + (+x.end !== +x.start ? " – " + esc(fmtShort(x.end)) : "");
      var icon = x.kind === "fast" ? "🕯️ " : x.kind === "joy" ? "🌿 " : "✝️ ";
      h += "<tr><td>" + dts + "</td><td>" + icon + esc(L(x.name)) + "</td></tr>";
    });
    h += '</tbody></table></div><p class="muted small">' + t("wedfri") + "</p>";
    app.innerHTML = h;
    function detail() {
      var ev = eventsOn(calSel, list), fi = fastInfo(calSel, list);
      document.getElementById("daydetail").innerHTML = '<div class="daybox"><strong>' + esc(fmtDate(calSel)) + "</strong><br>" + esc(copticString(calSel)) +
        (ev.length ? "<br>" + ev.map(function (x) { return (x.kind === "fast" ? "🕯️ " : x.kind === "joy" ? "🌿 " : "✝️ ") + esc(L(x.name)); }).join("<br>") : "") +
        "<br>" + (fi.fast ? "🕯️ " + t("fastDay") : "") + "</div>";
    }
    detail();
    app.querySelectorAll("[data-mv]").forEach(function (b) { b.onclick = function () { calCursor = new Date(y, m + +b.dataset.mv, 1); viewCalendar(); }; });
    app.querySelectorAll("[data-day]").forEach(function (b) { b.onclick = function () { calSel = new Date(y, m, +b.dataset.day); app.querySelectorAll(".day.sel").forEach(function (x) { x.classList.remove("sel"); }); b.classList.add("sel"); detail(); }; });
    app.querySelector("[data-feast-ics]").onclick = function () { download("koptische-feste.ics", feastsIcs()); };
    return Promise.resolve();
  }
  function viewFaq() {
    return load("data/faq.json").then(function (faq) {
      var h = "<h1>" + t("faqTitle") + '</h1><p class="muted">' + t("faqIntro") + "</p>";
      faq.forEach(function (f, i) {
        h += '<details class="card faq"' + (i === 0 ? " open" : "") + "><summary>" + esc(L(f.q)) + "</summary><p>" + esc(L(f.a)) + "</p>" +
          "</details>";
      });
      app.innerHTML = h;
    });
  }
  var LANGTAG = { ar: { de: "(Arabisch)", en: "(Arabic)", ar: "(عربي)", nl: "(Arabisch)" }, en: { de: "(Englisch)", en: "(English)", ar: "(إنجليزي)", nl: "(Engels)" }, multi: { de: "(mehrsprachig)", en: "(many languages)", ar: "(عدة لغات)", nl: "(meertalig)" } };
  function oldImg(f) { return "https://www.koptische-kirche-bocholt.com/" + encodeURIComponent(f); }
  function viewAbout() {
    return load("data/about.json").then(function (d) {
      var h = "<h1>" + t("nav.about") + '</h1><div class="card">' + (L(d.about) || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>";
      if (d.search) h += '<div class="card ann"><strong>⛪ ' + t("churchSearch") + "</strong><p>" + esc(L(d.search)) + "</p></div>";
      h += "<h2>" + t("contact") + '</h2><div class="grid">' + d.contacts.map(function (c) {
        return '<div class="card"><strong>' + esc(L(c.role)) + "</strong><p>" + esc(c.name) + "</p><p>📞 <a dir=\"ltr\" href=\"tel:" + esc(c.phone.replace(/ /g, "")) + '">' + esc(c.phone) + "</a>" +
          (c.email ? '<br>✉️ <a href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a>" : "") + "</p></div>";
      }).join("") + "</div>";
      app.innerHTML = h;
      app.querySelectorAll("[data-copy]").forEach(function (b) { b.onclick = function () { if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.copy).then(function () { b.textContent = "✓ " + t("copied").replace(/Link |Lien |الرابط/g, "").trim(); }); }; });
    });
  }
  function viewDonate() {
    return load("data/about.json").then(function (d) {
      var dn = d.donate || {};
      var h = "<h1>" + t("donate") + "</h1>" + (dn.verse ? '<div class="card verse"><p class="vtext">' + esc(L(dn.verse)) + '</p><p class="muted small">' + esc(L(dn.ref)) + "</p></div>" : "") + (d.donate && d.donate.iban ? '<div class="card donate"><p>' + t("donateText") + "</p><p>" + (d.donate.holder ? "<strong>" + esc(d.donate.holder) + "</strong>" : "") + '<span class="iban"><small>IBAN</small><b dir="ltr">' + esc(d.donate.iban) + '</b></span>' + (d.donate.bic ? '<br>BIC: <span dir="ltr">' + esc(d.donate.bic) + "</span>" : "") + "</p></div>" : "");
      if (dn.prayer) h += '<div class="card ann pray"><span class="pe" aria-hidden="true">🙏🕯️</span><p>' + esc(L(dn.prayer)) + '</p><span class="pe" aria-hidden="true">🕯️🙏</span></div>';
      app.innerHTML = h;
      app.querySelectorAll("[data-copy]").forEach(function (b) { b.onclick = function () { if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.copy).then(function () { b.textContent = "✓ " + t("copied").replace(/Link |Lien |الرابط/g, "").trim(); }); }; });
    });
  }
  function viewActivities() {
    return load("data/about.json").then(function (d) {
      var h = "<h1>" + t("nav.activities") + "</h1>" + d.activities.map(function (a) {
        return '<div class="card act">' + (a.img ? '<a href="' + esc(d.gallery) + '" target="_blank" rel="noopener"><img src="' + oldImg(a.img) + '" alt="" loading="lazy" onerror="this.parentNode.remove()"></a>' : "") +
          "<h3>" + a.icon + " " + esc(L(a.title)) + "</h3><p>" + esc(L(a.text)) + "</p></div>";
      }).join("");
      h += "<h2>" + t("photos") + '</h2><div class="photos">' + d.photos.map(function (f) {
        return '<a href="' + esc(d.gallery) + '" target="_blank" rel="noopener"><img src="' + oldImg(f) + '" alt="" loading="lazy" onerror="this.parentNode.remove()"></a>';
      }).join("") + '</div><p class="muted small">' + t("photoCredit") + ' · <a href="' + esc(d.gallery) + '" target="_blank" rel="noopener">' + t("morePhotos") + " →</a></p>";
      app.innerHTML = h;
    });
  }
  function viewSocial() {
    return load("data/church.json").then(function (church) {
      app.innerHTML = "<h1>" + t("nav.social") + '</h1><div class="grid">' + (church.social || []).map(function (x) {
        return '<a class="card tile soctile" target="_blank" rel="noopener" href="' + esc(x.url) + '">' + (x.icon ? '<img class="ico big' + (/logo/.test(x.icon) ? " church" : "") + '" src="' + esc(x.icon) + '" alt="" width="40" height="40">' : "") +
          "<strong>" + esc(x.name) + '</strong><span class="muted small">' + esc(x.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")) + "</span></a>";
      }).join("") + "</div>";
    });
  }
  function viewLinks() {
    return load("data/links.json").then(function (links) {
      app.innerHTML = "<h1>" + t("links") + '</h1><div class="grid">' + links.map(function (l) {
        return '<a class="card tile" target="_blank" rel="noopener" href="' + esc(lang === "ar" && l.url_ar ? l.url_ar : l.url) + '"><strong>' + (l.icon ? '<img class="ico church" src="' + esc(l.icon) + '" alt="" width="22" height="22"> ' : "") + esc(L(l.title)) + (l.lang ? " " + esc(L(LANGTAG[l.lang])) : "") + '</strong><span class="muted small">' + esc(L(l.desc)) + "</span></a>";
      }).join("") + "</div>";
    });
  }

  // ---------- Router ----------
  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.lang === lang); });
    load("data/church.json").then(function (c) {
      document.querySelectorAll("[data-church-name]").forEach(function (el) { el.textContent = L(c.name); });
      document.title = L(c.name);
      var fs = document.getElementById("footsocial"); if (fs) fs.innerHTML = socialHtml(c);
    }).catch(function () {});
  }
  function route() {
    var parts = (location.hash.replace(/^#\/?/, "") || "home").split("/");
    document.querySelectorAll(".tabs a").forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + parts[0]); });
    var fsoc = document.getElementById("footsocial"); if (fsoc) fsoc.style.display = (parts[0] === "social" || parts[0] === "home") ? "none" : "";
    var p;
    switch (parts[0]) {
      case "services": p = viewServices(); break;
      case "books": p = parts[1] ? viewBook(parts[1], parts[2]) : viewBooks(); break;
      case "calendar": p = viewCalendar(); break;
      case "links": p = viewLinks(); break;
      case "faq": p = viewFaq(); break;
      case "social": p = viewSocial(); break;
      case "about": p = viewAbout(); break;
      case "donate": p = viewDonate(); break;
      case "activities": p = viewActivities(); break;
      default: p = viewHome();
    }
    p.catch(function (e) { app.innerHTML = '<p class="warn">Error: ' + esc(e.message) + "</p>"; });
  }
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.onclick = function () { lang = b.dataset.lang; localStorage.setItem("lang", lang); textLang = lang; localStorage.setItem("textLang", textLang); applyLang(); route(); };
  });
  window.addEventListener("hashchange", function () { route(); window.scrollTo(0, 0); });
  window.addEventListener("scroll", function () { var b = document.querySelector(".totop"); if (b) b.classList.toggle("show", window.scrollY > 600); });
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(function () {});
  applyLang(); route();

  // exported for tests
  window.__coptic = { copticFromJdn: copticFromJdn, jdn: jdn, easter: easter, churchYear: churchYear };
})();
