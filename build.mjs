// Writes the four pages. Run: node build.mjs. Prices were read on apiland.ru on 2026-12-16.
import fs from 'fs';
const SHOP = 'https://apiland.ru', CAT = SHOP + '/#rec661806617', P = SHOP + '/tproduct/421990074-';
const url = { jelly: P + '184694724391-nativnoe-matochnoe-molochko-premium', mix: P + '203755475843-matochnoe-molochko-v-medu-5-g-matochnogo', drone: P + '336011236511-nativnoe-trutnevoe-molochko', perga: P + '965666259161-pchelinaya-perga', pergaHoney: P + '649357215712-perga-v-medu', pollen: P + '998531821091-piltsa-tsvetochnaya', honey: P + '489470926081-myod-raznotrave-eko-1-litr' };
const size = { brood: [1100, 619], bag: [1240, 859], logo: [320, 147], 'jelly-honey': [900, 900], drone: [1050, 700], syringes: [837, 560], 'bag-photo': [1050, 700], pollen: [636, 636], 'pollen-tray': [960, 1280], perga: [426, 600], 'perga-jar': [467, 700], honey: [1100, 1067], 'honey-jar': [900, 1198], 'perga-honey': [900, 975], jars: [1680, 974], keeper: [1800, 1202], river: [1800, 788], field: [1600, 900], apiary: [1200, 801], cells: [1500, 844], 'cells-frame': [1500, 844] };
const img = (n, alt, o = '') => `<img src="../img/${n}.webp" width="${size[n][0]}" height="${size[n][1]}" alt="${alt}" ${o || 'loading="lazy"'}>`;
const rub = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' ') + ' ₽';
const checked = '<p class="checked">Цены на 16 декабря 2026 года. Окончательная цена указана на странице товара.</p>';
const rows = r => `<dl class="rows">${r.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
const frozen = [['Москва, внутри МКАД', '600 ₽, 1–2 дня'], ['Московская область', '1 000 ₽ и билеты на транспорт, 1–2 дня'], ['Другие регионы', 'СДЭК, 2–6 дней: по тарифу и 850 ₽ за металлический термос'], ['Самовывоз', 'Южное Бутово, бесплатно']];
const dry = ['Мёд, перга, пыльца', 'От 152 ₽ по Москве, от 200 ₽ в регионы'];
const page = (id, title, desc, body) => fs.writeFileSync(`${id}/index.html`, `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="stylesheet" href="../base.css">
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="top">
<a class="logo" href="#top" aria-label="Apiland, в начало страницы">${img('logo', 'Apiland', ' ')}</a>
<nav aria-label="Главное меню"><a href="#keeper">О пасеке</a><a href="#delivery">Доставка</a><a href="#contacts">Контакты</a><a class="button" href="${CAT}">Каталог</a></nav>
</header>
<main id="top">
${body}
</main>
<footer id="contacts">
<div><p>Спросите, что есть сейчас. С 9:00 до 19:00, без выходных.</p><a class="phone" href="tel:+74952042802">+7 (495) 204-28-02</a><br><a class="mail" href="mailto:info@apiland.ru">info@apiland.ru</a></div>
<p class="medicine">Товары не являются лекарственными средствами и не предназначены для лечения заболеваний.</p>
<nav aria-label="Разделы магазина"><a href="${CAT}">Каталог</a><a href="${SHOP}/about">О нас</a><a href="${SHOP}/delivery">Доставка</a><a href="${SHOP}/iplundin">Политика, оферта и реквизиты</a></nav>
<small><span>Индивидуальный предприниматель Лундин Антон Сергеевич</span><span>ИНН 772472053902, ОГРНИП 313774624901132</span></small>
</footer>
</body>
</html>
`);

// A
const A = [
  ['jelly', 'bag-photo', 'Пакет маточного молочка Apiland', rub(8100), 'Нативное маточное молочко', 'Густое, с кислинкой, сбор июня 2026 года. Замораживаем прямо на пасеке и везём со льдом. 12 г хватает на 40 дней.', 'Взять на 40 дней', 'big'],
  ['drone', 'brood', 'Рамка с трутневым расплодом на пасеке', rub(6000), 'Трутневое молочко', 'С мёдом один к одному, 250 мл. Едет со льдом.', 'Взять 250 мл', ''],
  ['honey', 'honey', 'Литровая банка мёда и веточка полевых цветов', rub(1600), 'Мёд «Разнотравье»', '1 литр, 1,4 кг. Донник и десятки луговых трав.', 'Взять литр', 'white'],
  ['pollen', 'pollen', 'Баночка жёлтой пыльцы', rub(300), 'Весенняя пыльца', '65 г. Ива и одуванчик, сбор мая 2026 года.', 'Попробовать', 'white'],
  ['perga', 'perga', 'Гранулы перги в открытой банке', rub(1500), 'Перга', '110 г. По вкусу напоминает ржаной хлеб.', 'Взять банку', ''],
  ['mix', 'jelly-honey', 'Банка маточного молочка с мёдом на фоне ульев', rub(4000), 'Маточное молочко в меду', '500 г, хватает на месяц. Доедет без льда.', 'Взять банку', ''],
  ['pergaHoney', 'perga-honey', 'Баночка перги в меду', rub(800), 'Перга в меду', '100 мл. Две вещи из улья в одной банке.', 'К чаю', 'white'],
];
page('a', 'Apiland: мёд, перга и маточное молочко с пасеки', 'Вариант A главной страницы', `
<div class="hero">
<h1>Покупайте у пчеловода, а не у перекупщика</h1>
<p>Маточное молочко, мёд, перга и пыльца 2026 года с пасеки Антона Лундина под Юхновом. Доставим по всей России.</p>
<nav class="chips" aria-label="Товары"><a href="#jelly">Маточное молочко</a><a href="#honey">Мёд</a><a href="#perga">Перга</a><a href="#pollen">Пыльца</a><a href="#drone">Трутневое молочко</a></nav>
<div class="jars">${img('jars', 'Четыре банки Bee Honey с пергой и мёдом', 'fetchpriority="high"')}</div>
</div>
<section class="shelf" id="goods">
<h2>Часто заказывают</h2>
<p class="soft">По заказам на apiland.ru за последний год.</p>
<ul class="goods">
${A.map(([k, pic, alt, price, name, text, go, cls]) => `<li id="${k}"${cls === 'big' ? ' class="big"' : ''}><a href="${url[k]}"><figure${cls === 'white' ? ' class="white"' : ''}>${img(pic, alt)}</figure><span class="tag">${price}</span><div class="text"><h3>${name}</h3><p>${text}</p></div><span class="go">${go}</span></a></li>`).join('\n')}
</ul>
<div class="all"><div><h3>На полке есть ещё</h3><p class="soft">Мёд в рамке, забрус и другие продукты пасеки.</p></div><a class="button" href="${CAT}">Открыть весь каталог</a></div>
${checked}
</section>
<section class="keeper" id="keeper">
${img('keeper', 'Пчеловод Антон Лундин держит рамку с пчёлами')}
<div><h2>За каждую банку отвечает Антон Лундин</h2><p>Он зооинженер, диплом писал о маточном молочке. С 2013 года его пасека стоит под Юхновом, рядом с национальным парком «Угра». Ульи не перевозят с места на место.</p><p>Apiland остаётся небольшой семейной компанией: сами контролируем всё от сбора до доставки.</p><a class="more" href="${SHOP}/about">Как устроена пасека</a></div>
</section>
<section class="delivery" id="delivery">
<div><h2>Замороженное едет со льдом</h2><p class="soft">Маточное и трутневое молочко упаковываем в термосумку или металлический термос. Остальное доставить проще и дешевле.</p></div>
<div>${rows([...frozen, dry])}<a class="more" href="${SHOP}/delivery">Все способы и цены</a></div>
</section>`);

// B
const B = [
  ['Май', 'pollen', 'pollen-tray', 'Пыльца в лотке на пасеке', 'Первая пыльца после зимы', 'Зацветают ива и одуванчик, и пчёлы несут первую в году пыльцу.', rub(300), 'банка 65 г', 'Попробовать пыльцу', ''],
  ['Июнь', 'jelly', 'cells', 'Маточники на рамке над открытым ульем', 'Нативное маточное молочко', 'Густое, с кислинкой. Антон достаёт его из маточников и замораживает прямо на пасеке. 12 г хватает на 40 дней.', rub(8100), '12 г', 'Взять на 40 дней', 'main'],
  ['Август', 'honey', 'honey', 'Литровая банка мёда и веточка полевых цветов', 'Мёд «Разнотравье»', 'Всё лето в одной банке: донник и десятки луговых трав вокруг пасеки. Промышленных посевов рядом нет.', rub(1600), '1 литр', 'Взять литр мёда', 'jar'],
  ['Октябрь', 'perga', 'perga', 'Гранулы перги в открытой банке', 'Перга', 'Пыльца, которую пчёлы сами уложили в соты и закрыли мёдом. По вкусу напоминает ржаной хлеб.', rub(1500), 'банка 110 г', 'Взять пергу', ''],
];
page('b', 'Apiland: урожай 2026 года с семейной пасеки', 'Вариант B главной страницы', `
<div class="hero">
<picture><source media="(min-width: 700px)" srcset="../img/anton-wide.webp"><img src="../img/anton-tall.webp" width="1000" height="1778" alt="Пчеловод Антон Лундин с рамкой сот на своей пасеке" fetchpriority="high"></picture>
<h1>Лето 2026 года уже в банках</h1>
<p>Пчеловод Антон Лундин собрал его под Юхновом: от майской пыльцы до октябрьской перги. Привезём вам домой.</p>
<a class="button pale" href="#year">Выбрать свой месяц</a>
</div>
<section class="year" id="year">
<h2>Что собрали за год</h2>
<p class="soft">Эти продукты часто заказывают. У каждого свой месяц.</p>
<ol class="months">
${B.map(([m, k, pic, alt, name, text, price, unit, go, cls]) => `<li${cls === 'main' ? ' class="main"' : ''}><a href="${url[k]}"><span class="month">${m}</span><figure${cls === 'jar' ? ' class="jar"' : ''}>${img(pic, alt)}</figure><div class="body"><h3>${name}</h3><p>${text}</p><span class="price">${price} <small>${unit}</small></span><span class="go">${go}</span></div></a></li>`).join('\n')}
</ol>
<div class="also"><h3>Ещё часто берут</h3><ul>
<li><a href="${url.drone}">${img('brood', 'Рамка с трутневым расплодом на пасеке')}<div><b>Трутневое молочко с мёдом</b><span class="soft">Один к одному, 250 мл</span><span class="price">${rub(6000)}</span></div></a></li>
<li><a href="${url.mix}">${img('jelly-honey', 'Банка маточного молочка с мёдом на фоне ульев')}<div><b>Маточное молочко в меду</b><span class="soft">500 г на месяц, доедет без льда</span><span class="price">${rub(4000)}</span></div></a></li>
</ul><a class="button" href="${CAT}">Открыть весь каталог</a></div>
${checked}
</section>
<section class="keeper" id="keeper">
<div><h2>Написал диплом о маточном молочке. И завёл пасеку</h2><p>Меня зовут Антон Лундин, я зооинженер и пчеловод. Моя основная пасека стоит в старинной деревне под Юхновом, рядом с национальным парком «Угра».</p><p class="soft">Мы небольшая семейная компания. Я собираю продукты, слежу за ними до самой доставки и учу других пчеловодов.</p></div>
${img('keeper', 'Антон Лундин держит рамку с пчёлами')}
<ol class="life"><li><b>2003</b><span class="soft">Выбирает пчеловодство в Ветеринарной академии</span></li><li><b>2013</b><span class="soft">Перевозит пасеку в Калужскую область</span></li><li><b>Сейчас</b><span class="soft">Собирает урожай под Юхновом и обучает пчеловодов</span></li></ol>
</section>
<img class="wide" src="../img/river.webp" width="1800" height="788" alt="Лесная река летом" loading="lazy">
<section class="delivery" id="delivery">
<div><h2>С пасеки до вашей двери</h2><p class="soft visit">Маточное и трутневое молочко едет замороженным, со льдом.</p><p class="soft visit">Хотите увидеть всё сами? Приезжайте на пасеку, только сначала позвоните.</p></div>
<div>${rows([...frozen, dry])}<a class="more" href="${SHOP}/delivery">Все способы и цены</a></div>
</section>`);

// C
const C = [
  ['drone', 'brood', 'Рамка с трутневым расплодом на пасеке', 'Трутневое молочко с мёдом', 'Один к одному, 250 мл. Тоже едет со льдом.', rub(6000), ''],
  ['mix', 'jelly-honey', 'Банка маточного молочка с мёдом на фоне ульев', 'Маточное молочко в меду', '5 г молочка и 495 г мёда. Доедет без льда, хватает на месяц.', rub(4000), ''],
  ['honey', 'honey', 'Литровая банка мёда и веточка полевых цветов', 'Мёд «Разнотравье»', '1 литр. Донник и десятки луговых трав рядом с «Угрой».', rub(1600), 'contain'],
  ['perga', 'perga', 'Гранулы перги в открытой банке', 'Перга', '110 г, сбор октября 2026 года. По вкусу напоминает ржаной хлеб.', rub(1500), ''],
  ['pollen', 'pollen', 'Баночка жёлтой пыльцы', 'Весенняя пыльца', '65 г, ива и одуванчик, сбор мая 2026 года.', rub(300), ''],
];
page('c', 'Apiland: нативное маточное молочко с пасеки', 'Вариант C главной страницы', `
<div class="hero">
<h1><span>12 граммов.</span><span>40 дней.</span><span>Одна пасека.</span></h1>
${img('bag', 'Пакет нативного маточного молочка Apiland', 'fetchpriority="high"').replace('<img', '<img class="bag"')}
<p class="lead"><b class="name">Нативное маточное молочко.</b> Густое, с кислинкой, сбор июня 2026 года. Заморожено на пасеке, едет к вам со льдом.</p>
<fieldset><legend>Сколько взять?</legend>
<label><input type="radio" name="w" checked data-p="${rub(8100)}" data-w="12 г" data-s="По 300 мг в день хватает на 40 дней."> 12 г<small>${rub(8100)}</small></label>
<label><input type="radio" name="w" data-p="${rub(15000)}" data-w="24 г" data-s="На ${rub(1200)} меньше, чем две упаковки по 12 г."> 24 г<small>${rub(15000)}</small></label>
<label><input type="radio" name="w" data-p="${rub(21000)}" data-w="36 г" data-s="На ${rub(3300)} меньше, чем три упаковки по 12 г."> 36 г<small>${rub(21000)}</small></label>
</fieldset>
<p class="save" aria-live="polite">По 300 мг в день хватает на 40 дней.</p>
<a class="button pale" id="buy" href="${url.jelly}">Взять 12 г за ${rub(8100)}</a>
</div>
<section class="others" id="goods">
<div><h2>Что ещё берут с нашей пасеки</h2><p class="soft">Эти пять продуктов тоже часто заказывают.</p></div>
<ul class="list">
${C.map(([k, pic, alt, name, text, price, cls]) => `<li><a href="${url[k]}"><figure${cls ? ` class="${cls}"` : ''}>${img(pic, alt)}</figure><div><h3>${name}</h3><p>${text}</p></div><span class="price">${price}</span></a></li>`).join('\n')}
</ul>
<a class="button" href="${CAT}">Открыть весь каталог</a>
</section>
<section class="what">
${img('cells', 'Маточники на рамке над открытым ульем').replace('<img', '<img class="pic"')}
<div><h2>Из улья в морозилку. Без порошка и капсул</h2><p>Маточным молочком пчёлы кормят личинок и матку. Нативное значит в исходном виде: каким достали из улья, таким и заморозили.</p>
${rows([['На вкус', 'Кисловатое, вяжущее, слегка жгучее'], ['В упаковке', '12 шприцев по 1 г: легко отмерить порцию'], ['Хранить', 'В морозилке при −18 °C или холоднее'], ['Не подходит', 'При аллергии на продукты пчеловодства. Перед применением посоветуйтесь с врачом']])}
${checked}</div>
</section>
<section class="keeper" id="keeper">
${img('keeper', 'Пчеловод Антон Лундин держит рамку с пчёлами')}
<div><h2>Антон Лундин изучал молочко ещё в академии</h2><p>Зооинженер, диплом о том, как получают маточное молочко. С 2013 года его семейная пасека стоит под Юхновом, рядом с национальным парком «Угра».</p><p class="soft">Там же Антон собирает мёд, пергу и пыльцу и учит других пчеловодов.</p><a class="more" href="${SHOP}/about">Как устроена пасека</a></div>
</section>
<section class="cold" id="delivery">
<h2>Растает в дороге? Отправим новое</h2>
<ol class="way"><li><h3>Замораживаем</h3><p>Прямо на пасеке, в Калужской области.</p></li><li><h3>Везём со льдом</h3><p>В металлическом термосе или термоконтейнере.</p></li><li><h3>Отвечаем за результат</h3><p>Доставка задержалась и маточное молочко растаяло? Новое отправим за свой счёт.</p></li></ol>
${rows([...frozen, dry])}
<a class="more" href="${SHOP}/delivery">Все способы и цены</a>
</section>
<script>
document.querySelectorAll('[name=w]').forEach(function (r) { r.addEventListener('change', function () {
  document.getElementById('buy').textContent = 'Взять ' + r.dataset.w + ' за ' + r.dataset.p;
  document.querySelector('.save').textContent = r.dataset.s; }); });
</script>`);

// Start page
fs.writeFileSync('index.html', `<!DOCTYPE html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>Apiland: три варианта главной</title><link rel="stylesheet" href="base.css">
<style>main{padding:48px var(--pad) 80px;max-width:1100px}h1{font-size:clamp(2.4rem,7vw,5rem)}h1+p{margin-top:18px}ul{margin-top:40px}li a{display:grid;gap:8px;padding:24px 0;border-top:1px solid var(--rule);text-decoration:none}li:last-child a{border-bottom:1px solid var(--rule)}li a:hover h2{text-decoration:underline;text-decoration-color:var(--hot);text-decoration-thickness:3px;text-underline-offset:8px}h2{font-size:clamp(1.7rem,4vw,3rem)}</style></head>
<body><main><h1>Три варианта главной</h1><p class="soft">Макеты для магазина apiland.ru. Кнопки товаров ведут в настоящий магазин.</p>
<ul><li><a href="a/"><h2>A. Прилавок</h2><p>Короткий первый экран, товары и цены сразу под ним.</p></a></li><li><a href="b/"><h2>B. Год на пасеке</h2><p>Сначала пчеловод, потом продукты по месяцам сбора.</p></a></li><li><a href="c/"><h2>C. Главный продукт</h2><p>Маточное молочко крупно, вес можно выбрать сразу.</p></a></li></ul></main></body></html>
`);
