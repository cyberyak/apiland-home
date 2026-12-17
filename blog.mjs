// Draft of the blog in the look of design D: a list and one article. Run: node blog.mjs
// Titles are the live ones from apiland.ru/blog in normal letters. Addresses are the live ones.
import fs from 'fs';
const SHOP = 'https://apiland.ru', CAT = `${SHOP}/#rec661806617`;
const T = '/blog/', ART = 'kak-hranit-pchelinoe-molochko';
const pic = (up, n, alt, o = 'loading="lazy"') => `<img src="${up}img/blog/${n}.webp" width="1200" height="900" alt="${alt}" ${o}>`;
const page = (file, up, title, desc, body) => fs.writeFileSync(file, `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="stylesheet" href="${up}base.css">
<link rel="stylesheet" href="${up}blog/style.css">
</head>
<body>
<header class="top">
<a class="logo" href="${up}d/" aria-label="Apiland, на главную"><img src="${up}img/logo.webp" width="320" height="147" alt="Apiland"></a>
<nav aria-label="Главное меню"><a href="${SHOP}/about">О нас</a><a href="${SHOP}/delivery">Доставка</a><a href="${up}blog/" aria-current="true">Блог</a><a href="#contacts">Контакты</a><a class="button" href="${CAT}">Магазин</a></nav>
</header>
<main>
${body}
</main>
<footer id="contacts">
<div><p>Спросите, что есть сейчас. С 10:00 до 20:00, без выходных.</p><a class="phone" href="tel:+74952042802">+7 (495) 204-28-02</a><br><a class="mail" href="mailto:info@apiland.ru">info@apiland.ru</a></div>
<p class="medicine">Товары не являются лекарственными средствами и не предназначены для лечения заболеваний.</p>
<nav aria-label="Разделы магазина"><a href="${CAT}">Магазин</a><a href="${SHOP}/about">О нас</a><a href="${SHOP}/delivery">Доставка</a><a href="${up}blog/">Блог</a><a href="${SHOP}/iplundin">Политика, оферта и реквизиты</a></nav>
<small><span>Индивидуальный предприниматель Лундин Антон Сергеевич</span><span>ИНН 772472053902, ОГРНИП 313774624901132</span></small>
</footer>
</body>
</html>
`);

const card = (up, [href, p, alt, title, text]) => `<li><a class="card" href="${href.startsWith('/') ? SHOP + href : href}">${pic(up, p, alt)}<h3>${title}</h3><p>${text}</p></a></li>`;
const row = ([href, title]) => `<li><a href="${SHOP}${href}">${title}</a></li>`;

const diff = [T + 'celitelnaya-sila-zhivogo-matochnogo-molochka-otlichiya-ot-suhogo', 'syringes', 'Шприцы с маточным молочком', 'Чем отличается живое маточное молочко от сухого?', 'Как делают и как хранят нативное и сухое молочко.'];
const royal = [T + 'pochemu-matochnoe-molochko-nazyvaetsya-korolevskim-zhele', 'frame-cups', 'Рамка с восковыми маточниками', 'Почему маточное молочко называется королевским желе', 'Откуда взялось название и как ещё называют этот продукт.'];
const facts = [T + 'istoriya-poyavleniya-matochnogo-molochka-13-interesnyh-faktov', 'bees-cups', 'Пчёлы на мисочках с маточным молочком', 'История появления маточного молочка: 12 интересных фактов', 'Кто первым его описал и как его изучали.'];

const topics = [
  ['molochko', 'lilac', 'Маточное молочко', [diff, royal, facts], [
    ['/node/94', 'Как правильно сохранить маточное молочко'],
    ['/node/91', 'В чём разница между трутневым гомогенатом и маточным молочком'],
    [T + 'pchelinoe-molochko-spirtovoy-rastvor-effektivno-li-eto/230', 'Пчелиное молочко, спиртовой раствор. Эффективно ли это?'],
    [T + 'matochnoe-molochko-unikalnyy-prirodnyy-biostimulyator/206', 'Маточное молочко: уникальный природный биостимулятор'],
    [T + 'chto-luchshe-matochnoe-molochko-ili-vitaminy/202', 'Что лучше: маточное молочко или витамины?'],
    [T + 'proizvodstvo-matochnogo-molochka-v-italii', 'Производство маточного молочка в Италии'],
  ]],
  ['med', 'honey', 'Мёд и прополис', [
    [T + 'kak-otkazatsya-ot-sahara-i-pereyti-na-myod', 'jar', 'Банка мёда Bee Honey и букет вереска', 'Как отказаться от сахара и перейти на мёд', 'Как заменить сахар мёдом в чае и выпечке.'],
    [T + 'novaya-premium-lineyka-nashego-myoda-bee-honey/224', 'four-jars', 'Четыре банки мёда Bee Honey', 'Новая premium-линейка нашего мёда Bee Honey', 'Каштановый, бортевой, разнотравье: чем отличаются.'],
    [T + 'propolis', 'propolis', 'Кусок прополиса', 'Прополис', 'Что это такое и зачем он нужен пчелиной семье.'],
  ], []],
  ['pchely', 'sage', 'Пчёлы и пасека', [
    [T + 'ugroza-chelovechestvu-pochemu-bessledno-ischezayut-pchely-po-vsemu-miru/203', 'bees', 'Пчёлы на сотах', 'Угроза человечеству. Почему бесследно исчезают пчёлы по всему миру?', 'Что такое коллапс пчелиных семей.'],
    [T + 'biodinamicheskoe-pchelovodstvo-osnovnye-polozheniya', 'two', 'Два пчеловода в саду', 'Биодинамическое пчеловодство, основные положения', 'Ульи, соты, роение и уход: вопросы и ответы.'],
    [T + 'sdelano_v_moskve', 'moscow', 'Пчеловод осматривает улей на пасеке', 'Теперь нашу продукцию можно купить на портале «Сделано в Москве»!', 'Семейная пасека на городском портале.'],
  ], [['/node/92', 'Новости нашей компании в одном посте'], [T + 'biodinamicheskoe-pchelovodstvo', 'Биодинамическое пчеловодство']]],
  ['pokupka', 'cool', 'Покупка и доставка', [
    [T + 'pchelinoe-matochnoe-molochko-kupit-v-moskve-s-termo-dostavkoy', 'icebox', 'Термобокс с хладагентом', 'Пчелиное маточное молочко купить в Москве с термодоставкой', 'Как замороженное молочко доезжает до вас.'],
    [T + 'pokupka-100-nativnogo-matochnogo-molochka', 'gift', 'Из рук в руки передают жёлтую коробку', 'Покупка 100% нативного маточного молочка', 'На что смотреть: сбор, заморозка, упаковка.'],
    [T + 'mozhno-li-vyvozit-med-i-matochnoe-molochko-iz-rossii-v-es-evropu', 'river', 'Здание Европейского парламента у реки', 'Можно ли вывозить мёд и маточное молочко из России в ЕС', 'Что нужно знать, если берёте их в поездку.'],
  ], [
    [T + 'matochnoe-molochko-s-myodom-kupit', 'Маточное молочко с мёдом купить'],
    [T + 'pokupay', 'Купить маточное молочко в Москве и в регионах России'],
    [T + '1pokupayte-matochnoe-molochko-v-moskve-kaluge-i-po-vsey-rossii', 'Заказать маточное молочко в Москве, Калуге и по всей России!'],
    [T + 'nastoyashchee-matochnoe-molochko-pchyol-tolko-dlya-vas', 'Настоящее маточное молочко пчёл, только для вас!'],
    [T + 'pchelinoe-matochnoe-molochko-ot-330-rubley-za-1-gramm', 'Сколько стоит маточное молочко за грамм'],
    [T + '100-naturalnoe-matochnoe-molochko-cena-300-rubley-za-gramm', 'Почему маточное молочко трудно собрать'],
    [T + 'otkrytie-novogo-internet-magazina-pcheloprodukcii', 'Открытие нового интернет-магазина пчелопродукции'],
  ]],
];
const health = [
  [T + 'kak-matochnoe-molochko-ispolzuyut-dlya-profilaktiki-i-lecheniya', 'Маточное молочко: что это такое и как его употребляют'],
  [T + 'matochnoe-molochko-pri-lechenii-yazvy-zheludka/215', 'Маточное молочко и беременность: что известно'],
  [T + 'protivoallergicheskoe-deystvie-matochnogo-molochka-otzyv', 'Аллергия на маточное молочко: что показали исследования'],
  [T + 'matochnoe-molochko-i-diabet/214', 'Маточное молочко и диабет'],
  [T + 'matochnoe-molochko-v-kosmetologii', 'Как используется маточное молочко в косметологии?'],
  [T + 'lifting-kozhi-matochnym-molochkom', 'Лифтинг кожи маточным молочком'],
  ['/sportivniepokazateli', 'Улучшение спортивных показателей при помощи пчелиной перги и пыльцы'],
  [T + 'matochnoe-molochko-v-professionalnom-sporte/192', 'Маточное молочко в профессиональном спорте'],
  [T + 'osnovnye-voprosy-strategii-i-taktiki-v-apiterapii', 'Основные вопросы стратегии и тактики в апитерапии'],
  [T + 'gennaya-modulyaciya-matochnogo-molochka-dlya-cheloveka', 'Генная модуляция маточного молочка для человека'],
  [T + 'lechenie-produktami-zhiznedeyatelnosti-lichinok-voskovoy-moli', 'Лечение продуктами жизнедеятельности личинок восковой моли'],
  [T + 'ubiraem-holesterin-pchelinoy-ognevkoy', 'Убираем холестерин пчелиной огнёвкой'],
  [T + 'lechim-kashel-i-bronhit-pchelinoy-ognevkoy/195', 'Лечим кашель и бронхит пчелиной огнёвкой'],
  [T + 'perga-pri-lechenii-serdechno-sosudistyh-zabolevaniy/197', 'Перга при лечении сердечно-сосудистых заболеваний'],
  [T + 'lechenie-gastrita-pchelinoy-pergoy/196', 'Лечение гастрита пчелиной пергой'],
  [T + 'lechenie-mat-molochkom', 'Лечение маточным молочком'],
  [T + 'uluchshenie-pamyati-s-pomoshchyu-priema-pchelinoy-pergi', 'Улучшение памяти с помощью приёма пчелиной перги'],
  [T + 'matochnoe-molochko-naturalnoe-sredstvo-povysheniya-immuniteta/157', 'Маточное молочко: натуральное средство повышения иммунитета'],
  [T + 'medom-lechim-zhivot-i-immunitet', 'Как с помощью мёда вылечить пищеварительную систему и повысить иммунитет?'],
  [T + 'kak-vylechit-bolezni-gorla-s-pomoshchyu-propolisa', 'Как вылечить болезни горла с помощью прополиса'],
  [T + 'dolgoletie-s-pomoshchyu-produktov-pchelovodstva/193', 'Долголетие с помощью продуктов пчеловодства'],
  [T + 'vliyanie-korolevskogo-zhele-na-chelovecheskiy-organizm/194', 'Влияние королевского желе на человеческий организм'],
  [T + 'kak-produkty-pchelovodstva-pomogayut-vyrastit-zdorovogo-malysha/199', 'Как продукты пчеловодства помогают вырастить здорового малыша'],
  [T + 'lechim-zhenskie-bolezni-produktami-pchelovodstva/200', 'Лечим женские болезни маточным и трутневым молочком'],
  [T + 'matochnoe-molochko-pri-klimakse-i-pms/213', 'Маточное молочко при климаксе и ПМС'],
  [T + 'kak-prinimat-matochnoe-molochko-pri-besplodii/210', 'Как принимать маточное молочко при бесплодии?'],
  [T + 'lechebnoe-i-profilakticheskoe-deystvie-matochnogo-molochka/217', 'Лечебное и профилактическое действие маточного молочка'],
  ['/node/93', 'Лечебные свойства перги'],
  ['/node/82', 'Отзыв о маточном молочке (усиление лактации)'],
  [T + 'lekarstvo-ot-prirody-pchelinoe-matochnoe-molochko', 'Лекарство от природы: пчелиное маточное молочко'],
  [T + 'profilaktika-problem-s-davleniem-pri-pomoshchi-matochnogo-molochka', 'Профилактика проблем с давлением при помощи маточного молочка'],
  [T + 'matochnoe-molochko-v-reproduktologii', 'Маточное молочко в репродуктологии'],
  [T + 'volshebnyy-eliksir-dlya-zhenskoy-molodosti-i-zdorovya-matochnoe-molochko', 'Волшебный эликсир для женской молодости и здоровья: маточное молочко!'],
  [T + 'unikalnoe-nativnoe-matochkino-molochko', 'Уникальное нативное маточкино молочко'],
  [T + 'sinergeticheskiy-effekt-matochnogo-molochka-i-produktov-pchelovodstva', 'Синергетический эффект маточного молочка и продуктов пчеловодства'],
  [T + 'vosstanovlenie-antioksidantnyh-fermentov-v-kletkah-immuniteta', 'Восстановление антиоксидантных ферментов в клетках иммунитета при помощи маточного молочка'],
  [T + 'lechenie-psoriaza-matochnym-molochkom-i-medovymi-kompoziciyami', 'Лечение псориаза маточным молочком и медовыми композициями'],
  [T + 'matochnoe-molochko-i-propolis-nezamenimaya-polza-dlya-zhenskogo-zdorovya', 'Маточное молочко и прополис: незаменимая польза для женского здоровья!'],
  [T + 'uvelichenie-metabolizma-organizma-matochnym-molochkom', 'Увеличение метаболизма организма маточным молочком'],
  [T + 'pchelinoe-molochko-dlya-detey', 'Пчелиное молочко для детей'],
  ['/vliyanie-matochnogo-molochka-na-beremennost-i-zachatie', 'Влияние маточного молочка на беременность и зачатие'],
  [T + 'matochnoe-molochko-detyam/216', 'Маточное молочко для детей'],
  [T + 'antimyullerov-gormon-amg-i-matochnoe-molochko/212', 'Антимюллеров гормон (АМГ) и маточное молочко'],
];

page('blog/index.html', '../', 'Блог Apiland', 'Как хранить маточное молочко, чем отличается мёд и как живут пчёлы.', `
<div class="hero"><div class="head"><h1>Блог</h1><p>Как хранить маточное молочко, чем отличается мёд и как живут пчёлы.</p></div>
<nav class="topics" aria-label="Темы">${topics.map(([id, c, t]) => `<a class="${c}" href="#${id}">${t}</a>`).join('')}<a class="rose" href="#zdorovye">О здоровье</a></nav>
<a class="lead" href="${ART}/">${pic('../', 'cups', 'Восковые маточники на рамке в солнечном свете', 'fetchpriority="high"')}<div><h2>Как хранить пчелиное молочко</h2><p>Свет, тепло и мороз: что портит маточное молочко и как хранить его правильно.</p><span class="pill">Читать</span></div></a></div>
${topics.map(([id, c, t, cards, more]) => `<section class="band ${c}" id="${id}"><h2>${t}</h2><ul class="grid">${cards.map(c => card('../', c)).join('\n')}</ul>${more.length ? `<ul class="more-list">${more.map(row).join('\n')}</ul>` : ''}</section>`).join('\n')}
<section class="band rose health" id="zdorovye"><div><h2>О здоровье</h2><p>В статьях мы рассказываем о научных исследованиях. Это не медицинский совет и не замена лечению. При болезни обратитесь к врачу.</p></div>
<div><ul class="more-list">${health.slice(0, 6).map(row).join('\n')}</ul><details><summary>Ещё ${health.length - 6} статей</summary><ul class="more-list">${health.slice(6).map(row).join('\n')}</ul></details></div></section>`);

page(`blog/${ART}/index.html`, '../../', 'Как хранить пчелиное молочко', 'Свет, тепло и мороз: что портит маточное молочко и как хранить его правильно.', `
<article>
<div class="hero"><div class="col"><a class="back" href="../">Все статьи</a>
<h1>Как хранить пчелиное молочко</h1>
<p class="intro">Маточное молочко портят свет и тепло. Рассказываем, что при этом происходит и куда его класть дома.</p></div></div>
<div class="col">
${pic('../../', 'cups', 'Восковые маточники на рамке в солнечном свете', 'class="cover" fetchpriority="high"')}
<div class="short"><h2>Коротко</h2><ul><li>Запас держите в морозилке, при −20 °C.</li><li>Начатый шприц храните в холодильнике, не на солнце.</li><li>Повторно не замораживайте.</li></ul></div>
<h2>Что портит молочко</h2>
<p>От нагрева аминокислоты вступают в реакцию с сахарами. Её открыл французский химик Майар, и вы видите её каждый день: так у еды на сковороде появляется поджаристая корочка.</p>
<p>В маточном молочке идёт та же реакция, только медленно. Чем теплее, тем быстрее. Солнечный свет тоже в ней участвует.</p>
<h2>Как учёные проверяют свежесть</h2>
<p>При этой реакции появляется фуросин. Чем старше молочко, тем его больше. В 2005 году Мария Кристина Мессия из Италии сравнила молочко, которое год хранили при +4 °C.</p>
<figure class="nums"><dl><div><dt>Нативное</dt><dd>54,9 мг</dd></div><div><dt>Сублимированное</dt><dd>253,4 мг</dd></div></dl><figcaption>Фуросин на 100 г белка. Чем меньше, тем лучше сохранилось.</figcaption></figure>
<h2>Морозилка, холодильник или стол</h2>
<p>Китайские учёные разделили одно молочко на три части и хранили 80 дней. Потом проверили, что стало с ферментами.</p>
<dl class="rows"><div><dt>Морозилка, −20 °C</dt><dd>Ферменты сохранились</dd></div><div><dt>Холодильник, +4 °C</dt><dd>Небольшие потери</dd></div><div><dt>Комната</dt><dd>Ферментов не осталось</dd></div></dl>
<figure>${pic('../../', 'cells', 'Планки с маточниками, в которых пчёлы оставили молочко')}<figcaption>В таких маточниках пчёлы складывают молочко.</figcaption></figure>
<h2>А в дороге?</h2>
<p>В термоконтейнере около +6 °C. Сергей Сокольский из НИИ пчеловодства хранил молочко при такой температуре от 3 до 12 месяцев, а потом кормил им будущих маток. Они выросли такими же, как на свежем.</p>
<p>Но это про перевозку. Дома запас лежит в морозилке, а начатый шприц в холодильнике.</p>
<a class="goods" href="${SHOP}/tproduct/421990074-184694724391-nativnoe-matochnoe-molochko-premium"><img src="../../img/soft-jelly.webp" width="1200" height="835" alt="Пакет маточного молочка Apiland" loading="lazy"><div><h3>Нативное маточное молочко, 12 г</h3><p>Замороженное, едет со льдом.</p><span class="pill">Посмотреть</span></div></a>
</div>
</article>
<section class="band lilac next"><h2>Читайте ещё</h2><ul class="grid">${[diff, royal, facts].map(c => card('../../', c)).join('\n')}</ul></section>`);


// New texts for two live articles that still name the old price. Drafts for Anton to read.
// Live addresses: /blog/pchelinoe-matochnoe-molochko-ot-330-rubley-za-1-gramm and /blog/100-naturalnoe-matochnoe-molochko-cena-300-rubley-za-gramm
const JELLY = `${SHOP}/tproduct/421990074-184694724391-nativnoe-matochnoe-molochko-premium`;
const HONEY = `${SHOP}/tproduct/421990074-203755475843-matochnoe-molochko-v-medu-5-g-matochnogo`;
const goods = `<a class="goods" href="${JELLY}"><img src="../../img/soft-jelly.webp" width="1200" height="835" alt="Пакет маточного молочка Apiland" loading="lazy"><div><h3>Нативное маточное молочко, 12 г</h3><p>Замороженное, едет со льдом.</p><span class="pill">Посмотреть</span></div></a>`;
const draft = (dir, title, desc, intro, cover, body, next) => page(`blog/${dir}/index.html`, '../../', title, desc, `
<article>
<div class="hero"><div class="col"><p class="draft">Черновик на проверку. На сайте его ещё нет.</p><a class="back" href="../">Все статьи</a>
<h1>${title}</h1>
<p class="intro">${intro}</p></div></div>
<div class="col">
${pic('../../', ...cover, 'class="cover" fetchpriority="high"')}
${body}
${goods}
</div>
</article>
<section class="band lilac next"><h2>Читайте ещё</h2><ul class="grid">${next.map(c => card('../../', c)).join('\n')}</ul></section>`);
const price = ['../cena-za-gramm/', 'syringes', 'Шприцы с маточным молочком', 'Сколько стоит маточное молочко за грамм', 'Как сравнить предложения.'];
const collect = ['../kak-sobirayut/', 'bees-cups', 'Пчёлы на мисочках с маточным молочком', 'Почему маточное молочко трудно собрать', 'Как его собирают и везут.'];

draft('cena-za-gramm', 'Сколько стоит маточное молочко за грамм', 'Из чего складывается цена маточного молочка и как сравнить предложения.',
  'Продавцы указывают цену по-разному: за шприц, за банку, за курс. Показываем, как посчитать цену грамма и что ещё проверить.',
  ['syringes', 'Шприцы с маточным молочком'], `
<div class="short"><h2>Коротко</h2><ul><li>У нас грамм стоит 675 ₽, если взять 12 г.</li><li>Чем больше упаковка, тем дешевле грамм.</li><li>Сравнивайте нативное молочко с нативным, а не с сухим.</li></ul></div>
<h2>Цена грамма у нас</h2>
<p>Мы продаём нативное молочко в шприцах по 1 г. Нативное значит, что его не сушили и ничего в него не добавляли.</p>
<dl class="rows"><div><dt>4 г за 3 000 ₽</dt><dd>750 ₽ за грамм, только в Москве</dd></div><div><dt>12 г за 8 100 ₽</dt><dd>675 ₽ за грамм</dd></div><div><dt>24 г за 15 000 ₽</dt><dd>625 ₽ за грамм</dd></div><div><dt>36 г за 21 000 ₽</dt><dd>около 583 ₽ за грамм</dd></div></dl>
<p>Это цены на 17 декабря 2026 года, без доставки. Сегодняшняя цена указана <a href="${JELLY}">на странице маточного молочка</a>.</p>
<h2>За что вы платите</h2>
<p>В одной восковой мисочке молочка доли грамма. В исследовании 2020 года за три дня набиралось в среднем 0,32 г. При таком сборе на 12 г нужно почти сорок мисочек.</p>
<p>Потом молочко надо сохранить. Мы замораживаем его на пасеке и отправляем со льдом. Подробнее в статье <a href="../kak-sobirayut/">«Почему маточное молочко трудно собрать»</a>.</p>
<h2>Как сравнить предложения</h2>
<h3>Разделите цену на граммы</h3>
<p>Считайте граммы самого молочка, а не вес банки или число шприцев.</p>
<h3>Уточните, нативное оно или сухое</h3>
<p>Из сухого убрали воду, поэтому грамм сухого и грамм нативного нельзя сравнивать напрямую.</p>
<h3>В смеси с мёдом ищите вес молочка</h3>
<p>Например, в нашей банке <a href="${HONEY}">маточного молочка в меду</a> 500 г, из них молочка 5 г, остальное мёд. Это другой продукт, и цену его грамма с нативным не сравнивают.</p>
<h3>Прибавьте доставку</h3>
<p>Нативному молочку нужен холод в дороге. <a href="${SHOP}/delivery">Условия доставки</a> лучше посмотреть до заказа.</p>
<h3>Спросите о пасеке</h3>
<p>Где собрали молочко, когда и как его хранили. Если цена намного ниже, чем у других, начните с этих вопросов.</p>
<h2>На сколько хватает 12 г</h2>
<p>Порция для взрослого 0,3 г в день, это три деления на шприце. Значит, 12 г хватает на 40 дней.</p>
<p>Маточное молочко может вызвать аллергию. Перед применением посоветуйтесь с врачом, особенно при беременности и кормлении. Порцию для ребёнка назначает только врач.</p>`, [collect, diff, royal]);

draft('kak-sobirayut', 'Почему маточное молочко трудно собрать', 'Как собирают маточное молочко и почему его непросто перевезти.',
  'Пчёлы кладут молочко понемногу, в маленькие восковые мисочки. Пчеловоду нужно собрать его вовремя и сразу убрать в холод.',
  ['bees-cups', 'Пчёлы на мисочках с маточным молочком'], `
<div class="short"><h2>Коротко</h2><ul><li>В одной мисочке доли грамма.</li><li>Собирают его, пока личинкам не больше трёх суток.</li><li>В тепле долго держать нельзя, поэтому его сразу замораживают.</li></ul></div>
<h2>Что это такое</h2>
<p>Маточное молочко выделяют молодые рабочие пчёлы. Они кормят им личинок, а матку всю её жизнь. Это густая масса, белая с желтоватым оттенком, кисловатая и слегка жгучая.</p>
<h2>Как его собирают</h2>
<h3>1. Рамка</h3>
<p>Пчеловод ставит в улей рамку с мисочками. В каждой лежит молодая личинка.</p>
<h3>2. Пчёлы</h3>
<p>Пчёлы наполняют мисочки молочком, чтобы вырастить из личинок маток.</p>
<h3>3. Сбор</h3>
<p>Пчеловод достаёт рамку, убирает личинок и собирает молочко. По ГОСТу личинкам в это время должно быть не больше трёх суток.</p>
<figure>${pic('../../', 'cells', 'Планки с мисочками, в которых пчёлы оставили молочко')}<figcaption>В таких мисочках пчёлы оставляют молочко.</figcaption></figure>
<h2>Почему его так мало</h2>
<p>В исследовании 2020 года в мисочке за три дня набиралось в среднем 0,32 г. Если считать по нему, нужно вот сколько мисочек:</p>
<figure class="nums"><dl><div><dt>На шприц, 1 г</dt><dd>больше 3</dd></div><div><dt>На 12 г</dt><dd>почти 40</dd></div></dl><figcaption>Измеряли на другой пасеке: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7478805">Al-Kahtani, Taha, PLOS ONE, 2020</a>. Наш сбор зависит от погоды и цветения.</figcaption></figure>
<h2>Почему нужен холод</h2>
<p>ГОСТ советует держать молочко в комнате не дольше двух часов. Мы замораживаем его прямо на пасеке и храним замороженным до отправки.</p>
<p>В дороге его тоже надо держать в холоде, поэтому <a href="${JELLY}">нативное маточное молочко</a> едет в термосе или термоконтейнере со льдом. Если такой доставки нет, можно взять <a href="${HONEY}">молочко в меду</a>: ему лёд в дороге не нужен.</p>
<figure>${pic('../../', 'icebox', 'Термобокс с хладагентом')}<figcaption>Термобокс с хладагентом.</figcaption></figure>
<h2>Что спросить у продавца</h2>
<p>С какой пасеки молочко, когда его собрали, как хранили и как повезут. Как сравнить цены, рассказываем в статье <a href="../cena-za-gramm/">«Сколько стоит маточное молочко за грамм»</a>.</p>
<p>Маточное молочко может вызвать аллергию. Перед применением посоветуйтесь с врачом, особенно при беременности и кормлении.</p>`, [price, royal, facts]);
