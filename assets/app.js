(function () {
  'use strict';

  var L = window.FB_I18N, LANGS = window.FB_LANGS;
  var CODES = LANGS.map(function (x) { return x.code; });
  var TG_USER = 'finderbike';
  var WA_PHONE = '79936256756';

  // Прайс основного проката-партнёра, бриф: specs/2026-11-14-brif-sajt-vitrina.md
  // h = высокий сезон (15.10-31.03), l = низкий (с 01.04): [1+ день, 3+ дня, 7+ дней, 1+ мес, 2+ мес, 3+ мес] (дни: за день, месяцы: за месяц)
  // dep = залог, cc = объём. Сумма на срок считается в assets/price.js так же, как калькулятор на сайте проката
  var BIKES = [
    { id: 'scoopy-110cc-standard', name: 'Scoopy 110', cls: '125', cc: 110, h: [400, 270, 230, 4000, 3800, 3500], l: [350, 230, 200, 3500, 3200, 3000], dep: 3000 },
    { id: 'click-125cc-standard', name: 'Click 125', cls: '125', cc: 125, h: [450, 300, 260, 4500, 4300, 4000], l: [400, 270, 230, 4000, 3700, 3500], dep: 3000 },
    { id: 'click-160cc-standard', name: 'Click 160 Standard', cls: '160', cc: 160, h: [500, 340, 290, 5000, 4800, 4500], l: [400, 270, 230, 4000, 3700, 3500], dep: 3000, two: 1 },
    { id: 'click-160cc-abs', name: 'Click 160 ABS', cls: '160', cc: 160, h: [550, 370, 320, 5500, 5300, 5000], l: [450, 300, 260, 4500, 4200, 4000], dep: 3000, two: 1, abs: 1 },
    { id: 'click-160cc-abs-new-gen', name: 'Click 160 ABS New Gen', cls: '160', cc: 160, h: [600, 400, 350, 6000, 5800, 5500], l: [500, 340, 290, 5000, 4700, 4500], dep: 3000, two: 1, abs: 1 },
    { id: 'giorno-125cc-abs', name: 'Giorno 125 ABS', cls: '125', cc: 125, h: [600, 400, 350, 6000, 5800, 5500], l: [500, 340, 290, 5000, 4700, 4500], dep: 3000, abs: 1 },
    { id: 'pcx-160cc-standard', name: 'PCX 160 Standard', cls: '160', cc: 160, h: [650, 440, 370, 6500, 6300, 6000], l: [550, 370, 320, 5500, 5200, 5000], dep: 3000, two: 1 },
    { id: 'pcx-160cc-abs', name: 'PCX 160 ABS', cls: '160', cc: 160, h: [700, 470, 400, 7000, 6800, 6500], l: [600, 400, 350, 6000, 5700, 5500], dep: 3000, two: 1, abs: 1 },
    { id: 'adv-160cc-abs', name: 'ADV 160 ABS', cls: '160', cc: 160, h: [750, 500, 430, 7500, 7300, 7000], l: [650, 440, 370, 6500, 6200, 6000], dep: 3000, two: 1, abs: 1 },
    { id: 'pcx-160cc-roadsync', name: 'PCX 160 RoadSync', cls: '160', cc: 160, h: [800, 540, 460, 8000, 7800, 7500], l: [700, 470, 400, 7000, 6700, 6500], dep: 3000, two: 1, rs: 1 },
    { id: 'adv-160cc-roadsync', name: 'ADV 160 RoadSync', cls: '160', cc: 160, h: [850, 570, 490, 8500, 8300, 8000], l: [750, 500, 430, 7500, 7200, 7000], dep: 3000, two: 1, rs: 1 },
    { id: 'forza-350cc-abs', name: 'Forza 350 ABS', cls: '350', cc: 350, h: [1500, 1000, 860, 15000, 13500, 12000], l: [1200, 800, 690, 12000, 11000, 10000], dep: 7000, two: 1, abs: 1 },
    { id: 'adv-350cc-abs', name: 'ADV 350 ABS', cls: '350', cc: 350, h: [1500, 1000, 860, 15000, 13500, 12000], l: [1200, 800, 690, 12000, 11000, 10000], dep: 7000, two: 1, abs: 1, studio: 1 },
    { id: 'adv-350cc-roadsync', name: 'ADV 350 RoadSync', cls: '350', cc: 350, h: [1800, 1200, 1000, 18000, 16500, 15000], l: [1500, 1000, 860, 15000, 13500, 12000], dep: 7000, two: 1, rs: 1 },
    { id: 'forza-350cc-roadsync', name: 'Forza 350 RoadSync', cls: '350', cc: 350, h: [1800, 1200, 1000, 18000, 16500, 15000], l: [1500, 1000, 860, 15000, 13500, 12000], dep: 7000, two: 1, rs: 1 }
  ];
  // Размеры фото галерей img/g/<id>/<n>.webp (ширина, высота)
  var G = {"scoopy-110cc-standard":[[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100]],"click-125cc-standard":[[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100]],"click-160cc-standard":[[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100]],"click-160cc-abs":[[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100]],"click-160cc-abs-new-gen":[[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100]],"giorno-125cc-abs":[[1100,825],[1100,825],[1100,825],[1100,825],[1100,825],[1100,825]],"pcx-160cc-standard":[[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100]],"pcx-160cc-abs":[[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100]],"adv-160cc-abs":[[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100]],"pcx-160cc-roadsync":[[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100]],"adv-160cc-roadsync":[[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100]],"forza-350cc-abs":[[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100]],"adv-350cc-abs":[[640,480],[640,480],[1100,778],[1100,778],[800,600]],"adv-350cc-roadsync":[[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100]],"forza-350cc-roadsync":[[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100],[825,1100]]};
  var CLS = [['125', '110-125 cc'], ['160', '160 cc'], ['350', '350 cc']];
  var FREE_AREAS = [0, 1, 4, 5]; // Карон, Ката, Сурин, Бангтао

  // Прокаты-партнёры с письменными условиями на 28.11.2026: цены, залог, часы и доставка от самих прокатов
  // Названий и контактов на сайте нет: клиент пишет в FinderBike, бронь прокату отправляем мы. Кто есть кто: partners/metki-karty.json
  // a = район (индекс в areas), h = часы, ah = вне часов по договорённости, facts = ключи строк в i18n
  // bikes: [название, сутки, неделя, месяц, залог, тип, вилка цен]; 0 = нет данных; тип: 0 скутер, 1 мотоцикл, 2 машина; вилка = показываем «от»
  var PARTNERS = {
    N1: { a: 9, h: '10:00-20:00', facts: ['pt.dep.N1', 'pt.del.N1'], bikes: [
      ["Honda Scoopy", 250, 1500, 4000],
      ["Honda Click 125", 300, 1700, 4500],
      ["Honda Click 160", 350, 2000, 5500],
      ["Honda PCX 160", 400, 2500, 6500],
      ["Honda ADV 160", 500, 3000, 7500],
      ["Honda Forza 350", 800, 4800, 15000]
    ] },
    // N2: письменное Agree 05.12 13:27; Honda Click убраны 05.12 по словам владельца 13:34 «I was planning to buy, but I still didn't buy»
    N2: { a: 5, h: '09:00-21:00', facts: ['pt.dep.N2'], bikes: [
      ["Yamaha GT125", 250],
      ["Yamaha Fazzio", 300],
      ["Yamaha Filano", 300],
      ["Yamaha Aerox", 400],
      ["Yamaha NMAX", 450],
      ["Honda ADV", 450],
      // 05.12 13:03 владелец FJB: «only the monthly price for new nmax 155cc and New Adv 160cc change to 7500 baht. The older models nmax and Adv are the same price»
      ["Yamaha NMAX 155 New", 0, 0, 7500],
      ["Honda ADV 160 New", 0, 0, 7500]
    ] },
    N3: { nw: 1, a: 10, h: '09:00-18:00', facts: ['pt.dep.N3', 'pt.del.N3', 'pt.x.N3'], bikes: [
      ["Honda Scoopy 110", 300],
      ["Honda Click 125", 350],
      ["Honda Click 160", 400],
      ["Honda PCX 160", 450],
      ["Honda ADV 160", 500],
      ["Honda ADV 350", 850]
    ] },
    N4: { a: 6, h: '08:00-22:00', ah: 1, facts: ['pt.dep.N4', 'pt.del.N4'], bikes: [
      ["Honda Scoopy", 250, 1500, 0, 3000],
      ["Honda Click 125", 300, 1800, 0, 3000],
      ["Honda Click 160", 400, 2200, 0, 3000],
      ["Yamaha NMAX 155", 500, 3000, 0, 3000],
      ["Honda PCX 160", 500, 3000, 0, 3000],
      ["Honda ADV 160", 500, 3000, 0, 3000],
      ["Yamaha XMAX 300", 800, 5000, 0, 5000],
      ["Honda Forza 350", 800, 5000, 0, 5000],
      ["Honda ADV 350", 800, 5000, 0, 5000],
      ["Toyota Yaris Ativ", 1200, 8000, 0, 5000, 2]
    ] },
    N5: { a: 0, h: '10:00-19:00', ah: 1, facts: ['pt.dep.N5', 'pt.del.N5', 'pt.x.N5'], bikes: [
      ["Yamaha NMAX", 690, 3850, 12000, 6000, 0],
      ["Honda ADV 350", 1100, 6300, 18780, 10000, 0],
      ["Honda Forza 350", 1100, 6300, 18780, 10000, 0],
      ["Royal Enfield Hunter 350", 1820, 7770, 17880, 15000, 1],
      ["Triumph Speed 400", 1890, 9030, 23010, 15000, 1],
      ["Royal Enfield Guerrilla 450", 1920, 8470, 21000, 15000, 1],
      ["Kawasaki Ninja 500", 1990, 10290, 24510, 20000, 1],
      ["Honda Rebel 500", 1990, 9450, 23700, 15000, 1],
      ["Honda NX500", 1990, 9450, 23700, 15000, 1],
      ["Kawasaki Vulcan S", 2500, 12964, 30960, 20000, 1],
      ["Kawasaki Versys 650", 2500, 12964, 30960, 20000, 1],
      ["Royal Enfield Bear 650", 2790, 13580, 32970, 20000, 1],
      ["Yamaha R7", 2800, 13930, 35400, 25000, 1],
      ["Yamaha MT-07", 2990, 14980, 37200, 25000, 1],
      ["Honda CB650R E-Clutch", 2990, 14980, 37200, 25000, 1],
      ["Ducati Scrambler 800", 3090, 15330, 35760, 30000, 1],
      ["Kawasaki ZX-4R", 3100, 15050, 39000, 25000, 1],
      ["Yamaha MT-07 Y-AMT", 3200, 15750, 39990, 25000, 1],
      ["Honda CBR650R E-Clutch", 3300, 16450, 39990, 25000, 1],
      ["Kawasaki ZX-6R", 3500, 18130, 39990, 30000, 1],
      ["Yamaha MT-09", 3500, 18130, 39990, 30000, 1],
      ["Triumph Street Triple 765RS", 3690, 16730, 39990, 30000, 1],
      ["Ducati Monster 937", 3790, 17080, 42900, 30000, 1],
      ["Kawasaki Z1000 R Edition", 3890, 17430, 39990, 25000, 1],
      ["Honda Rebel 1100", 3890, 17430, 39990, 25000, 1],
      ["Yamaha MT-09 SP", 4000, 21630, 51000, 35000, 1],
      ["Yamaha YZF-R9 Limited", 4500, 22050, 57000, 35000, 1],
      ["Harley-Davidson Sportster", 4690, 25480, 64980, 40000, 1],
      ["Ducati Streetfighter V2", 4900, 27300, 69900, 50000, 1],
      ["BMW S1000RR", 9500, 52500, 111000, 50000, 1],
      ["Harley-Davidson Breakout 117", 9900, 55300, 127200, 60000, 1],
      ["Ford Ranger", 6000, 24500, 60000, 20000, 2]
    ] },
    N6: { a: 7, h: '09:00-20:00', facts: ['pt.dep.N6', 'pt.del.N6', 'pt.x.N6'], bikes: [
      ["Honda Scoopy 110", 250, 1450, 4200],
      ["Honda Click 125", 250, 1450, 4200],
      ["Yamaha Aerox 155", 250, 1450, 4200],
      ["Yamaha Filano 125", 280, 1750, 4500],
      ["Honda Click 160", 350, 2000, 5500],
      ["Yamaha NMAX 155", 350, 2200, 6000, 0, 0, [450, 2800, 7900]],
      ["Honda ADV 160", 450, 2800, 7500, 0, 0, [600, 3600, 9900]],
      ["Honda PCX 160", 500, 3200, 8400],
      ["Honda CB300F", 650, 3200, 8000, 0, 1],
      ["Honda CB300", 650, 3200, 8000, 0, 1],
      ["Yamaha XMAX 300 (2022)", 750, 4300, 11500],
      ["Yamaha XMAX 300 (2023)", 850, 4900, 13000],
      ["Honda ADV 350", 950, 5500, 16000, 0, 0, [1200, 6500, 18000]],
      ["Honda Forza 350", 1000, 5600, 15000],
      ["Honda CB500X", 1400, 5500, 18000, 0, 1],
      ["Honda X-ADV 750", 2500, 15000, 0, 0, 1]
    ] },
    // с 29.11.2026. h нет = часы уточняю до брони; bikes пустой = цены по запросу; c = есть ещё категории без цен (2 = машины)
    // N7: прайс-картинка 05.12 13:12 (рабочий номер), цена за 1 / 7 / 14 / 30 дней; на сайте сутки / неделя / месяц, 14 дней в тексте не показываем; прежний прайс 17.11 img/N7-1.png
    N7: { a: 9, facts: ['pt.x.N7'], bikes: [
      ["Honda Scoopy", 400, 2250, 8000],
      ["Honda Click 160", 400, 2250, 8000],
      ["Yamaha Filano", 400, 2250, 8000],
      ["Honda PCX 150", 550, 3050, 10500],
      ["Honda PCX 160", 650, 3950, 12500],
      ["Honda ADV 160", 650, 3950, 12500],
      ["Honda Forza 300", 750, 4450, 15500],
      ["Honda Forza 350", 1050, 7150, 22500]
    ] },
    N8: { a: 10, facts: ['pt.dep.N8', 'pt.x.N8'], bikes: [
      ["Honda Click 125", 0, 1900, 3900],
      ["Honda PCX 160", 0, 2900, 6900],
      ["Honda ADV 160", 0, 2900, 6900],
      ["Yamaha XMAX", 0, 3900, 8900]
    ] },
    N9: { a: 3, h: '10:00-18:00', facts: ['pt.dep.N9', 'pt.del.N9', 'pt.x.N9'], bikes: [] },
    N10: { a: 5, facts: ['pt.dep.N10', 'pt.x.N10'], bikes: [
      ["Honda PCX (2023-24)", 0, 0, 7000],
      ["Honda PCX (2025-26)", 0, 0, 9000]
    ] },
    // N11: цены с сайта самого проката на 29.11.2026: сутки, неделя = ставка «1 week» x 7, месяц. Залог из письменных условий
    // цены N11 с yobike.asia, сверено 04.12.2026: прокат 25.11 «Актуальные цены и модели можно посмотреть на нашем сайте», цены из чата 13.11 (ADV 160 8 400, Click 160 6 000 и др.) старше и не ставятся
    N11: { a: 5, h: '09:00-19:00', facts: ['pt.dep.N11', 'pt.del.N11', 'pt.x.N11'], bikes: [
      ["Honda Scoopy", 400, 2303, 5400, 3000],
      ["Yamaha Fazzio", 400, 2303, 5400, 3000],
      ["Yamaha Fino", 400, 2303, 5400, 3000],
      ["Honda Click 125", 500, 2597, 6200, 3000],
      ["Honda Lead", 500, 2597, 6200, 3000],
      ["Yamaha Filano", 500, 2597, 6200, 3000],
      ["Honda Click 160", 600, 3080, 7200, 3000],
      ["Honda ADV 160", 700, 3850, 9000, 3000],
      ["Honda PCX 160", 700, 3850, 9000, 3000],
      ["Yamaha NMAX", 700, 3850, 9000, 3000],
      ["Honda ADV 350", 1200, 6650, 15500, 5000],
      ["Honda Forza 350", 1200, 6650, 15500, 5000],
      ["Yamaha XMAX", 1200, 6650, 15500, 5000],
      ["Honda CL300", 1000, 5600, 12600, 0, 1],
      ["Honda CBR500R", 1500, 7700, 16800, 0, 1],
      ["Toyota Vios", 1400, 7000, 19800, 10000, 2],
      ["Mazda 2", 1500, 8400, 21000, 10000, 2],
      ["Toyota Yaris", 1500, 8400, 21000, 10000, 2],
      ["Toyota Yaris Ativ", 1600, 9100, 22500, 10000, 2],
      ["Toyota Veloz", 2000, 11200, 30000, 10000, 2],
      ["Toyota Yaris Cross", 2000, 11200, 30000, 10000, 2]
    ] },
    N12: { a: 4, h: '09:00-21:00', facts: ['pt.dep.N12', 'pt.x.N12'], bikes: [
      ["Honda Click 125", 300, 0, 5500],
      ["Honda Click 160", 400],
      ["Honda PCX 160", 450],
      ["Yamaha NMAX", 450],
      ["Honda ADV 160", 500, 0, 8000],
      ["350 cc", 800, 0, 12000, 0, 0, 15000]
    ] },
    // N14: месяц с 06.12 по прайсу 10:57 «ADV160/8000monthy ADV350/15000monthy PCX160/7000monthy Glandfilano/5000monthy», 10:58 «We are agree and confirm»; Click 160 в новом списке не назван - прежняя цена оставлена
    N14: { a: 7, h: '08:00-17:30', facts: ['pt.dep.N14', 'pt.del.N14'], bikes: [
      ["Honda Click 160", 350, 0, 5500, 3000],
      ["Honda PCX 160", 500, 0, 7000, 4000],
      ["Honda ADV 160", 500, 0, 8000, 3000],
      ["Honda ADV 350", 800, 0, 15000, 5000],
      ["Yamaha Filano", 0, 0, 5000]
    ] },
    N15: { nw: 1, a: 10, facts: ['pt.x.N15'], bikes: [] },
    N16: { a: 9, facts: ['pt.dep.N16', 'pt.x.N16'], bikes: [] },
    N18: { a: 2, c: [2], facts: ['pt.del.N18', 'pt.x.N18'], bikes: [] },
    N19: { a: 6, h: '06:00-20:00', facts: ['pt.del.N19', 'pt.x.N19'], bikes: [
      ["Ford Everest", 2500, 0, 52000, 10000, 2],
      ["Ford Ranger", 2200, 0, 43000, 10000, 2],
      ["Mazda 2", 1000, 0, 22000, 5000, 2],
      ["Mitsubishi Attrage", 900, 0, 20000, 5000, 2]
    ] },
    N20: { a: 10, h: '08:00-20:00', facts: ['pt.dep.N20', 'pt.del.N20', 'pt.x.N20'], bikes: [
      ["Toyota Yaris Ativ", 1490, 8900, 20900, 5000, 2],
      ["Honda City Turbo", 1590, 9500, 21900, 5000, 2],
      ["Toyota Yaris Cross", 2190, 13500, 28300, 5000, 2],
      ["Jaecoo J5 EV", 1790, 10900, 36500, 5000, 2],
      ["Chery V23 EV", 2090, 13500, 44400, 5000, 2],
      ["Deepal S05 Max EV", 2490, 15500, 44300, 5000, 2]
    ] },
    N21: { a: 9, facts: ['pt.dep.N21', 'pt.del.N21'], bikes: [
      ["Honda PCX 160", 400, 2000, 6000, 3000, 0],
      ["Yamaha NMAX 155", 400, 2000, 6000, 3000, 0],
      ["Yamaha Aerox 155", 0, 1500, 4000, 3000, 0],
      ["Honda Click 125", 250, 1000, 3000, 3000, 0],
      ["Toyota Vios", 800, 5000, 17000, 5000, 2],
      ["Toyota Yaris Ativ", 800, 5000, 18000, 5000, 2],
      ["Toyota Veloz", 1500, 9000, 30000, 5000, 2],
      ["Isuzu MU-X", 1800, 13000, 40000, 5000, 2]
    ] },
    // N22 цены по табличке 26.11, N23 по прайсу 02.12: цены 13.11 давались Дмитрию как клиенту и старше, не ставятся
    N22: { a: 5, h: '08:00-00:00', facts: ['pt.del.N22', 'pt.x.N22'], bikes: [
      ["Honda Click 125", 400, 2450, 7500, 3000, 0],
      ["Honda Giorno 125", 400, 2450, 7500, 3000, 0],
      ["Honda Click 160", 450, 2800, 9000, 3000, 0],
      ["Honda PCX 160", 550, 3500, 12000, 5000, 0],
      ["Honda ADV 160", 650, 4200, 15000, 5000, 0],
      ["Honda Forza 350", 1200, 7000, 24000, 10000, 0],
      ["Honda CBR650", 1500, 8400, 27000, 10000, 1]
    ] },
    N23: { a: 5, h: '09:00-19:00', facts: ['pt.dep.N23', 'pt.x.N23'], bikes: [
      ["Yamaha Aerox 155", 870, 3360, 7900, 3000, 0],
      ["Honda Click 160", 795, 3360, 9000, 3000, 0],
      ["Honda Click 125", 630, 2590, 6500, 3000, 0],
      ["Yamaha Grand Filano 125", 720, 2940, 7500, 3000, 0],
      ["Honda Scoopy 110", 630, 2590, 6500, 3000, 0],
      ["Yamaha NMAX 155 New", 945, 4060, 10500, 3000, 0],
      ["Honda ADV 160", 945, 4060, 10500, 3000, 0],
      ["Honda PCX 160", 945, 4060, 10500, 3000, 0],
      ["Yamaha NMAX 155", 870, 3360, 9000, 3000, 0],
      ["Honda Forza 350", 1575, 6300, 20500, 7000, 0],
      ["Yamaha XMAX 300", 1710, 7000, 22000, 7000, 0],
      ["Honda ADV 350", 1860, 7700, 23500, 7000, 0],
      ["Honda CRF 300", 2205, 8960, 23500, 7000, 1],
      ["Honda ADV 750", 4200, 17640, 56500, 15000, 1]
    ] },
    N24: { a: 10, h: '10:00-19:00', facts: ['pt.dep.N24', 'pt.del.N24', 'pt.x.N24'], bikes: [
      ["Yamaha MT-03", 1650, 8050, 0, 0, 1],
      ["Honda CB500X", 2100, 10500, 0, 0, 1],
      ["Kawasaki Ninja ZX-25R", 2100, 10500, 0, 0, 1],
      ["Honda Rebel 500", 2200, 10850, 0, 0, 1],
      ["Triumph Scrambler 400 X", 2200, 10850, 0, 0, 1],
      ["Triumph Speed 400", 2200, 10850, 0, 0, 1],
      ["Kawasaki Vulcan S", 2750, 13650, 0, 0, 1],
      ["Suzuki V-Strom 650", 2750, 13650, 0, 0, 1],
      ["Yamaha MT-07", 2950, 14700, 0, 0, 1],
      ["Honda CB650R", 3200, 15750, 0, 0, 1],
      ["Honda NC750X", 3200, 15750, 0, 0, 1],
      ["Yamaha R7", 3200, 15750, 0, 0, 1],
      ["Royal Enfield Shotgun 650", 3250, 15750, 0, 0, 1],
      ["Triumph Daytona 660", 3300, 16100, 0, 0, 1],
      ["Honda CB650R E-Clutch", 3400, 16450, 0, 0, 1],
      ["Triumph Trident 660", 3400, 16450, 0, 0, 1],
      ["Ducati Scrambler 800", 3500, 17500, 0, 0, 1],
      ["Honda X-ADV 750", 3500, 17500, 0, 0, 1],
      ["Kawasaki Z900", 3500, 17500, 0, 0, 1],
      ["Kawasaki ZX-4R", 3500, 17500, 0, 0, 1],
      ["Harley-Davidson Nightster RH975", 3850, 21350, 0, 0, 1],
      ["Honda CBR650R E-Clutch", 4000, 19600, 0, 0, 1],
      ["Ducati Monster 937 Plus", 4300, 19600, 0, 0, 1],
      ["Kawasaki ZX-6R", 4300, 23800, 0, 0, 1],
      ["Yamaha MT-09", 4300, 21350, 0, 0, 1],
      ["Yamaha YZF-R6", 4300, 21350, 0, 0, 1],
      ["Ducati Monster 937 SP", 4400, 19950, 0, 0, 1],
      ["Triumph Street Triple 765 Moto2 Edition", 4400, 19950, 0, 0, 1],
      ["Yamaha MT-09 Y-AMT", 4400, 21700, 0, 0, 1],
      ["Yamaha MT-09 SP", 4950, 24150, 0, 0, 1],
      ["Yamaha YZF-R9", 4950, 27650, 0, 0, 1],
      ["Harley-Davidson Sportster S", 5300, 29050, 0, 0, 1],
      ["Ducati Streetfighter V2", 5400, 30100, 0, 0, 1],
      ["Triumph Bonneville Bobber 1200", 5400, 29400, 0, 0, 1],
      ["Ducati Hypermotard 950 RVE", 5500, 30100, 0, 0, 1],
      ["Yamaha Tracer 9 GT+ Y-AMT", 6050, 33250, 0, 0, 1],
      ["BMW F 900 XR", 6600, 36050, 0, 0, 1],
      ["BMW R 1300 GS", 8700, 47250, 0, 0, 1],
      ["BMW S1000RR", 8700, 48650, 0, 0, 1],
      ["Ducati Streetfighter V4 S", 8700, 48650, 0, 0, 1],
      ["Ducati XDiavel", 8700, 47250, 0, 0, 1],
      ["Triumph Speed Triple 1200 RR-R", 8700, 48650, 0, 0, 1],
      ["Harley-Davidson Breakout 117", 9000, 49350, 0, 0, 1],
      ["Harley-Davidson Fat Boy 114", 9000, 49350, 0, 0, 1],
      ["Audi A5 40 TFSI", 8800, 43050, 0, 0, 2],
      ["BMW 330e", 8800, 43050, 0, 0, 2],
      ["MINI Cooper S Convertible", 13200, 64750, 0, 0, 2],
      ["BMW 530e", 16500, 80850, 0, 0, 2],
      ["Mercedes-Benz GLC 300e 4MATIC", 16500, 80850, 0, 0, 2],
      ["BMW X3 xDrive20d", 17600, 86100, 0, 0, 2],
      ["BMW Z4 sDrive30i", 17600, 86100, 0, 0, 2],
      ["BMW 430i Convertible", 18700, 91700, 0, 0, 2],
      ["Mercedes-Benz GLC 350e 4MATIC", 18700, 91700, 0, 0, 2],
      ["Mercedes-Benz GLE 53 AMG", 20900, 102550, 0, 0, 2],
      ["Porsche 718 Boxster", 20900, 102550, 0, 0, 2],
      ["BMW X6 xDrive40i", 22000, 107800, 0, 0, 2],
      ["BMW X6 xDrive40i M Sport", 23100, 113050, 0, 0, 2],
      ["BMW i7 xDrive60", 23100, 113050, 0, 0, 2]
    ] },
    // 05.12.2026: N26 Delivery Motorbike - прайс картинкой 26.11 (переписки/img/31-1.png), месяц «PCX 150cc to 5000», «NMAX 155cc to 7000», «XMAX 300cc to 11000» понят как цена (to = франц. «à»)
    N26: { a: 2, h: '08:00-20:00', facts: ['pt.dep.N26', 'pt.del.N26', 'pt.x.N26'], bikes: [
      ["Honda Click 125", 250, 0, 0, 3000, 0],
      ["Honda Scoopy", 250, 0, 0, 3000, 0],
      ["Yamaha Fino", 250, 0, 0, 3000, 0],
      ["Honda Zoomer-X", 250, 0, 0, 3000, 0],
      ["Honda PCX 150", 300, 0, 5000, 3000, 0],
      ["Honda PCX 160", 320, 0, 0, 3000, 0],
      ["Yamaha NMAX 155", 350, 0, 7000, 3000, 0],
      ["Yamaha NMAX 155 New", 400, 0, 0, 3000, 0],
      ["Honda Click 160 (2026)", 400, 0, 4500, 3000, 0],
      ["Honda ADV 160", 580, 0, 0, 5000, 0],
      ["Honda Forza 300", 650, 0, 10000, 5000, 0],
      ["Yamaha XMAX 300", 700, 0, 11000, 5000, 0],
      ["Honda ADV 350", 800, 0, 27000, 10000, 0, [1100, 0, 0]],
      ["Yamaha TMAX 560", 2200, 0, 45000, 0, 0],
      ["Honda X-ADV 750", 2200, 0, 45000, 0, 1]
    ] },
    // N27 Me khwamsook: цены из deals.tsv («PCX150 400/2500, 10 дн 3400, 15 дн 4500, месяц 7500; залог 5000»), в выгрузке переписки их нет
    N27: { a: 9, facts: ['pt.dep.N27', 'pt.x.N27'], bikes: [
      ["Honda PCX 150", 400, 2500, 7500, 5000, 0]
    ] },
    // N28 Apartel: карточки-прайсы 02.12 13:39 (переписки/img/o22-1..6.png), сутки = цена 1-3 дня, неделя = 7 x цена 7-11, месяц = цена 30 дней; цены 13.11 (как клиенту) не ставим
    N28: { a: 5, facts: ['pt.dep.N28', 'pt.x.N28'], bikes: [
      ["Honda Scoopy 110 (2026)", 450, 2100, 5000, 0, 0],
      ["Yamaha Grand Filano 125", 350, 1750, 7000, 0, 0],
      ["Honda Click 160", 400, 2240, 6000, 0, 0],
      ["Yamaha NMAX (old)", 400, 2240, 6000, 0, 0],
      ["Yamaha NMAX 155 (2022-2024)", 500, 2450, 6500, 0, 0],
      ["Yamaha XMAX (2026)", 1000, 5600, 18000, 0, 0],
      // 05.12 13:46 две недостающие карточки: PCX 160 2022-2024 500/400/350/300/250, 30 дней 6 500; ADV 160 NEW 2026 600/550/450/400/350, 30 дней 9 000
      ["Honda PCX 160 (2022-2024)", 500, 2450, 6500, 0, 0],
      ["Honda ADV 160 (2026)", 600, 3150, 9000, 0, 0]
    ] },
    // N29 The QG: цены на theqgphuket.com считаются по датам и сезону, дословной цены на срок нет - по запросу
    N29: { a: 2, facts: ['pt.x.N29'], bikes: [] },
    // N30 Gina Scooter Rental: прайс-табличка 27.11 21:45 (переписки/img/n329-1.png), «HIGH SEASON PRICE LIST 1 November to 30 April», сутки по сроку 3-7/8-14/15-21/22-31 дн; сутки и неделя = цена 3-7 (x7), месяц = 30 x цена 22-31; залог 05.12 11:33-11:34; точка Google Карты, телефон совпадает с чатом
    N30: { a: 7, h: '09:00-18:00', facts: ['pt.dep.N30', 'pt.x.N30'], bikes: [
      ["Honda Click 160", 300, 2100, 6000, 3000, 0],
      ["Honda PCX 160", 400, 2800, 8100, 3000, 0],
      ["Honda ADV 160", 400, 2800, 8100, 3000, 0],
      ["Honda Forza 350", 1000, 7000, 18000, 3000, 0],
      ["Honda ADV 350", 1000, 7000, 18000, 3000, 0],
      ["Honda X-ADV 750", 3000, 21000, 66000, 0, 1],
      ["Yamaha TMAX 560", 3000, 21000, 66000, 0, 0]
    ] },
    // N31 Dao Motorbike Rental: цены 05.12 01:07-01:23 (Click 125 2026 и Lead 2025 одинаково, второй Lead 2024 по 05.12 12:20), залог 2 000; точка = ссылка проката 05.12 12:21 (карточка Google, телефон совпадает); часов и доставки нет
    N31: { a: 10, facts: ['pt.dep.N31', 'pt.x.N31'], bikes: [
      ["Honda Click 125 (2026)", 400, 1800, 4600, 2000, 0],
      ["Honda Lead (2025)", 400, 1800, 4600, 2000, 0],
      ["Honda Lead (2024)", 400, 1700, 4500, 2000, 0]
    ] },
    // N32 F&H scooter and motorbike rental: «Ok.» 02.12 14:30, 10% переводом 02.12 15:50; прайс 27.11 есть только пересказом в bot-log-25.tsv, дословной выгрузки нет - по запросу; точка Google Карты по скриншоту проката 05.12 12:07, телефон совпадает
    N32: { a: 3, facts: ['pt.x.N32'], bikes: [] },
    // N33 Phuket Airport Motorbike / World Rent A Car: письменное Agree 02.12 ~11:15; точка от проката 05.12 16:12 = карточка Google World Rent A Car Co., Ltd., телефон совпадает; цены по прайсу 04.12 12:58; часов, доставки и способа 10% нет
    N33: { a: 6, facts: ['pt.x.N33'], bikes: [
      // прайс 04.12 12:58 картинкой (переписан ботом с экрана 05.12): «DAY … THB», «10 DAY+ CALL THB»; недели и месяца нет
      ["Honda Wave 110i", 200],
      ["Honda Click 125", 250],
      ["Honda PCX 150", 250],
      ["Honda Click 160", 350],
      ["Honda ADV 160", 500],
      ["Yamaha XMAX 300", 850],
      ["Honda ADV 350", 1000],
      ["Honda Forza 350", 1000]
    ] },
    N25: { a: 10, h: '08:00-22:00', c: [2], facts: ['pt.del.N25', 'pt.x.N25'], bikes: [] },
    N17: { a: 3, h: '10:00-19:00', facts: ['pt.dep.N17', 'pt.del.N17', 'pt.x.N17'], bikes: [
      ["Yamaha NMAX", 471, 3102, 8295],
      ["Yamaha NMAX New", 555, 3655, 9230],
      ["Honda ADV 160", 587, 3862, 9345],
      ["Honda Forza 300", 725, 4767, 14128],
      ["Yamaha XMAX 300", 830, 5458, 16175],
      ["Yamaha XMAX 300 New", 986, 6488, 19226],
      ["Honda ADV 350", 1048, 6895, 20434],
      ["Yamaha XSR155", 558, 3669, 9200, 0, 1],
      ["Honda CB300R", 841, 5240, 13877, 0, 1],
      ["Yamaha MT-03", 1030, 6417, 16996, 0, 1],
      ["Kawasaki Ninja 400", 1120, 6980, 18486, 0, 1],
      ["Honda CB650R", 1699, 10584, 25484, 20000, 1],
      ["Honda CBR650R", 1699, 10584, 25484, 20000, 1],
      ["Kawasaki Vulcan S", 1699, 10584, 25484, 20000, 1]
    ] }
  };
  var PORDER = ['N6', 'N1', 'N3', 'N4', 'N2', 'N5', 'N14', 'N12', 'N11', 'N10', 'N8', 'N7', 'N17', 'N19', 'N20', 'N21', 'N22', 'N23', 'N24', 'N9', 'N15', 'N16', 'N18', 'N25', 'N26', 'N27', 'N28', 'N29', 'N30', 'N31', 'N32', 'N33'];
  var LOCALE = { ru: 'ru-RU', en: 'en-GB', de: 'de-DE', fr: 'fr-FR', zh: 'zh-CN' };

  var lang = document.documentElement.getAttribute('data-lang');
  if (CODES.indexOf(lang) < 0) lang = 'en';

  var PR = window.FB_PRICE;
  var DURS = [3, 7, 14, 30, 60, 90];
  var S = {
    dur: null, from: '', to: '', area: '', sort: 'asc', point: '',
    cc: {}, two: false, abs: false, rs: false
  };
  var R = { bike: null, picks: false, what: 0, exp: null, pb: null };
  // Подборка из карточек (лайки) живёт только в браузере посетителя
  S.picks = [];
  try {
    var sp = JSON.parse(localStorage.getItem('fb-picks') || '[]');
    if (Array.isArray(sp)) S.picks = sp.filter(function (id) { return BIKES.some(function (b) { return b.id === id; }); });
  } catch (e) {}
  var D = { i: 0, key: '' };

  function $(id) { return document.getElementById(id); }
  function byId(id) { return BIKES.filter(function (b) { return b.id === id; })[0]; }
  function t(k, lg) {
    lg = lg || lang;
    var v = L[lg] && L[lg][k];
    if (v == null || v === '') v = (L.en[k] != null && lg !== 'ru') ? L.en[k] : L.ru[k];
    return v == null ? '' : v;
  }
  function f(k, vars, lg) {
    var s = t(k, lg);
    for (var x in vars) s = s.split('{' + x + '}').join(vars[x]);
    return s;
  }
  function money(n, lg) {
    lg = lg || lang;
    if (lg === 'en' || lg === 'zh') return '฿' + n.toLocaleString('en-US');
    if (lg === 'de') return n.toLocaleString('de-DE') + '\u00a0฿';
    return n.toLocaleString('ru-RU').replace(/[\s\u202f]/g, '\u00a0') + '\u00a0฿';
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function icon(id) { return '<svg aria-hidden="true"><use href="#' + id + '"/></svg>'; }
  // ---------- цвета моделей ----------
  // Палитра: цвета, в которых модель снята у прокатов-партнёров. Выбор цвета меняет фото и уходит в заявку как пожелание: наличие цвета проверяем до брони
  // Основной каталог: семейство -> [[цвет, файл]]. Файл = id байка (img/<id>.webp, первый кадр его галереи) или c/<имя> (img/c/<имя>.webp, 800x800)
  // Файлы c/... и x/...-<цвет> готовит site/tools/make-color-photos.py
  var CM = {
    'scoopy-110': [['black', 'scoopy-110cc-standard'], ['cream', 'c/honda-scoopy-cream']],
    'click-125': [['red', 'click-125cc-standard'], ['white', 'c/honda-click-125-white']],
    'click-160': [['black', 'click-160cc-standard'], ['grey', 'click-160cc-abs'], ['green', 'click-160cc-abs-new-gen']],
    'pcx-160': [['white', 'pcx-160cc-standard'], ['red', 'pcx-160cc-abs'], ['dgrey', 'pcx-160cc-roadsync'], ['silver', 'c/honda-pcx-160-silver']],
    'adv-160': [['green', 'adv-160cc-abs'], ['blue', 'adv-160cc-roadsync'], ['grey', 'c/honda-adv-160-grey']],
    'forza-350': [['black', 'forza-350cc-abs'], ['white', 'forza-350cc-roadsync'], ['red', 'c/honda-forza-350-red'], ['grey', 'c/honda-forza-350-grey']],
    'adv-350': [['silver', 'adv-350cc-abs'], ['blue', 'adv-350cc-roadsync'], ['red', 'c/honda-adv-350-red'], ['black', 'c/honda-adv-350-black'], ['white', 'c/honda-adv-350-white']]
  };
  // «Другие модели»: ключ фото -> [[цвет, хвост имени файла]]: img/x/<ключ>[-<хвост>].webp
  var CX = {
    'yamaha-nmax': [['teal', ''], ['white', 'white'], ['grey', 'grey']],
    'yamaha-xmax': [['red', ''], ['white', 'white'], ['grey', 'grey']],
    'yamaha-fazzio': [['turquoise', ''], ['white', 'white']],
    'honda-lead': [['white', ''], ['black', 'black']],
    'harley-davidson-sportster': [['green', ''], ['red', 'red']]
  };
  // Снимки со свободной лицензией с Wikimedia Commons (у прокатов чистого фото модели нет): файл -> [автор, лицензия, страница снимка]
  var XCR = {
    'bmw-x3-xdrive20d': ["Alexander Migl", "CC BY-SA 4.0", "File:BMW_G45_20_DSC_7119.jpg"],
    'chery-v23-ev': ["JustAnotherCarDesigner", "CC0", "File:ICar_V23_003.jpg"],
    'deepal-s05-max-ev': ["KitsuneDP", "CC0", "File:Deepal_S05_004.jpg"],
    'honda-cbr650': ["Chanokchon", "CC BY-SA 4.0", "File:2023_Honda_CBR650R_Standard.jpg"],
    'honda-cbr650r': ["Chanokchon", "CC BY-SA 4.0", "File:2023_Honda_CBR650R_Standard.jpg"],
    'honda-city-turbo': ["Thitichai R", "CC BY-SA 4.0", "File:Honda_City_SV_2020.jpg"],
    'honda-zoomer-x': ["Supportasiaster", "CC BY-SA 3.0", "File:Honda_Zoomer_X.JPG"],
    'honda-crf-300': ["Chanokchon", "CC BY-SA 4.0", "File:2022_Honda_CRF300L.jpg"],
    'isuzu-mu-x': ["LuvsMG481", "CC BY-SA 4.0", "File:2022_Isuzu_MU-X_LSU_front.jpg"],
    'jaecoo-j5-ev': ["iMoD Official", "CC BY 3.0", "File:2025_Jaecoo_5_EV_Max_(Thailand)_front_view.png"],
    'kawasaki-ninja-zx-25r': ["Tokumeigakarinoaoshima", "CC BY-SA 4.0", "File:Kawasaki_Ninja_ZX-25R_mid-year_2021.jpg"],
    'mitsubishi-attrage': ["AIMHO'S REBELLION 8490s", "CC BY-SA 4.0", "File:2021_Mitsubishi_Attrage_1.2L_GLX_Advance_Edition_bodykit_grey_front_view.jpg"],
    'yamaha-grand-filano-125': ["Chanokchon", "CC BY-SA 4.0", "File:2022_Yamaha_Grand_Filano_Hybrid_Connected_ABS.jpg"],
    'ducati-streetfighter-v2': ["Mdv042", "CC BY-SA 4.0", "File:2022_Ducati_Streetfighter_V2.jpg"],
    'honda-cb300r': ["Chanokchon", "CC BY-SA 4.0", "File:2022_Honda_CB300R.png"],
    'honda-cbr500r': ["Hondianer", "CC BY-SA 4.0", "File:CBR500R_PC70.jpg"],
    'honda-cl300': ["Chanokchon", "CC BY-SA 4.0", "File:2023_Honda_CL300.jpg"],
    'honda-lead': ["Chanokchon", "CC BY-SA 4.0", "File:2024_Honda_Lead_125.jpg"],
    'honda-lead-black': ["Chanokchon", "CC BY-SA 4.0", "File:2026_Honda_Lead_125_ABS.jpg"],
    'honda-rebel-1100': ["Chanokchon", "CC BY-SA 4.0", "File:2021_Honda_Rebel_1100_MT.jpg"],
    'kawasaki-ninja-400': ["Mr.choppers", "CC BY-SA 4.0", "File:Kawasaki_Ninja_400_KRT_Edition_(facelift_model)_right_side.jpg"],
    'kawasaki-zx-4r': ["Oq10pass", "CC0", "File:Kawasaki_Ninja_ZX-4R_SE_%2726_(1).jpg"],
    'yamaha-fazzio': ["Chanokchon", "CC BY-SA 4.0", "File:2022_Yamaha_Fazzio_Standard.png"],
    'yamaha-fazzio-white': ["Chanokchon", "CC BY-SA 4.0", "File:2022_Yamaha_Fazzio_Smart_Key.png"],
    'yamaha-fino': ["Fadlullah Baso", "CC BY-SA 4.0", "File:Fino_Yamaha_125.jpg"],
    'yamaha-mt-03': ["PekePON", "CC BY-SA 4.0", "File:YAMAHA_MT-03_at_the_Tokyo_Motor_Show_2015.jpg"],
    'yamaha-mt-09': ["Chanokchon", "CC BY-SA 4.0", "File:2024_Yamaha_MT-09.jpg"],
    'yamaha-nmax-grey': ["Chanokchon", "CC BY-SA 4.0", "File:2025_Yamaha_NMAX_155_Tech_MAX.jpg"],
    'yamaha-nmax-white': ["Chanokchon", "CC BY-SA 4.0", "File:2025_Yamaha_NMAX_155_Standard.jpg"],
    'yamaha-xmax-grey': ["Chanokchon", "CC BY-SA 4.0", "File:2024_Yamaha_XMAX_300_Tech_MAX.jpg"],
    'yamaha-xsr155': ["Bonel14", "CC BY-SA 4.0", "File:Yamaha_XSR_155.jpg"],
    'yamaha-tmax-560': ["Corvettec6r", "CC BY 4.0", "File:2025_Yamaha_TMAX_560.jpg"],
    'honda-wave-110i': ["Chanokchon", "CC BY-SA 4.0", "File:2022_Honda_Wave_110i_(Alloy).png"],
  };
  var LIC = { 'CC BY-SA 4.0': 'by-sa/4.0/', 'CC BY-SA 3.0': 'by-sa/3.0/', 'CC BY 4.0': 'by/4.0/', 'CC0': 'publicdomain/zero/1.0/' };
  // Выбор посетителя: ключ (id байка или x:<ключ фото>) -> номер цвета. Ключ появляется только после клика по цвету
  var CSEL = {};
  function cn(c, lg) { return (t('col.n', lg) || {})[c] || c; }
  function bCols(b) {
    var l = CM[b.id.replace(/cc-.*$/, '')]; if (!l) return null;
    return l.filter(function (e) { return e[1] === b.id; }).concat(l.filter(function (e) { return e[1] !== b.id; }));
  }
  function bCol(b) { var l = bCols(b); return l ? l[CSEL[b.id] || 0] : null; }
  function bImg(b) { var c = bCol(b); return 'img/' + (c ? c[1] : b.id) + '.webp'; }
  // Цвет названо явно: только тогда он попадает в заявку
  function bColPicked(b, lg) { return b.id in CSEL ? cn(bCol(b)[0], lg) : ''; }
  function xFile(ph) { var l = CX[ph], c = l && l[CSEL['x:' + ph] || 0]; return c && c[1] ? ph + '-' + c[1] : ph; }
  function xColPicked(ph, lg) { return ph && ('x:' + ph) in CSEL ? cn(CX[ph][CSEL['x:' + ph]][0], lg) : ''; }
  function swHTML(key, list, sel) {
    return '<div class="clr" role="radiogroup" aria-label="' + esc(t('col.l')) + '">' + icon('i-palette') + list.map(function (c, i) {
      return '<button type="button" class="clr__b clr__b--' + c[0] + '" role="radio" aria-checked="' + (i === sel) + '" data-col="' + esc(key) + ':' + i + '" title="' + esc(cn(c[0])) + '" aria-label="' + esc(t('col.l') + ': ' + cn(c[0])) + '"></button>';
    }).join('') + '</div>';
  }
  function xCredit(file) {
    var c = XCR[file]; if (!c) return esc(t('xt.photo'));
    return esc(t('xt.ex')) + ': <a href="https://commons.wikimedia.org/wiki/' + encodeURI(c[2]) + '" target="_blank" rel="noopener">' + esc(c[0]) + ', Wikimedia Commons</a>, ' +
      '<a href="https://creativecommons.org/' + (c[1] === 'CC0' ? '' : 'licenses/') + LIC[c[1]] + '" target="_blank" rel="noopener">' + esc(c[1]) + '</a>. ' + esc(t('xt.exN'));
  }

  function isoToday() {
    var d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 10);
  }

  // ---------- dates / tariff ----------
  function days() {
    if (!S.from || !S.to) return null;
    var n = Math.round((new Date(S.to + 'T12:00:00') - new Date(S.from + 'T12:00:00')) / 864e5);
    return n > 0 ? Math.min(n, PR.MAX) : null;
  }
  // Срок для расчёта: даты важнее выбранного чипа
  function term() { return days() || S.dur || null; }
  function startIso() { return S.from && days() ? S.from : isoToday(); }
  function season() { return PR.seasonOf(startIso()); }
  // Что показать по байку: без срока - «от» по ставке 3+ месяцев текущего сезона, со сроком - сумма как в калькуляторе проката
  function price(b) {
    var n = term();
    if (!n) {
      // Ставка 3+ месяцев за сутки: в высокий сезон m/30, в низкий прокат округляет вверх
      var m = b[season()][5], sd = season() === 'h' ? Math.round(m / 30) : Math.ceil(m / 30);
      return { from: true, total: m, perDay: sd, n: 0 };
    }
    var q = PR.quote(b, n, startIso()); q.n = n; return q;
  }
  function durLabel(n, lg) {
    var k = { 7: 'dur.w1', 14: 'dur.w2', 30: 'dur.m1', 60: 'dur.m2', 90: 'dur.m3' }[n];
    return k ? t(k, lg) : daysText(n, lg);
  }
  function priceMain(q) {
    return q.from
      ? { b: f('price.from', { p: money(q.perDay) }), s: t('suf.3') }
      : { b: money(q.perDay), s: t('suf.0') };
  }
  function priceSubs(q) {
    var out = [];
    if (q.from) return out;
    if (q.n > 1) out.push('<p class="card__sub">' + esc(f('calc.total', { p: money(q.total), d: daysText(q.n) })) + '</p>');
    if (q.save >= 5) out.push('<p class="save">' + esc(f('calc.save', { n: q.save })) + '</p>');
    if (q.cap) out.push('<p class="card__sub card__cap">' + esc(t('calc.cap' + q.cap)) + '</p>');
    return out;
  }
  function daysText(n, lg) {
    lg = lg || lang;
    var cat = 'many';
    try { cat = new Intl.PluralRules(LOCALE[lg]).select(n); } catch (e) {}
    var k = cat === 'one' ? 'days.one' : cat === 'few' ? 'days.few' : 'days.many';
    return f(k, { n: n }, lg);
  }
  function fmtShort(v) {
    var d = new Date(v + 'T12:00:00');
    return d.toLocaleDateString(LOCALE[lang], { day: 'numeric', month: 'short' });
  }
  function fmtMsgDate(v, ml) {
    if (!v) return '?';
    var d = new Date(v + 'T12:00:00');
    return ml === 'ru'
      ? d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' })
      : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  // ---------- flags ----------
  function star(cx, cy, r, rot) {
    var pts = [];
    for (var i = 0; i < 10; i++) {
      var a = (rot || 0) + Math.PI / 5 * i - Math.PI / 2, rr = i % 2 ? r * 0.382 : r;
      pts.push((cx + rr * Math.cos(a)).toFixed(2) + ',' + (cy + rr * Math.sin(a)).toFixed(2));
    }
    return '<polygon fill="#ffde00" points="' + pts.join(' ') + '"/>';
  }
  function flag(code) {
    var b = '<svg viewBox="0 0 30 20" preserveAspectRatio="none" aria-hidden="true">';
    if (code === 'ru') b += '<rect width="30" height="20" fill="#fff"/><rect y="6.67" width="30" height="6.67" fill="#0039a6"/><rect y="13.33" width="30" height="6.67" fill="#d52b1e"/>';
    else if (code === 'de') b += '<rect width="30" height="20" fill="#000"/><rect y="6.67" width="30" height="6.67" fill="#dd0000"/><rect y="13.33" width="30" height="6.67" fill="#ffce00"/>';
    else if (code === 'fr') b += '<rect width="30" height="20" fill="#fff"/><rect width="10" height="20" fill="#0055a4"/><rect x="20" width="10" height="20" fill="#ef4135"/>';
    else if (code === 'zh') b += '<rect width="30" height="20" fill="#de2910"/>' + star(5, 5, 3) + star(10, 2, 1, .4) + star(12, 4, 1, .9) + star(12, 7, 1, 0) + star(10, 9, 1, .4);
    else b += '<rect width="30" height="20" fill="#012169"/><path d="M0 0l30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0l30 20M30 0L0 20" stroke="#c8102e" stroke-width="1.6"/><path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="6"/><path d="M15 0v20M0 10h30" stroke="#c8102e" stroke-width="3.4"/>';
    return b + '</svg>';
  }

  // ---------- language ----------
  function renderLangMenu() {
    $('langFlag').innerHTML = flag(lang);
    $('langCode').textContent = lang.toUpperCase();
    $('langMenu').innerHTML = LANGS.map(function (x) {
      return '<li><button type="button" data-lang="' + x.code + '" lang="' + x.code + '" aria-current="' + (x.code === lang) + '">' +
        '<span class="flag">' + flag(x.code) + '</span><span>' + x.name + '</span><span class="lang__mc">' + x.code.toUpperCase() + '</span></button></li>';
    }).join('');
  }
  function toggleLang(open) {
    var btn = $('langBtn'), menu = $('langMenu');
    menu.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    if (open) {
      var cur = menu.querySelector('[aria-current="true"]') || menu.querySelector('button');
      cur.focus();
    }
  }
  function setLang(code) {
    lang = code;
    try { localStorage.setItem('fb-lang', code); } catch (e) {}
    try { var u = new URL(location.href); u.searchParams.set('lang', code); history.replaceState(null, '', u); } catch (e) {}
    applyLang();
  }
  function applyLang() {
    var html = document.documentElement;
    html.lang = lang === 'zh' ? 'zh-Hans' : lang;
    html.setAttribute('data-lang', lang);
    document.title = t('meta.title');
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', t('meta.desc'));
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(',').forEach(function (pair) {
        var p = pair.split(':'); el.setAttribute(p[0], t(p[1]));
      });
    });
    $('ftReply').hidden = !L[lang]['foot.reply'];
    // RU: главная кнопка Telegram, остальные языки: WhatsApp
    var send = $('reqSend'), tg = $('sendTg'), wa = $('sendWa');
    if (lang === 'ru') send.insertBefore(tg, wa); else send.insertBefore(wa, tg);
    renderLangMenu();
    renderAreaSelect($('sArea'), S.area);
    renderSort();
    renderAll();
    renderPicks();
    if ($('gal').open && galBike) renderGalPanel();
    if ($('req').open) renderReq();
    applyMapLang();
    html.className = html.className.replace(' i18n-wait', '');
  }

  // ---------- search ----------
  function renderAreaSelect(sel, val) {
    var areas = t('areas');
    sel.innerHTML = '<option value="">' + esc(t('s.areaAny')) + '</option>' +
      areas.map(function (a, i) { return '<option value="' + i + '">' + esc(a) + '</option>'; }).join('');
    sel.value = val;
  }
  function syncDateMins(fromEl, toEl) {
    var today = isoToday();
    fromEl.min = today;
    toEl.min = fromEl.value || today;
    if (toEl.value && fromEl.value && toEl.value <= fromEl.value) toEl.value = '';
  }

  // ---------- results ----------
  function renderSort() {
    var sel = $('sort');
    sel.innerHTML = '<option value="asc">' + esc(t('sort.asc')) + '</option><option value="desc">' + esc(t('sort.desc')) + '</option>';
    sel.value = S.sort;
  }
  function activeFilters() {
    var n = Object.keys(S.cc).filter(function (k) { return S.cc[k]; }).length;
    return n + (S.two ? 1 : 0) + (S.abs ? 1 : 0) + (S.rs ? 1 : 0);
  }
  function visible() {
    var anyCc = Object.keys(S.cc).some(function (k) { return S.cc[k]; });
    var list = BIKES.filter(function (b) {
      if (anyCc && !S.cc[b.cls]) return false;
      if (S.two && !b.two) return false;
      if (S.abs && !b.abs) return false;
      if (S.rs && !b.rs) return false;
      return true;
    });
    list = list.map(function (b, i) { return { b: b, i: BIKES.indexOf(b) }; });
    list.sort(function (x, y) {
      var d = price(x.b).total - price(y.b).total;
      if (S.sort === 'desc') d = -d;
      return d || x.i - y.i;
    });
    return list.map(function (x) { return x.b; });
  }
  function renderFilters(box) {
    var cnt = function (fn) { return BIKES.filter(fn).length; };
    var ck = function (attr, val, label, n, on, hint) {
      return '<label class="ck"><input type="checkbox" data-f="' + attr + '"' + (val ? ' value="' + val + '"' : '') + (on ? ' checked' : '') + '>' +
        '<span class="ck__box">' + icon('i-check') + '</span><span class="ck__l">' + esc(label) + '</span><span class="ck__n">' + n + '</span></label>' +
        (hint ? '<span class="ck__hint">' + esc(hint) + '</span>' : '');
    };
    var h = '<div class="flt__g"><h3 class="flt__t">' + esc(t('flt.cc')) + '</h3>' +
      CLS.map(function (c) { return ck('cc', c[0], c[1], cnt(function (b) { return b.cls === c[0]; }), !!S.cc[c[0]]); }).join('') + '</div>' +
      '<div class="flt__g"><h3 class="flt__t">' + esc(t('flt.opt')) + '</h3>' +
      ck('two', '', t('flt.two'), cnt(function (b) { return b.two; }), S.two) +
      ck('abs', '', t('flt.abs'), cnt(function (b) { return b.abs; }), S.abs) +
      ck('rs', '', t('flt.rs'), cnt(function (b) { return b.rs; }), S.rs, t('d.rs')) + '</div>';
    if (activeFilters()) h += '<button type="button" class="link flt__reset" data-reset>' + esc(t('flt.reset')) + '</button>';
    box.innerHTML = h;
  }
  function checksFor(b, short) {
    var out = [t('ft.helmets'), t('ft.passport')];
    var d = days();
    if (S.area === '' || +S.area === t('areas').length - 1) out.push(t('ft.delFree5'));
    else {
      var ai = +S.area, area = t('areas')[ai];
      if (FREE_AREAS.indexOf(ai) > -1) out.push(d && d >= 5 ? f('ft.delFree', { area: area }) : t('ft.delFree5'));
      else out.push(f('ft.delPaid', { area: area }));
    }
    return out;
  }
  function cardHTML(b) {
    var n = (G[b.id] || []).length;
    var tags = '<span class="tag">' + b.cc + ' cc</span>' + (b.two ? '<span class="tag tag--two">' + esc(t('flt.two')) + '</span>' : '');
    var q = price(b), pm = priceMain(q);
    var name = 'Honda ' + b.name, cols = bCols(b);
    return '<li class="card" data-id="' + b.id + '">' +
      '<button type="button" class="card__ph" data-gal aria-label="' + esc(t('card.more') + ': ' + name) + '">' +
        '<img src="' + bImg(b) + '" width="800" height="800" loading="lazy" decoding="async" alt="' + esc(f('card.alt', { name: b.name })) + '">' +
        (n ? '<span class="card__phn">' + icon('i-cam') + n + '</span>' : '') +
      '</button>' +
      '<div class="card__main"><span class="brand">Honda</span>' +
        '<h3 class="card__name"><button type="button" data-gal>' + esc(b.name) + '</button></h3>' +
        '<div class="tags">' + tags + '</div>' +
        (cols ? swHTML(b.id, cols, CSEL[b.id] || 0) : '') +
        '<button type="button" class="link card__more" data-gal>' + esc(t('card.more')) + icon('i-arrow') + '</button>' +
      '</div>' +
      '<ul class="checks">' + checksFor(b, true).map(function (c) { return '<li>' + icon('i-check') + '<span>' + esc(c) + '</span></li>'; }).join('') + '</ul>' +
      '<div class="card__buy">' +
        '<div class="card__price"><b class="js-price">' + esc(pm.b) + '</b><span>' + esc(pm.s) + '</span></div>' +
        priceSubs(q).join('') +
        '<p class="card__sub">' + esc(f('card.dep', { p: money(b.dep) })) + '</p>' +
        '<button type="button" class="btn btn--accent card__pick" data-pick>' + esc(t('card.pick')) + '</button>' +
      '</div></li>';
  }
  // ---------- подборка ----------
  function picked(id) { return S.picks.indexOf(id) > -1; }
  function savePicks() { try { localStorage.setItem('fb-picks', JSON.stringify(S.picks)); } catch (e) {} }
  function setPick(id, on) {
    var i = S.picks.indexOf(id);
    if (on && i < 0) S.picks.push(id);
    if (!on && i > -1) S.picks.splice(i, 1);
    savePicks(); renderPicks();
  }
  function renderPicks() {
    var n = S.picks.length, bar = $('picks');
    bar.hidden = !n;
    document.documentElement.classList.toggle('has-picks', !!n);
    if (n) {
      $('picksImgs').innerHTML = S.picks.slice(-3).map(function (id) { return '<img src="' + bImg(byId(id)) + '" width="800" height="800" alt="">'; }).join('');
      $('picksN').textContent = f('picks.bar', { n: n });
    }
    if ($('swd').open && !$('deckEnd').hidden) renderDeck();
    renderSwdFoot();
  }
  function renderSwdFoot() {
    var k = S.picks.length;
    $('swdFoot').hidden = !k || !$('deckEnd').hidden;
    if (k) $('swdN').textContent = f('picks.bar', { n: k });
  }

  // ---------- колода свайпов ----------
  var reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function openDeck() {
    D.key = '';
    showDlg($('swd'));
    renderDeck();
    $('deckStack').focus({ preventScroll: true });
  }
  function deckCard(b, pos, i, n) {
    var q = price(b), pm = priceMain(q);
    var meta = [b.cc + ' cc'];
    if (b.two) meta.push(t('flt.two'));
    if (b.abs) meta.push('ABS');
    return '<article class="dc" data-id="' + b.id + '" data-pos="' + pos + '"' + (pos ? ' aria-hidden="true"' : '') + '>' +
      '<img src="' + bImg(b) + '" width="800" height="800" ' + (pos > 1 ? 'loading="lazy" ' : '') + 'decoding="async" draggable="false" alt="' + esc(f('card.alt', { name: b.name })) + '">' +
      '<span class="dc__stamp dc__stamp--like">' + esc(t('sw.likeStamp')) + '</span>' +
      '<span class="dc__stamp dc__stamp--nope">' + esc(t('sw.nopeStamp')) + '</span>' +
      '<span class="dc__n">' + esc(f('sw.count', { i: i + 1, n: n })) + '</span>' +
      (picked(b.id) ? '<span class="dc__in">' + icon('i-heart') + esc(t('picks.in')) + '</span>' : '') +
      '<div class="dc__body"><span class="dc__brand">Honda</span><h3 class="dc__name">' + esc(b.name) + '</h3>' +
        '<p class="dc__meta">' + esc(meta.join(' · ')) + '</p>' +
        '<p class="dc__price"><b>' + esc(pm.b) + '</b> <span>' + esc(pm.s) + '</span></p>' +
        (q.n > 1 ? '<p class="dc__sub">' + esc(f('calc.total', { p: money(q.total), d: daysText(q.n) })) + '</p>' : '') +
      '</div></article>';
  }
  function renderDeck() {
    var list = visible(), key = list.map(function (b) { return b.id; }).join(',');
    if (key !== D.key) { D.key = key; D.i = 0; }
    var n = list.length, end = D.i >= n;
    $('deckEnd').hidden = !end;
    $('deckActs').hidden = end;
    $('deckHint').hidden = end;
    $('deckStack').hidden = end;
    renderSwdFoot();
    if (end) {
      var k = S.picks.length;
      $('deckEndT').textContent = k ? f('sw.endPicks', { n: k }) : t('sw.end');
      $('deckSend').hidden = !k;
      $('deckSend').textContent = t('picks.send');
      return;
    }
    var h = '';
    for (var j = Math.min(n - 1, D.i + 2); j >= D.i; j--) h += deckCard(list[j], j - D.i, j, n);
    $('deckStack').innerHTML = h;
    bindDrag();
  }
  function topCard() { return $('deckStack').querySelector('.dc[data-pos="0"]'); }
  function fling(dir) {
    var c = topCard(); if (!c || c.classList.contains('is-gone')) return;
    var id = c.dataset.id;
    if (dir > 0) setPick(id, true);
    var done = function () { D.i++; renderDeck(); };
    if (reduced.matches) { done(); return; }
    c.classList.add('is-gone');
    c.style.transition = 'transform .32s cubic-bezier(.3,.7,.3,1), opacity .32s';
    c.style.transform = 'translate(' + (dir * 130) + '%, ' + (c._dy || 0) * 0.3 + 'px) rotate(' + (dir * 22) + 'deg)';
    c.style.opacity = '0';
    c.querySelector('.dc__stamp--' + (dir > 0 ? 'like' : 'nope')).style.opacity = 1;
    setTimeout(done, 300);
  }
  function bindDrag() {
    var c = topCard(); if (!c) return;
    var x0 = 0, y0 = 0, dx = 0, dy = 0, on = false, moved = false, pid = null;
    var like = c.querySelector('.dc__stamp--like'), nope = c.querySelector('.dc__stamp--nope');
    function move(x, y) {
      c.style.transform = 'translate(' + x + 'px,' + y * 0.25 + 'px) rotate(' + (x / 18) + 'deg)';
      like.style.opacity = Math.max(0, Math.min(1, x / 90));
      nope.style.opacity = Math.max(0, Math.min(1, -x / 90));
    }
    c.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      on = true; moved = false; x0 = e.clientX; y0 = e.clientY; dx = dy = 0; pid = e.pointerId;
      c.style.transition = 'none';
    });
    c.addEventListener('pointermove', function (e) {
      if (!on || e.pointerId !== pid) return;
      dx = e.clientX - x0; dy = e.clientY - y0;
      if (!moved && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) { moved = true; try { c.setPointerCapture(pid); } catch (er) {} c.classList.add('is-drag'); }
      if (moved) { c._dy = dy; move(dx, dy); }
    });
    function up(e) {
      if (!on) return; on = false; c.classList.remove('is-drag');
      if (moved && Math.abs(dx) > Math.min(110, c.offsetWidth * 0.28)) { fling(dx > 0 ? 1 : -1); return; }
      c.style.transition = 'transform .3s cubic-bezier(.2,.9,.3,1.2)';
      c.style.transform = ''; like.style.opacity = nope.style.opacity = '';
      if (!moved && e.type === 'pointerup') openGal(byId(c.dataset.id), 0);
    }
    c.addEventListener('pointerup', up);
    c.addEventListener('pointercancel', up);
  }

  var lastKey = null;
  function renderAll() {
    renderPartners();
    renderExtra();
    var d = days(), n = term();
    $('barPeriod').hidden = !!d;
    $('barDates').hidden = !d;
    $('bar').classList.toggle('is-dates', !!d);
    if (d) {
      $('barDatesTxt').textContent = f('res.dates', { from: fmtShort(S.from), to: fmtShort(S.to), days: daysText(d) });
      $('barTier').textContent = t('res.tier');
      var q0 = PR.quote(BIKES[0], d, S.from);
      $('barLow').hidden = !(q0.high > 0 && q0.low > 0);
    }
    $('period').innerHTML = DURS.map(function (x) {
      return '<button type="button" role="radio" data-dur="' + x + '" aria-checked="' + (x === S.dur) + '">' + esc(durLabel(x)) + '</button>';
    }).join('');
    $('barNote').textContent = n ? t('res.exact') : t('res.fromNote');
    renderFilters($('fltSide'));
    renderFilters($('fltSheet'));
    var nf = activeFilters();
    $('fltBadge').hidden = !nf; $('fltBadge').textContent = nf;
    var list = visible();
    $('cards').innerHTML = list.map(function (b) { return cardHTML(b); }).join('');
    $('swOpen').hidden = !list.length;
    if ($('swd').open) renderDeck();
    $('empty').hidden = list.length > 0;
    $('count').textContent = f('res.count', { n: list.length, total: BIKES.length });
    $('fltShow').textContent = f('flt.show', { n: list.length });
    var key = n + '|' + startIso();
    if (lastKey !== null && lastKey !== key) {
      document.querySelectorAll('#cards .js-price').forEach(function (el) { el.classList.add('price-swap'); });
    }
    lastKey = key;
    if (mapReady) renderMarkers();
    if ($('mapPanel') && !$('mapPanel').hidden && mapSel) renderPanel(mapSel);
  }

  // ---------- gallery ----------
  var galBike = null, galIdx = 0, galRaf = 0;
  // Кадры галереи: [файл, ширина, высота, миниатюра]. Если выбран не родной цвет байка, его фото идёт первым
  function galSlides(b) {
    var out = (G[b.id] || []).map(function (wh, i) { return ['img/g/' + b.id + '/' + (i + 1) + '.webp', wh[0], wh[1], 'img/g/' + b.id + '/' + (i + 1) + 't.webp']; });
    var c = bCol(b);
    if (c && c[1] !== b.id) {
      var g = G[c[1]];
      out.unshift(g ? ['img/g/' + c[1] + '/1.webp', g[0][0], g[0][1], 'img/g/' + c[1] + '/1t.webp'] : ['img/' + c[1] + '.webp', 800, 800, 'img/' + c[1] + '.webp']);
    }
    return out;
  }
  function galBuild() {
    var b = galBike, sl = galSlides(b), name = 'Honda ' + b.name;
    $('galTrack').innerHTML = sl.map(function (x, i) {
      return '<div class="gal__slide" role="group" aria-roledescription="slide"><img src="' + x[0] + '" width="' + x[1] + '" height="' + x[2] + '"' +
        (i < 2 ? '' : ' loading="lazy"') + ' decoding="async" alt="' + esc(name + ', ' + f('d.counter', { i: i + 1, n: sl.length })) + '"></div>';
    }).join('');
    $('galThumbs').innerHTML = sl.map(function (x, i) {
      return '<button type="button" data-i="' + i + '" aria-label="' + esc(f('d.counter', { i: i + 1, n: sl.length })) + '"><img src="' + x[3] + '" width="200" height="200" loading="lazy" alt=""></button>';
    }).join('');
  }
  function openGal(b, start) {
    galBike = b; galIdx = start || 0;
    galBuild();
    renderGalPanel();
    showDlg($('gal'));
    $('galTrack').scrollLeft = 0;
    $('gal').querySelector('.gal__in').scrollTop = 0;
    if (galIdx) goGal(galIdx, true);
    galSync();
  }
  function renderGalPanel() {
    var b = galBike, n = term(), sea = season();
    $('galName').textContent = b.name;
    $('galTags').innerHTML = '<span class="tag">' + b.cc + ' cc</span>' + (b.two ? '<span class="tag tag--two">' + esc(t('flt.two')) + '</span>' : '') +
      (b.abs ? '<span class="tag">ABS</span>' : '') + (b.rs ? '<span class="tag">RoadSync</span>' : '');
    var notes = [];
    if (b.rs) notes.push(t('d.rs'));
    if (b.studio) notes.push(t('d.studio'));
    $('galNote').hidden = !notes.length;
    $('galNote').textContent = notes.join('. ');
    var cols = bCols(b), gc = $('galCol');
    if (gc) {
      gc.hidden = !cols;
      if (cols) gc.innerHTML = '<p class="gal__colL">' + esc(t('col.l')) + ': <b>' + esc(cn(bCol(b)[0])) + '</b></p>' + swHTML(b.id, cols, CSEL[b.id] || 0) + '<p class="clr__note">' + esc(t('col.note')) + '</p>';
    }
    var q = price(b), pm = priceMain(q);
    $('galCalc').innerHTML = n
      ? '<p class="gcalc__l">' + esc(t('d.calc')) + ': ' + esc(daysText(n)) + '</p><p class="gcalc__v"><b>' + esc(money(q.perDay)) + '</b> ' + esc(t('suf.0')) + '</p>' + priceSubs(q).join('')
      : '<p class="gcalc__l">' + esc(t('d.pickDur')) + '</p>';
    var cur = n ? PR.tierOf(n) : 5, g = b[sea];
    $('galPrices').innerHTML = [0, 1, 2, 3, 4, 5].map(function (i) {
      var c = i === cur ? ' class="is-cur"' : '';
      return '<dt' + c + '>' + esc(t('g.' + i)) + '</dt><dd' + c + '>' + esc(f('g.day', { p: money(i < 3 ? g[i] : sea === 'h' ? Math.round(g[i] / 30) : Math.ceil(g[i] / 30)) })) + '</dd>';
    }).join('');
    $('galDep').innerHTML = '<b>' + esc(t('d.dep')) + ':</b> ' + money(b.dep);
    $('galChecks').innerHTML = checksFor(b, false).map(function (c) { return '<li>' + icon('i-check') + '<span>' + esc(c) + '</span></li>'; }).join('');
    $('galCtaPrice').innerHTML = '<b>' + esc(pm.b) + '</b><span>' + esc(pm.s) + '</span>';
    galSync();
  }
  function goGal(i, instant) {
    var tr = $('galTrack'), n = tr.children.length;
    galIdx = Math.max(0, Math.min(n - 1, i));
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    tr.scrollTo({ left: galIdx * tr.clientWidth, behavior: instant || reduce ? 'auto' : 'smooth' });
    galSync();
  }
  function galSync() {
    var tr = $('galTrack'), n = tr.children.length;
    if (!n) return;
    $('galCount').textContent = f('d.counter', { i: galIdx + 1, n: n });
    $('galPrev').disabled = galIdx === 0;
    $('galNext').disabled = galIdx === n - 1;
    var th = $('galThumbs').children;
    for (var i = 0; i < th.length; i++) {
      var on = i === galIdx;
      th[i].setAttribute('aria-current', String(on));
      if (on && th[i].scrollIntoView && $('gal').open) {
        var box = $('galThumbs'), l = th[i].offsetLeft - box.clientWidth / 2 + th[i].clientWidth / 2;
        box.scrollTo({ left: l, behavior: 'auto' });
      }
    }
  }


  // ---------- partner rentals ----------
  // Ставка за сутки по тарифу проката для срока n: [сумма, тариф: 2 месяц, 1 неделя, 0 сутки]. Без срока берём самый выгодный тариф, как у основного проката
  // Самый длинный тариф, который подходит под срок; срок короче всех известных тарифов = самый короткий из известных
  function pRate(b, n) {
    var o = [];
    if (b[3]) o.push([Math.round(b[3] / 30), 2, 30]);
    if (b[2]) o.push([Math.round(b[2] / 7), 1, 7]);
    if (b[1]) o.push([b[1], 0, 1]);
    for (var i = 0; i < o.length; i++) if (!n || n >= o[i][2]) return [o[i][0], o[i][1]];
    return o.length ? [o[o.length - 1][0], o[o.length - 1][1]] : [0, 0];
  }
  function pBest(P) {
    var n = term(), best = null;
    // Машины в «от …» не берём, пока у проката есть байки; у проката только с машинами считаем по машинам
    var cars = P.bikes.every(function (b) { return b[5] === 2; });
    P.bikes.forEach(function (b) { if (b[5] === 2 && !cars) return; var r = pRate(b, n); if (r[0] && (!best || r[0] < best[0])) best = r; });
    return best;
  }
  // Нижняя граница: точную сумму на срок прокат подтверждает перед бронью
  function pFrom(P) { var b = pBest(P); return b ? f('price.from', { p: money(b[0]) }) : t('pt.onreq'); }
  // Подпись называет тариф, по которому посчитана ставка: суточный, недельный или месячный
  function pSuf(P) { var b = pBest(P); return b ? t(['suf.0', 'pt.sufW', 'pt.sufM'][b[1]]) : t('pt.onreqS'); }
  function pCats(P) {
    var c = [0, 0, 0]; P.bikes.forEach(function (b) { c[b[5] || 0] = 1; }); (P.c || []).forEach(function (i) { c[i] = 1; });
    return t('pt.cat').filter(function (x, i) { return c[i]; }).join(', ');
  }
  function pHours(P) { return P.h ? f('map.hours', { h: P.h }) + (P.ah ? ', ' + t('pt.after') : '') : t('pt.hNA'); }
  function pMeta(P) { var n = P.bikes.length; return n ? (n > 1 ? f('pt.models', { n: n }) : P.bikes[0][0]) + ' · ' + pCats(P) : t('pt.onreqM'); }
  // b[6]: 1 = «от»; число > 1 = верхняя граница месячной цены; [сутки, неделя, месяц] = верхние границы по срокам (0 = без вилки). Прокат назвал вилку - показываем вилку
  function pHi(b, v) { var r = b[6]; if (Array.isArray(r)) return v === b[3] ? r[2] : v === b[2] ? r[1] : v === b[1] ? r[0] : 0; return r > 1 && v === b[3] ? r : 0; }
  function pAmt(b, v, lg) { var hi = pHi(b, v); return hi ? f('price.range', { p: money(v, lg), q: money(hi, lg) }, lg) : b[6] === 1 ? f('price.from', { p: money(v, lg) }, lg) : money(v, lg); }
  // Главная цена строки: сутки, если прокат их назвал, иначе неделя, иначе месяц. Остальные тарифы идут мелкой строкой
  function pMi(b) { return b[1] ? 1 : b[2] ? 2 : 3; }
  function pMain(b, lg) { var i = pMi(b); return pAmt(b, b[i], lg) + ' ' + t('suf.' + (i - 1), lg); }
  function pBike(ref) { return ref ? PARTNERS[ref.pid].bikes[ref.i] : null; }
  function renderPartners() {
    var box = $('ptsList'); if (!box) return;
    var ptN = PORDER.length, ptK = 'pt.t';
    try { var ptC = new Intl.PluralRules(LOCALE[lang]).select(ptN); if ((ptC === 'one' || ptC === 'few') && L[lang] && L[lang]['pt.t.' + ptC]) ptK = 'pt.t.' + ptC; } catch (e) {}
    $('ptsT').textContent = f(ptK, { n: ptN });
    var ids = PORDER.slice();
    if (S.area !== '') ids.sort(function (x, y) { return (PARTNERS[y].a === +S.area) - (PARTNERS[x].a === +S.area); });
    box.innerHTML = ids.map(function (id) {
      var P = PARTNERS[id], near = S.area !== '' && P.a === +S.area;
      return '<li><button type="button" class="pt' + (near ? ' is-near' : '') + '" data-pt="' + id + '">' +
        '<span class="pt__area">' + icon('i-pin') + '<span>' + esc(t('areas')[P.a]) + '</span>' + (near ? '<em>' + esc(t('pt.near')) + '</em>' : '') + '</span>' +
        '<b class="pt__price">' + esc(pFrom(P)) + '<small>' + esc(pSuf(P)) + '</small></b>' +
        '<span class="pt__meta">' + esc(pMeta(P)) + '</span>' +
        '<span class="pt__meta">' + esc(pHours(P)) + '</span>' +
        '<span class="pt__go">' + esc(t('pt.more')) + icon('i-arrow') + '</span></button></li>';
    }).join('');
  }
  // Фото модели в списке проката: Honda из каталога основного проката (та же модель), остальные из блока «Другие модели»
  function pImg(b) {
    var m = b[0].match(/^Honda (Scoopy|Click|PCX|ADV|Forza|Giorno)\b\D*(\d+)?/);
    if (m) {
      var fam = m[1].toLowerCase() + '-', hit = BIKES.filter(function (x) { return x.id.indexOf(fam + (m[2] || '')) === 0; })[0] || BIKES.filter(function (x) { return x.id.indexOf(fam) === 0; })[0];
      return hit ? 'img/' + hit.id + '.webp' : '';
    }
    var ph = xPhoto(b[0]); return ph ? 'img/x/s/' + ph + '.webp' : '';
  }
  function partnerPanel(pid, area) {
    var P = PARTNERS[pid];
    var facts = [['i-clock', pHours(P)]];
    P.facts.forEach(function (k) { facts.push([k.indexOf('pt.dep') === 0 ? 'i-shield' : k.indexOf('pt.del') === 0 ? 'i-arrow' : 'i-info', t(k)]); });
    if (!P.nw) facts.push(['i-check', t('pt.written')]); // nw: письменного согласия на 10% нет ни в переписке, ни в журнале бота
    facts.push(['i-pin', t('map.approx')]);
    return '<p class="mp__kick">' + esc(t('map.pT')) + ' · ' + esc(area) + '</p>' +
      '<h3 class="mp__t">' + esc(pFrom(P)) + '</h3>' +
      '<p class="mp__s">' + esc(pSuf(P)) + '</p>' +
      '<p class="mp__s">' + esc(pMeta(P)) + '</p>' +
      '<ul class="mp__facts">' + facts.map(function (x) { return '<li>' + icon(x[0]) + '<span>' + esc(x[1]) + '</span></li>'; }).join('') + '</ul>' +
      (P.bikes.length ? '<h4 class="mp__h">' + esc(t('map.bikes')) + '</h4>' : '') +
      '<ul class="mp__list mp__list--pt">' + P.bikes.map(function (b, i) {
        var sub = [];
        if (b[2] && pMi(b) < 2) sub.push(pAmt(b, b[2]) + ' ' + t('suf.1'));
        if (b[3] && pMi(b) < 3) sub.push(pAmt(b, b[3]) + ' ' + t('suf.2'));
        if (b[4]) sub.push(f('card.dep', { p: money(b[4]) }));
        var im = pImg(b);
        return '<li>' + (im ? '<img class="mp__ph" src="' + im + '" width="48" height="48" loading="lazy" decoding="async" alt="">' : '<span class="mp__ph"></span>') + '<span class="mp__bn"><b>' + esc(b[0]) + '</b>' + (sub.length ? '<small>' + esc(sub.join(' · ')) + '</small>' : '') + '</span>' +
          '<span class="mp__bp"><b>' + esc(pAmt(b, b[pMi(b)])) + '</b><small>' + esc(t('suf.' + (pMi(b) - 1))) + '</small></span>' +
          '<button type="button" class="btn btn--accent mp__pick" data-ppick="' + i + '">' + esc(t('card.pick')) + '</button></li>';
      }).join('') + '</ul>' +
      '<p class="mp__note">' + esc(t('pt.note')) + '</p>' +
      '<button type="button" class="btn btn--line btn--block" data-mask>' + esc(t('pt.ask')) + '</button>' +
      '<button type="button" class="btn btn--line btn--block mp__all" data-mall>' + esc(t('map.all')) + '</button>';
  }
  // Открыть прокат из блока под каталогом: панель с ценами видна сразу, карта догружается под ней
  function openPartner(pid) {
    var p = mapPts.filter(function (x) { return x.id === pid; })[0] || { id: pid, k: 'p', a: PARTNERS[pid].a };
    mapPend = pid; openMap();
    if (mapReady) { mapPend = null; selectPoint(p); } else { mapSel = p; renderPanel(p); }
  }
  function openReqP(pid, i) {
    var P = PARTNERS[pid];
    R.bike = null; R.picks = false; R.pb = { pid: pid, i: i }; R.what = P.bikes[i][5] || 0;
    if (S.area === '') { S.area = String(P.a); $('sArea').value = S.area; renderAll(); }
    renderReq();
    showDlg($('req'));
    $('req').querySelector('.req__in').scrollTop = 0;
  }

  // ---------- models the main partner does not have ----------
  // Одна карточка на модель, внутри предложения прокатов-партнёров. Одна и та же модель у разных прокатов = одни и те же фото и палитра цветов
  var X = { cat: 0, all: {}, list: null };
  function mKey(name) { return name.replace(/ \((?:\d{4}(?:-\d{4})?|old)\)$/, '').replace(/ New$/, '').replace(/^(Yamaha (?:NMAX|Aerox|Filano|XMAX))(?: \d+)?$/, '$1'); }
  // фото моделей от прокатов-партнёров (разрешение прокатов получено 28.11): img/x/<ключ>.webp 960x720 и img/x/s/<ключ>.webp 264x198
  // ключ = mKey() маленькими буквами через дефис; файлы готовят site/tools/make-partner-photos.py и make-color-photos.py, новый ключ дописывать сюда
  // с 29.11: машины N11 вырезаны из его баннеров без названия и текста; модели из XCR сняты не прокатом, под фото стоит автор и лицензия
  var XPH = {};
  'audi-a5-40-tfsi bmw-330e bmw-430i-convertible bmw-530e bmw-f-900-xr bmw-i7-xdrive60 bmw-r-1300-gs bmw-s1000rr bmw-x3-xdrive20d bmw-x6-xdrive40i bmw-x6-xdrive40i-m-sport bmw-z4-sdrive30i chery-v23-ev deepal-s05-max-ev ducati-hypermotard-950-rve ducati-monster-937 ducati-monster-937-plus ducati-monster-937-sp ducati-scrambler-800 ducati-streetfighter-v2 ducati-streetfighter-v4-s ducati-xdiavel ford-everest ford-ranger harley-davidson-breakout-117 harley-davidson-fat-boy-114 harley-davidson-nightster-rh975 harley-davidson-sportster harley-davidson-sportster-s honda-cb300 honda-cb300f honda-cb300r honda-cb500x honda-cb650r honda-cb650r-e-clutch honda-cbr500r honda-cbr650 honda-cbr650r honda-cbr650r-e-clutch honda-city-turbo honda-cl300 honda-crf-300 honda-lead honda-nc750x honda-nx500 honda-rebel-1100 honda-rebel-500 honda-x-adv-750 honda-zoomer-x honda-wave-110i isuzu-mu-x jaecoo-j5-ev kawasaki-ninja-400 kawasaki-ninja-500 kawasaki-ninja-zx-25r kawasaki-versys-650 kawasaki-vulcan-s kawasaki-z1000-r-edition kawasaki-z900 kawasaki-zx-4r kawasaki-zx-6r mazda-2 mercedes-benz-glc-300e-4matic mercedes-benz-glc-350e-4matic mercedes-benz-gle-53-amg mini-cooper-s-convertible mitsubishi-attrage porsche-718-boxster royal-enfield-bear-650 royal-enfield-guerrilla-450 royal-enfield-hunter-350 royal-enfield-shotgun-650 suzuki-v-strom-650 toyota-veloz toyota-vios toyota-yaris toyota-yaris-ativ toyota-yaris-cross triumph-bonneville-bobber-1200 triumph-daytona-660 triumph-scrambler-400-x triumph-speed-400 triumph-speed-triple-1200-rr-r triumph-street-triple-765-moto2-edition triumph-street-triple-765rs triumph-trident-660 yamaha-aerox yamaha-fazzio yamaha-filano yamaha-fino yamaha-grand-filano-125 yamaha-mt-03 yamaha-mt-07 yamaha-mt-07-y-amt yamaha-mt-09 yamaha-mt-09-sp yamaha-mt-09-y-amt yamaha-nmax yamaha-r7 yamaha-tmax-560 yamaha-tracer-9-gt-y-amt yamaha-xmax yamaha-xsr155 yamaha-yzf-r6 yamaha-yzf-r9 yamaha-yzf-r9-limited'.split(' ').forEach(function (s) { XPH[s] = 1; });
  function xPhoto(name) { var s = mKey(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); return XPH[s] ? s : ''; }
  function xModels() {
    if (X.list) return X.list;
    var map = {}, out = [];
    PORDER.forEach(function (pid) {
      PARTNERS[pid].bikes.forEach(function (b, i) {
        if (/^Honda (Scoopy|Click|PCX|ADV|Forza|Giorno)\b/.test(b[0])) return; // эти модели есть в каталоге основного проката
        if (/^\d|\//.test(b[0])) return; // «350 cc», «Click / NMAX / Aerox»: модель не названа точно, в каталог моделей не берём
        var k = mKey(b[0]);
        if (!map[k]) { map[k] = { name: k, type: b[5] || 0, offers: [] }; out.push(map[k]); }
        map[k].offers.push({ pid: pid, i: i, b: b });
      });
    });
    return (X.list = out);
  }
  function xBest(m) {
    var n = term(), best = null;
    m.offers.forEach(function (o) { var r = pRate(o.b, n); if (!best || r[0] < best[0]) best = r; });
    return best;
  }
  function renderExtra() {
    var box = $('xtList'); if (!box) return;
    var all = xModels(), n = term(), cnt = [0, 0, 0];
    all.forEach(function (m) { cnt[m.type]++; });
    $('xtCat').innerHTML = t('xt.cat').map(function (c, i) {
      return cnt[i] ? '<button type="button" role="radio" data-xcat="' + i + '" aria-checked="' + (i === X.cat) + '">' + esc(c) + ' <span>' + cnt[i] + '</span></button>' : '';
    }).join('');
    var open = {};
    box.querySelectorAll('details[open]').forEach(function (d) { open[d.getAttribute('data-x')] = 1; });
    var list = all.filter(function (m) { return m.type === X.cat; }).map(function (m) { return { m: m, r: xBest(m) }; })
      .sort(function (a, b) { return a.r[0] - b.r[0]; });
    var lim = X.all[X.cat] ? list.length : 8;
    box.innerHTML = list.slice(0, lim).map(function (x) {
      var m = x.m, sp = m.name.match(/^(Royal Enfield|Harley-Davidson|\S+)\s+(.*)$/) || ['', '', m.name], areas = [];
      m.offers.forEach(function (o) { var a = t('areas')[PARTNERS[o.pid].a]; if (areas.indexOf(a) < 0) areas.push(a); });
      var offers = m.offers.slice().sort(function (a, b) { return pRate(a.b, n)[0] - pRate(b.b, n)[0]; });
      var ph = xPhoto(m.name), pf = ph && xFile(ph), xc = ph && CX[ph];
      return '<li><details class="xc" data-x="' + esc(m.name) + '"' + (open[m.name] ? ' open' : '') + '><summary><span class="xc__sum">' +
        (ph ? '<span class="xc__tile xc__tile--ph"><img src="img/x/s/' + pf + '.webp" width="264" height="198" alt="" loading="lazy" decoding="async"></span>' : '<span class="xc__tile">' + esc(sp[1]) + '</span>') +
        '<span class="xc__main"><b class="xc__name">' + esc(m.name) + '</b><span class="xc__where">' + esc(areas.join(', ')) + '</span>' +
        (xc ? '<span class="xc__dots" aria-hidden="true">' + xc.map(function (c) { return '<i class="clr__b--' + c[0] + '"></i>'; }).join('') + '</span>' : '') + '</span>' +
        '<span class="xc__price"><b>' + esc(f('price.from', { p: money(x.r[0]) })) + '</b><small>' + esc(t(['suf.0', 'pt.sufW', 'pt.sufM'][x.r[1]])) + '</small></span>' +
        '<svg class="xc__chev" aria-hidden="true"><use href="#i-chev-r"/></svg></span></summary>' +
        '<div class="xc__body' + (ph ? ' xc__body--ph' : '') + '">' +
        (ph ? '<figure class="xc__fig"><img src="img/x/' + pf + '.webp" width="960" height="720" alt="' + esc(m.name) + '" loading="lazy" decoding="async">' +
          (xc ? swHTML('x:' + ph, xc, CSEL['x:' + ph] || 0) : '') + '<figcaption>' + (xc ? '<span>' + esc(t('col.ask')) + '</span>' : '') + '<span>' + xCredit(pf) + '</span></figcaption></figure>' : '') +
        '<ul class="xc__offers">' + offers.map(function (o) {
          var b = o.b, sub = [];
          if (b[0] !== m.name) sub.push(b[0]);
          if (b[2] && pMi(b) < 2) sub.push(pAmt(b, b[2]) + ' ' + t('suf.1'));
          if (b[3] && pMi(b) < 3) sub.push(pAmt(b, b[3]) + ' ' + t('suf.2'));
          if (b[4]) sub.push(f('card.dep', { p: money(b[4]) }));
          return '<li><span class="xc__o"><b>' + esc(t('areas')[PARTNERS[o.pid].a]) + '</b>' + (sub.length ? '<small>' + esc(sub.join(' · ')) + '</small>' : '') +
            '<button type="button" class="link" data-xterms="' + o.pid + '">' + esc(t('pt.more')) + '</button></span>' +
            '<span class="xc__op"><b>' + esc(pAmt(b, b[pMi(b)])) + '</b><small>' + esc(t('suf.' + (pMi(b) - 1))) + '</small></span>' +
            '<button type="button" class="btn btn--accent" data-xpick="' + o.pid + ':' + o.i + '">' + esc(t('card.pick')) + '</button></li>';
        }).join('') + '</ul></div></details></li>';
    }).join('');
    $('xtMore').hidden = list.length <= lim;
    $('xtMore').textContent = f('xt.all', { n: list.length });
  }

  // ---------- request ----------
  function openReq(b) {
    R.pb = null;
    R.bike = b || null;
    R.picks = !b && S.picks.length > 0;
    if (b) R.what = 0;
    renderReq();
    if ($('gal').open) closeDlg($('gal'));
    if ($('swd').open) closeDlg($('swd'));
    showDlg($('req'));
    $('req').querySelector('.req__in').scrollTop = 0;
  }
  function pickGroup(box, items, key) {
    box.innerHTML = items.map(function (label, i) {
      return '<button type="button" role="radio" data-k="' + key + '" data-i="' + i + '" aria-checked="' + (R[key] === i) + '">' + esc(label) + '</button>';
    }).join('');
  }
  function renderReq() {
    var b = R.bike, pb = pBike(R.pb);
    if (R.picks && !S.picks.length) R.picks = false;
    $('reqT').textContent = b ? f('r.tBike', { name: b.name }) : pb ? f('r.tModel', { name: pb[0] }) : R.picks ? f('r.tPicks', { n: S.picks.length }) : t('r.tAny');
    var bk = $('reqBike');
    bk.hidden = !b && !R.picks && !pb;
    bk.classList.toggle('req__bike--list', R.picks && !b);
    if (!b && R.picks) {
      bk.innerHTML = S.picks.map(function (id) {
        var pb = byId(id), q = price(pb), pm = priceMain(q);
        var pc = bColPicked(pb);
        return '<div class="rp"><img src="' + bImg(pb) + '" width="800" height="800" alt=""><div><b>Honda ' + esc(pb.name) + '</b><span>' + esc(pm.b + ' ' + pm.s + (pc ? ' · ' + pc : '')) + '</span></div>' +
          '<button type="button" class="rp__x" data-unpick="' + id + '" aria-label="' + esc(t('picks.remove') + ': Honda ' + pb.name) + '">' + icon('i-x') + '</button></div>';
      }).join('');
    }
    if (pb) {
      var pph = xPhoto(pb[0]), xpc = xColPicked(pph);
      bk.innerHTML = (pph ? '<img src="img/x/s/' + xFile(pph) + '.webp" width="264" height="198" alt="">' : '<span class="req__ic">' + icon('i-pin') + '</span>') + '<div><b>' + esc(pb[0]) + '</b><span>' +
        esc(pMain(pb) + ' · ' + t('map.pT') + ', ' + t('areas')[PARTNERS[R.pb.pid].a] + (xpc ? ' · ' + t('col.l').toLowerCase() + ': ' + xpc : '')) + '</span></div>';
    }
    if (b) {
      var q = price(b), pm = priceMain(q);
      var bc = bColPicked(b);
      bk.innerHTML = '<img src="' + bImg(b) + '" width="800" height="800" alt="">' +
        '<div><b>Honda ' + esc(b.name) + '</b><span>' + esc(pm.b + ' ' + pm.s) +
        (q.n > 1 ? ' · ' + esc(f('calc.total', { p: money(q.total), d: daysText(q.n) })) : '') + ' · ' + esc(f('card.dep', { p: money(b.dep) })) +
        (bc ? ' · ' + esc(t('col.l').toLowerCase() + ': ' + bc) : '') + '</span></div>';
    }
    $('rFrom').value = S.from; $('rTo').value = S.to;
    syncDateMins($('rFrom'), $('rTo'));
    renderAreaSelect($('rArea'), S.area);
    var other = $('rAreaOther');
    other.hidden = S.area === '' || +S.area !== t('areas').length - 1;
    $('rWhatWrap').hidden = !!b || R.picks || !!pb;
    pickGroup($('rWhat'), t('what'), 'what');
    $('rWhatHint').hidden = !(R.what === 1 || R.what === 2);
    pickGroup($('rExp'), t('exp'), 'exp');
    $('rExpHint').hidden = R.exp !== 0;
    updateLinks();
  }
  function buildMessage() {
    var ml = lang === 'ru' ? 'ru' : 'en';
    var M = function (k) { return t(k, ml); };
    var lines = [M('msg.hello')];
    var d = days();
    var dates = S.from || S.to ? fmtMsgDate(S.from, ml) + ' - ' + fmtMsgDate(S.to, ml) + (d ? ' (' + daysText(d, ml) + ')' : '') : M('msg.noDates');
    lines.push(M('msg.dates') + ': ' + dates);
    if (S.area !== '') {
      var areas = t('areas', ml), ai = +S.area;
      var a = ai === areas.length - 1 ? ($('rAreaOther').value.trim() || areas[ai]) : areas[ai];
      lines.push(M('msg.area') + ': ' + a);
    }
    var pb = pBike(R.pb);
    var what = R.bike || R.picks ? 0 : R.what;
    lines.push(M('msg.what') + ': ' + t('what', ml)[what]);
    if (R.picks && !R.bike) {
      lines.push(M('msg.picks') + ':');
      S.picks.forEach(function (id) {
        var pb = byId(id), q = price(pb), pc = bColPicked(pb, ml);
        lines.push('- Honda ' + pb.name + (pc ? ' (' + pc + ')' : '') + ': ' + (q.from
          ? f('price.from', { p: money(q.perDay, ml) }, ml) + ' ' + t('suf.3', ml)
          : money(q.perDay, ml) + ' ' + t('suf.0', ml) + ', ' + f('calc.total', { p: money(q.total, ml), d: daysText(q.n, ml) }, ml)));
      });
    } else if (pb) lines.push(M('msg.model') + ': ' + pb[0]);
    else if (what === 0) lines.push(M('msg.model') + ': ' + (R.bike ? 'Honda ' + R.bike.name : M('msg.any')));
    if (R.bike) {
      var q = price(R.bike);
      lines.push(M('msg.price') + ': ' + (q.from
        ? f('price.from', { p: money(q.perDay, ml) }, ml) + ' ' + t('suf.3', ml)
        : money(q.perDay, ml) + ' ' + t('suf.0', ml) + ', ' + f('calc.total', { p: money(q.total, ml), d: daysText(q.n, ml) }, ml)));
    }
    if (pb) lines.push(M('msg.price') + ': ' + pMain(pb, ml));
    // цвет попадает в заявку, только если посетитель сам нажал на него в палитре
    var col = R.bike ? bColPicked(R.bike, ml) : pb ? xColPicked(xPhoto(pb[0]), ml) : '';
    if (col) lines.push(M('msg.color') + ': ' + col + ', ' + M('msg.colorIf'));
    var pt = R.pb ? R.pb.pid : S.point;
    if (pt) lines.push(M('msg.point') + ': ' + pt);
    if (R.exp != null) lines.push(M('msg.exp') + ': ' + t('exp', ml)[R.exp]);
    var budget = $('rBudget').value.trim();
    if (budget) lines.push(M('msg.budget') + ': ' + budget);
    var c = $('rComment').value.trim();
    if (c) lines.push(M('msg.comment') + ': ' + c);
    return lines.join('\n');
  }
  function updateLinks() {
    var msg = encodeURIComponent(buildMessage());
    $('sendTg').href = 'https://t.me/' + TG_USER + '?text=' + msg;
    $('sendWa').href = 'https://wa.me/' + WA_PHONE + '?text=' + msg;
  }

  // ---------- map ----------
  // Метки: P = прокат-партнёр (цены на сайте), S = прокаты из OpenStreetMap на проверке. Место сдвинуто, названий и контактов нет
  var HOURS = { P1: '08:00-20:00', P2: '08:00-18:00' };
  var map = null, mapReady = false, mapLoading = false, mapPts = [], mapMarkers = [], mapSel = null, mapPend = null;
  function loadScript(src) {
    return new Promise(function (ok, fail) {
      var el = document.createElement('script'); el.src = src; el.onload = ok; el.onerror = fail; document.head.appendChild(el);
    });
  }
  function loadCss(href) {
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.appendChild(l);
  }
  function abs(u) { return new URL(u, location.href).href; }
  function mapLangKey() { return lang === 'zh' ? 'name:zh-Hans' : 'name:' + lang; }
  function applyMapLang() {
    if (!map || !mapReady) return;
    var k = mapLangKey();
    map.getStyle().layers.forEach(function (l) {
      var kind = l.metadata && l.metadata['fb:lbl'];
      if (!kind) return;
      map.setLayoutProperty(l.id, 'text-field', kind === 'road'
        ? ['coalesce', ['get', k], ['get', 'name:en']]
        : ['coalesce', ['get', k], ['get', 'name:en'], ['get', 'name']]);
    });
  }
  function openMap() {
    showDlg($('mapd'));
    if (mapReady) { map.resize(); return; }
    if (mapLoading) return;
    mapLoading = true;
    $('mapState').hidden = false; $('mapState').textContent = t('map.load');
    loadCss('assets/map/maplibre-gl.css');
    Promise.all([
      loadScript('assets/map/maplibre-gl.js'),
      loadScript('assets/map/pmtiles.js'),
      fetch('assets/map/style.json').then(function (r) { return r.json(); }),
      fetch('assets/map/points.json').then(function (r) { return r.json(); })
    ]).then(function (res) {
      var style = res[2]; mapPts = res[3];
      var proto = new pmtiles.Protocol();
      maplibregl.addProtocol('pmtiles', proto.tile);
      style.glyphs = abs('assets/map/fonts/') + '{fontstack}/{range}.pbf';
      style.sources.pm.url = 'pmtiles://' + abs('assets/map/phuket.pmtiles');
      map = new maplibregl.Map({
        container: 'mapBox', style: style, center: [98.33, 7.9], zoom: 10.4, minZoom: 9, maxZoom: 17,
        maxBounds: [[97.9, 7.45], [98.8, 8.45]], attributionControl: { compact: true }, dragRotate: false, pitchWithRotate: false
      });
      map.touchZoomRotate.disableRotation();
      map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'bottom-right');
      map.on('load', function () {
        mapReady = true; $('mapState').hidden = true;
        applyMapLang(); renderMarkers();
        var b = new maplibregl.LngLatBounds();
        mapPts.forEach(function (p) { b.extend([p.lng, p.lat]); });
        map.fitBounds(b, { padding: { top: 40, bottom: 40, left: 40, right: 40 }, duration: 0 });
        if (mapPend) {
          var pp = mapPts.filter(function (x) { return x.id === mapPend; })[0]; mapPend = null;
          if (pp) selectPoint(pp);
        }
      });
      map.on('click', function (e) { if (!e.originalEvent.target.closest('.mk')) closePanel(); });
    }).catch(function () {
      mapLoading = false; $('mapState').hidden = false; $('mapState').textContent = t('map.err');
    });
  }
  function partnerFrom() {
    // Самая низкая цена среди байков: без срока «от» по ставке 3+ мес, со сроком - сумма на срок
    var min = Infinity; BIKES.forEach(function (b) { min = Math.min(min, price(b).perDay); });
    return term() ? money(min) : f('price.from', { p: money(min) });
  }
  function renderMarkers() {
    mapMarkers.forEach(function (m) { m.remove(); }); mapMarkers = [];
    var lbl = partnerFrom();
    // Сначала серые, потом партнёры, чтобы ценники были сверху
    mapPts.slice().sort(function (a, b) { return a.k === b.k ? 0 : a.k === 'p' ? 1 : -1; }).forEach(function (p) {
      var el = document.createElement('button');
      el.type = 'button';
      el.className = 'mk mk--' + p.k + (mapSel && mapSel.id === p.id ? ' is-on' : '');
      el.setAttribute('aria-label', (p.k === 'p' ? t('map.pT') : t('map.sT')) + ', ' + t('areas')[p.a]);
      el.innerHTML = p.k === 'p' ? '<span>' + esc(PARTNERS[p.id] ? pFrom(PARTNERS[p.id]) : lbl) + '</span>' : '';
      el.addEventListener('click', function (e) { e.stopPropagation(); selectPoint(p); });
      mapMarkers.push(new maplibregl.Marker({ element: el, anchor: p.k === 'p' ? 'bottom' : 'center' }).setLngLat([p.lng, p.lat]).addTo(map));
    });
  }
  function selectPoint(p) {
    mapSel = p;
    renderMarkers();
    renderPanel(p);
    var mob = innerWidth < 900;
    map.easeTo({ center: [p.lng, p.lat], zoom: Math.max(map.getZoom(), 12.5), offset: mob ? [0, -innerHeight * 0.22] : [180, 0], duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 500 });
  }
  function closePanel() {
    if (!mapSel) return;
    mapSel = null; $('mapPanel').hidden = true; $('mapHint').hidden = false; renderMarkers();
  }
  function renderPanel(p) {
    var box = $('mapPanel'), area = t('areas')[p.a], h;
    var head = '<div class="mp__top"><button type="button" class="mp__back" data-mclose>' + icon('i-chev-l') + '<span>' + esc(t('map.back')) + '</span></button></div>';
    if (p.k === 'p' && PARTNERS[p.id]) {
      h = head + partnerPanel(p.id, area);
    } else if (p.k === 'p') {
      var list = BIKES.slice().sort(function (a, b) { return price(a).total - price(b).total; });
      h = head + '<p class="mp__kick">' + esc(t('map.pT')) + ' · ' + esc(area) + '</p>' +
        '<h3 class="mp__t">' + esc(partnerFrom()) + '</h3>' +
        '<p class="mp__s">' + esc(term() ? t('suf.0') + ' · ' + f('calc.for', { d: daysText(term()) }) : t('suf.3')) + '</p>' +
        '<ul class="mp__facts">' +
          '<li>' + icon('i-clock') + '<span>' + esc(f('map.hours', { h: HOURS[p.id] || '' })) + '</span></li>' +
          '<li>' + icon('i-shield') + '<span>' + esc(t('map.checked')) + '</span></li>' +
          '<li>' + icon('i-pin') + '<span>' + esc(t('map.approx')) + '</span></li>' +
        '</ul>' +
        '<div class="mp__strip">' + list.slice(0, 8).map(function (b) {
          return '<button type="button" data-mgal="' + b.id + '"><img src="img/' + b.id + '.webp" width="800" height="800" loading="lazy" alt="' + esc('Honda ' + b.name) + '"></button>';
        }).join('') + '</div>' +
        '<h4 class="mp__h">' + esc(t('map.bikes')) + '</h4>' +
        '<ul class="mp__list">' + list.map(function (b) {
          var q = price(b), pm = priceMain(q);
          return '<li><button type="button" class="mp__bike" data-mgal="' + b.id + '"><img src="img/' + b.id + '.webp" width="800" height="800" loading="lazy" alt="">' +
            '<span class="mp__bn"><b>' + esc(b.name) + '</b><small>' + b.cc + ' cc</small></span>' +
            '<span class="mp__bp"><b>' + esc(pm.b) + '</b><small>' + esc(t('suf.0')) + '</small></span></button>' +
            '<button type="button" class="btn btn--accent mp__pick" data-mpick="' + b.id + '">' + esc(t('card.pick')) + '</button></li>';
        }).join('') + '</ul>' +
        '<button type="button" class="btn btn--line btn--block mp__all" data-mall>' + esc(t('map.all')) + '</button>';
    } else {
      h = head + '<p class="mp__kick mp__kick--soon">' + esc(t('map.legSoon')) + ' · ' + esc(area) + '</p>' +
        '<h3 class="mp__t">' + esc(t('map.sT')) + '</h3>' +
        '<p class="mp__p">' + esc(t('map.sP')) + '</p>' +
        '<ul class="mp__facts"><li>' + icon('i-pin') + '<span>' + esc(t('map.approx')) + '</span></li></ul>' +
        '<button type="button" class="btn btn--accent btn--block" data-mask>' + esc(t('map.sBtn')) + '</button>' +
        '<button type="button" class="btn btn--line btn--block mp__all" data-mall>' + esc(t('map.all')) + '</button>';
    }
    box.innerHTML = h; box.hidden = false; box.scrollTop = 0;
    $('mapHint').hidden = true;
  }
  function useArea(p) {
    S.area = String(p.a); $('sArea').value = S.area; S.point = p.id;
  }

  // ---------- dialogs ----------
  function lockCount() { return document.querySelectorAll('dialog[open]').length; }
  function showDlg(d) {
    if (d.open) return;
    if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', '');
    document.documentElement.classList.add('is-locked');
  }
  function closeDlg(d) {
    if (!d.open) return;
    if (typeof d.close === 'function') d.close(); else d.removeAttribute('open');
  }
  function onDlgClose() {
    if (!lockCount()) document.documentElement.classList.remove('is-locked');
  }

  // ---------- init ----------
  function init() {
    var sFrom = $('sFrom'), sTo = $('sTo');
    syncDateMins(sFrom, sTo);

    // language menu
    $('langBtn').addEventListener('click', function (e) { e.stopPropagation(); toggleLang($('langMenu').hidden); });
    $('langMenu').addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-lang]');
      if (!btn) return;
      toggleLang(false); $('langBtn').focus();
      if (btn.dataset.lang !== lang) setLang(btn.dataset.lang);
    });
    $('langMenu').addEventListener('keydown', function (e) {
      var items = Array.prototype.slice.call(this.querySelectorAll('button'));
      var i = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
      else if (e.key === 'Escape') { toggleLang(false); $('langBtn').focus(); }
      else if (e.key === 'Tab') toggleLang(false);
    });
    document.addEventListener('click', function (e) { if (!$('langMenu').hidden && !e.target.closest('#lang')) toggleLang(false); });

    // search
    $('sArea').addEventListener('change', function () { S.area = this.value; renderAll(); });
    sFrom.addEventListener('change', function () { syncDateMins(sFrom, sTo); S.from = sFrom.value; S.to = sTo.value; renderAll(); });
    sTo.addEventListener('change', function () { S.to = sTo.value; renderAll(); });
    $('search').addEventListener('submit', function (e) {
      e.preventDefault();
      S.area = $('sArea').value; S.from = sFrom.value; S.to = sTo.value;
      renderAll();
      $('results').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    });
    $('barChange').addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      setTimeout(function () { try { sFrom.focus({ preventScroll: true }); } catch (e) {} }, 400);
    });

    // period / sort / filters
    $('period').addEventListener('click', function (e) {
      var b = e.target.closest('[data-dur]'); if (!b) return;
      var v = +b.dataset.dur;
      S.dur = S.dur === v ? null : v; renderAll();
      var again = $('period').querySelector('[data-dur="' + v + '"]'); if (again) again.focus();
    });
    $('sort').addEventListener('change', function () { S.sort = this.value; renderAll(); });
    function onFilter(e) {
      var el = e.target;
      if (!el.matches('input[data-f]')) return;
      var k = el.dataset.f;
      if (k === 'cc') S.cc[el.value] = el.checked; else S[k] = el.checked;
      renderAll();
    }
    $('fltSide').addEventListener('change', onFilter);
    $('fltSheet').addEventListener('change', onFilter);
    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-reset]')) { S.cc = {}; S.two = S.abs = S.rs = false; renderAll(); }
    });
    $('fltBtn').addEventListener('click', function () { showDlg($('fsheet')); });

    // cards
    $('cards').addEventListener('click', function (e) {
      var card = e.target.closest('.card'); if (!card) return;
      var b = byId(card.dataset.id);
      if (e.target.closest('[data-pick]')) openReq(b);
      else if (e.target.closest('[data-gal]')) openGal(b, 0);
    });
    $('ctaBtn').addEventListener('click', function () { openReq(null); });
    // выбор цвета: в карточке каталога, в галерее и в блоке «Другие модели»
    document.addEventListener('click', function (e) {
      var el = e.target.closest('[data-col]'); if (!el) return;
      var v = el.dataset.col, k = v.lastIndexOf(':'), key = v.slice(0, k), box = el.closest('#gal, #xtList, #cards');
      CSEL[key] = +v.slice(k + 1);
      if (key.indexOf('x:') === 0) renderExtra();
      else {
        var bk = byId(key), card = $('cards').querySelector('.card[data-id="' + key + '"]');
        if (card) {
          card.querySelector('.card__ph img').src = bImg(bk);
          card.querySelectorAll('[data-col]').forEach(function (x, i) { x.setAttribute('aria-checked', String(i === CSEL[key])); });
        }
        if ($('gal').open && galBike === bk) { galBuild(); galIdx = 0; $('galTrack').scrollLeft = 0; renderGalPanel(); }
        renderPicks();
      }
      // блок перерисован: возвращаем фокус на нажатый цвет
      var again = box && box.querySelector('[data-col="' + v + '"]');
      if (again && again !== document.activeElement) again.focus({ preventScroll: true });
    });

    // подборка и колода
    document.addEventListener('click', function (e) {
      var u = e.target.closest('[data-unpick]');
      if (u) { setPick(u.dataset.unpick, false); if (S.picks.length) renderReq(); else closeDlg($('req')); }
    }, true);
    $('swOpen').addEventListener('click', openDeck);
    $('swdSend').addEventListener('click', function () { openReq(null); });
    $('swNope').addEventListener('click', function () { fling(-1); });
    $('swLike').addEventListener('click', function () { fling(1); });
    $('swInfo').addEventListener('click', function () { var c = topCard(); if (c) openGal(byId(c.dataset.id), 0); });
    $('deckStack').addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); fling(-1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); fling(1); }
      else if (e.key === 'Enter') { var c = topCard(); if (c) openGal(byId(c.dataset.id), 0); }
    });
    $('deckAgain').addEventListener('click', function () { D.i = 0; renderDeck(); });
    $('deckSend').addEventListener('click', function () { openReq(null); });
    $('picksGo').addEventListener('click', function () { openReq(null); });
    $('picksView').addEventListener('click', function () { openReq(null); });

    // gallery
    var tr = $('galTrack');
    tr.addEventListener('scroll', function () {
      cancelAnimationFrame(galRaf);
      galRaf = requestAnimationFrame(function () {
        var i = Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth));
        if (i !== galIdx) { galIdx = i; galSync(); }
      });
    }, { passive: true });
    $('galPrev').addEventListener('click', function () { goGal(galIdx - 1); });
    $('galNext').addEventListener('click', function () { goGal(galIdx + 1); });
    $('galThumbs').addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (b) goGal(+b.dataset.i); });
    $('gal').addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); goGal(galIdx - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); goGal(galIdx + 1); }
    });
    window.addEventListener('resize', function () { if ($('gal').open) goGal(galIdx, true); });
    $('galPick').addEventListener('click', function () { openReq(galBike); });

    // request
    var rFrom = $('rFrom'), rTo = $('rTo');
    rFrom.addEventListener('change', function () { syncDateMins(rFrom, rTo); S.from = rFrom.value; S.to = rTo.value; sFrom.value = S.from; sTo.value = S.to; syncDateMins(sFrom, sTo); renderAll(); renderReq(); });
    rTo.addEventListener('change', function () { S.to = rTo.value; sTo.value = S.to; renderAll(); renderReq(); });
    $('rArea').addEventListener('change', function () { S.area = this.value; $('sArea').value = S.area; renderAll(); renderReq(); if (!$('rAreaOther').hidden) $('rAreaOther').focus(); });
    ['rAreaOther', 'rBudget', 'rComment'].forEach(function (id) { $(id).addEventListener('input', updateLinks); });
    $('req').addEventListener('click', function (e) {
      var b = e.target.closest('.pick [data-k]'); if (!b) return;
      var k = b.dataset.k, i = +b.dataset.i;
      R[k] = (R[k] === i && k !== 'what') ? null : i;
      renderReq();
      var again = $('req').querySelector('.pick [data-k="' + k + '"][data-i="' + i + '"]');
      if (again) again.focus();
    });
    ['sendTg', 'sendWa'].forEach(function (id) { $(id).addEventListener('click', updateLinks); });

    // map
    document.querySelectorAll('[data-map]').forEach(function (b) { b.addEventListener('click', openMap); });
    $('mapPanel').addEventListener('click', function (e) {
      var el;
      if (e.target.closest('[data-mclose]')) { closePanel(); return; }
      if ((el = e.target.closest('[data-ppick]'))) { openReqP(mapSel.id, +el.dataset.ppick); return; }
      if ((el = e.target.closest('[data-mpick]'))) { useArea(mapSel); renderAll(); openReq(byId(el.dataset.mpick)); return; }
      if ((el = e.target.closest('[data-mgal]'))) { openGal(byId(el.dataset.mgal), 0); return; }
      if (e.target.closest('[data-mask]')) { useArea(mapSel); renderAll(); openReq(null); return; }
      if (e.target.closest('[data-mall]')) {
        closeDlg($('mapd'));
        $('results').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      }
    });
    $('mapd').addEventListener('close', function () { S.point = ''; mapPend = null; });
    $('xtCat').addEventListener('click', function (e) {
      var b = e.target.closest('[data-xcat]'); if (!b) return;
      X.cat = +b.dataset.xcat; renderExtra();
    });
    $('xtMore').addEventListener('click', function () { X.all[X.cat] = 1; renderExtra(); });
    $('xtList').addEventListener('click', function (e) {
      var el;
      if ((el = e.target.closest('[data-xpick]'))) { var a = el.dataset.xpick.split(':'); openReqP(a[0], +a[1]); return; }
      if ((el = e.target.closest('[data-xterms]'))) openPartner(el.dataset.xterms);
    });
    $('ptsList').addEventListener('click', function (e) {
      var el = e.target.closest('[data-pt]'); if (el) openPartner(el.dataset.pt);
    });

    // dialogs: close buttons, backdrop, scroll lock
    document.querySelectorAll('dialog').forEach(function (d) {
      d.addEventListener('close', onDlgClose);
      d.addEventListener('click', function (e) {
        if (e.target.closest('[data-close]')) { closeDlg(d); return; }
        if (e.target === d) closeDlg(d);
      });
    });

    applyLang();
    renderPicks();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
