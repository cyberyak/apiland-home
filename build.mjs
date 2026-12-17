// Writes the start page and the designs a to d. The calm first versions in v1/ are finished files. Run: node build.mjs. Prices were read on apiland.ru on 2026-12-16.
import fs from 'fs';
const SHOP = 'https://apiland.ru', CAT = SHOP + '/#rec661806617', P = SHOP + '/tproduct/421990074-';
const url = { jelly: P + '184694724391-nativnoe-matochnoe-molochko-premium', mix: P + '203755475843-matochnoe-molochko-v-medu-5-g-matochnogo', drone: P + '336011236511-nativnoe-trutnevoe-molochko', perga: P + '965666259161-pchelinaya-perga', pergaHoney: P + '649357215712-perga-v-medu', pollen: P + '998531821091-piltsa-tsvetochnaya', honey: P + '489470926081-myod-raznotrave-eko-1-litr' };
const size = { 'soft-jelly': [1200, 835], 'soft-drone': [1200, 879], 'soft-honey': [760, 1279], 'soft-pollen': [720, 588], 'soft-perga': [700, 883], 'soft-pergahoney': [700, 961], 'soft-mix': [800, 897], cups: [1000, 750], brood: [1100, 619], 'anton-yard': [1500, 844], 'cut-anton': [985, 1066], 'cut-mix': [700, 815], 'cut-drone': [832, 611], 'cut-jelly': [827, 573], 'cut-honey': [560, 975], 'cut-honeyflowers': [900, 1009], 'cut-pollen': [476, 394], 'cut-perga': [325, 425], 'cut-pergaopen': [426, 518], 'cut-pergahoney': [560, 795], 'cut-keeper': [1263, 1038], 'cut-syringes': [746, 316], bag: [1240, 859], logo: [320, 147], 'jelly-honey': [900, 900], drone: [1050, 700], syringes: [837, 560], 'bag-photo': [1050, 700], pollen: [636, 636], 'pollen-tray': [960, 1280], perga: [426, 600], 'perga-jar': [467, 700], honey: [1100, 1067], 'honey-jar': [900, 1198], 'perga-honey': [900, 975], jars: [1680, 974], keeper: [1800, 1202], river: [1800, 788], field: [1600, 900], apiary: [1200, 801], cells: [1500, 844], 'cells-frame': [1500, 844] };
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
<div><p>Спросите, что есть сейчас. С 10:00 до 20:00, без выходных.</p><a class="phone" href="tel:+74952042802">+7 (495) 204-28-02</a><br><a class="mail" href="mailto:info@apiland.ru">info@apiland.ru</a></div>
<p class="medicine">Товары не являются лекарственными средствами и не предназначены для лечения заболеваний.</p>
<nav aria-label="Разделы магазина"><a href="${CAT}">Каталог</a><a href="${SHOP}/about">О нас</a><a href="${SHOP}/delivery">Доставка</a><a href="${SHOP}/iplundin">Политика, оферта и реквизиты</a></nav>
<small><span>Индивидуальный предприниматель Лундин Антон Сергеевич</span><span>ИНН 772472053902, ОГРНИП 313774624901132</span></small>
</footer>
</body>
</html>
`);

const lead = 'Маточное молочко, мёд, перга и пыльца. Собираем сами под Юхновом, привозим по всей России.';
const hits = 'По заказам на apiland.ru за последний год.';

// A
const A = [
  ['jelly', 'jelly', 'Пакет маточного молочка Apiland', rub(8100), 'Нативное маточное молочко', 'Густое, с кислинкой, сбор июня 2026 года. Едет со льдом. 12 г хватает на 40 дней.', 'Взять на 40 дней', 'jelly full', 'lilac'],
  ['drone', 'drone', 'Пакет трутневого молочка Apiland', rub(6000), 'Трутневое молочко', 'Смесь с мёдом, 250 г', 'Взять', '', 'sky'],
  ['honey', 'honey', 'Литровая банка мёда', rub(1600), 'Мёд «Разнотравье»', 'Литр, 1,4 кг. Донник и десятки луговых трав', 'Взять литр', 'tall', 'orange'],
  ['pollen', 'pollen', 'Баночка жёлтой пыльцы', rub(300), 'Весенняя пыльца', '65 г. Ива и одуванчик, май 2026', 'Попробовать', '', 'pink'],
  ['perga', 'perga', 'Баночка перги', rub(1500), 'Перга', '110 г. На вкус как ржаной хлеб', 'Взять', '', 'green'],
  ['pergaHoney', 'pergahoney', 'Баночка перги в меду', rub(800), 'Перга в меду', '100 мл. Две вещи из улья в одной банке', 'Взять к чаю', '', 'sky'],
  ['mix', 'mix', 'Банка маточного молочка с мёдом, подписанная от руки', rub(4000), 'Маточное молочко в меду', '500 г, хватает на месяц. Доедет без льда.', 'Взять банку', 'mix full', 'yellow'],
];
const crowd = [['pollen', 'pollen', 'Весенняя пыльца', 300, 23], ['honey', 'honey', 'Мёд', 1600, 27], ['mix', 'mix', 'Маточное молочко в меду', 4000, 33], ['perga', 'perga', 'Перга', 1500, 24]];
page('a', 'Apiland. Сделано пчёлами', 'Вариант A главной страницы', `
<div class="hero">
<h1><span>Сделано</span><span>пчёлами.</span></h1>
<div class="pitch"><p>${lead}</p><a class="button" href="#goods">Выбрать продукт</a></div>
<div class="crowd">${crowd.map(([k, pic, name, p, w]) => `<a href="${url[k]}" style="width:${w}%" aria-label="${name}, ${rub(p)}">${img('cut-' + pic, '', 'fetchpriority="high"')}<span class="sticker">${rub(p)}</span></a>`).join('')}</div>
</div>
<div class="strip" aria-hidden="true"><p>Молочко • Мёд • Перга • Пыльца • Забрус • Мёд в рамке • Молочко • Мёд • Перга • Пыльца • Забрус • Мёд в рамке • Молочко • Мёд • Перга • Пыльца</p></div>
<section class="hits" id="goods">
<header><h2>Хиты пасеки</h2><p>${hits}</p></header>
<ul class="bento">
${A.map(([k, pic, alt, price, name, text, go, cls, c]) => `<li class="${cls}" style="--c:var(--${c})"><a href="${url[k]}"><h3>${name}</h3><p>${text}</p><figure>${img('cut-' + pic, alt)}</figure><span class="price">${price}</span><span class="pill">${go}</span></a></li>`).join('\n')}
</ul>
<div class="all"><p class="checked">Цены на 16 декабря 2026 года. Окончательная цена указана на странице товара.</p><a class="button" href="${CAT}">Открыть весь каталог</a></div>
</section>
<section class="keeper" id="keeper">
<div><h2>Антон отвечает за каждую банку</h2><p>Антон Лундин, зооинженер. Диплом писал о маточном молочке, с 2013 года держит пасеку под Юхновом, рядом с национальным парком «Угра».</p><p>Компания семейная и небольшая. Всё, от сбора до доставки, под его контролем.</p><a class="more" href="${SHOP}/about">Как устроена пасека</a></div>
${img('cut-keeper', 'Пчеловод Антон Лундин держит рамку с пчёлами')}
</section>
<section class="delivery" id="delivery">
<div><h2>Холодное едет со льдом</h2><p>Маточное и трутневое молочко упаковываем в термосумку или металлический термос. Остальное доставить проще и дешевле.</p></div>
<div>${rows([...frozen, dry])}<a class="more" href="${SHOP}/delivery">Все способы и цены</a></div>
</section>`);

// B: s and d are the sizes of the month's name on a phone and on a computer
const B = [
  ['Май', 'pollen', 'pollen', 'Баночка жёлтой пыльцы', 'Первая пыльца после зимы', 'Зацвели ива и одуванчик, и пчёлы понесли первую в году пыльцу.', rub(300), 'банка 65 г', 'Попробовать пыльцу', '--c:var(--yellow);--s:60vw;--d:23vw;--m:.17em', ''],
  ['Июнь', 'jelly', 'jelly', 'Пакет маточного молочка Apiland', 'Нативное маточное молочко', 'Густое, с кислинкой. Заморожено прямо на пасеке, едет со льдом. Хватает на 40 дней.', rub(8100), '12 г', 'Взять на 40 дней', '--c:var(--lilac);--s:44vw;--d:18.4vw', 'bag'],
  ['Август', 'honey', 'honeyflowers', 'Литровая банка мёда и веточка полевых цветов', 'Мёд «Разнотравье»', 'Целое лето в одной банке: донник и десятки луговых трав.', rub(1600), '1 литр', 'Взять литр мёда', '--c:var(--orange);--s:37vw;--d:15vw', ''],
  ['Октябрь', 'perga', 'round', 'Гранулы перги в открытой банке', 'Перга', 'Пыльца, которую пчёлы сами уложили в соты и закрыли мёдом. На вкус как ржаной хлеб.', rub(1500), 'банка 110 г', 'Взять пергу', '--c:var(--green);--t:var(--pink);--pt:var(--green);--s:31vw;--d:12.4vw', 'round'],
];
page('b', 'Apiland. Пчёлы не торопятся. Мы тоже', 'Вариант B главной страницы', `
<div class="hero">
<h1><span>Пчёлы</span> <span>не торопятся.</span> <span>Мы тоже.</span></h1>
${img('cut-anton', 'Пчеловод Антон Лундин с рамкой сот', 'fetchpriority="high"').replace('<img', '<img class="anton"')}
<div class="pitch"><p>У каждого продукта свой месяц. Собираем сами под Юхновом, привозим по всей России.</p><a class="button" href="#goods">Выбрать продукт</a></div>
</div>
<section class="year" id="goods">
<header><h2>Хиты пасеки</h2><p>${hits}<br>Сбор 2026 года, месяц за месяцем.</p></header>
<ol class="months">
${B.map(([m, k, pic, alt, name, text, price, unit, go, st, cls]) => `<li style="${st}"><a href="${url[k]}"><span class="word">${m}</span>${img(pic === 'round' ? 'perga' : 'cut-' + pic, alt).replace('<img', `<img class="${cls}"`)}<div class="info"><h3>${name}</h3><p>${text}</p><span class="price">${price} <small>${unit}</small></span><span class="pill">${go}</span></div></a></li>`).join('\n')}
</ol>
<div class="also">
<a href="${url.drone}" style="--c:var(--pink)">${img('cut-drone', 'Пакет трутневого молочка Apiland')}<div class="info"><h3>Трутневое молочко с мёдом</h3><p>Смесь с мёдом, 250 г. Едет со льдом.</p><span class="price">${rub(6000)}</span><span class="pill">Взять 250 г</span></div></a>
<a href="${url.mix}" style="--c:var(--yellow)">${img('cut-mix', 'Банка маточного молочка с мёдом, подписанная от руки')}<div class="info"><h3>Маточное молочко в меду</h3><p>500 г, хватает на месяц. Доедет без льда.</p><span class="price">${rub(4000)}</span><span class="pill">Взять банку</span></div></a>
</div>
<div class="all"><a class="button" href="${CAT}">Открыть весь каталог</a>${checked}</div>
</section>
<section class="keeper" id="keeper">
${img('keeper', 'Антон Лундин держит рамку с пчёлами')}
<h2><span>Антон</span> <span>Лундин</span></h2>
<div class="tell"><div><p>Зооинженер и пчеловод. Диплом написал о маточном молочке, а потом завёл свою пасеку: в старинной деревне под Юхновом, рядом с национальным парком «Угра».</p><p>Компания семейная и небольшая.</p></div>
<ol class="life"><li><b>2003</b>Выбирает пчеловодство в Ветеринарной академии</li><li><b>2013</b>Перевозит пасеку в Калужскую область</li><li><b>Сейчас</b>Собирает урожай и учит других пчеловодов</li></ol></div>
</section>
<section class="delivery" id="delivery">
<div><h2>А вот везём быстро</h2><p>По Москве за 1–2 дня. Маточное и трутневое молочко едет замороженным, со льдом.</p></div>
<div>${rows([...frozen, dry])}<a class="more" href="${SHOP}/delivery">Все способы и цены</a></div>
</section>`);

// C
const C = [
  ['drone', 'drone', 'Пакет трутневого молочка Apiland', 'Трутневое молочко', 'Смесь с мёдом, 250 г. Едет со льдом.', rub(6000), 'Взять 250 г', 'ice'],
  ['mix', 'mix', 'Банка маточного молочка с мёдом, подписанная от руки', 'Маточное молочко в меду', '500 г, хватает на месяц. Доедет без льда.', rub(4000), 'Взять банку', 'coral'],
  ['honey', 'honey', 'Литровая банка мёда', 'Мёд «Разнотравье»', 'Литр. Донник и десятки луговых трав.', rub(1600), 'Взять литр', 'pink'],
  ['perga', 'perga', 'Баночка перги', 'Перга', '110 г. На вкус как ржаной хлеб.', rub(1500), 'Взять пергу', 'blue'],
  ['pollen', 'pollen', 'Баночка жёлтой пыльцы', 'Весенняя пыльца', '65 г. Ива и одуванчик, май 2026 года.', rub(300), 'Попробовать', 'ice'],
];
page('c', 'Apiland. Из улья. И всё', 'Вариант C главной страницы', `
<div class="hero">
<h1><span>Из улья.</span> <span>И всё.</span></h1>
${img('cut-jelly', 'Пакет нативного маточного молочка Apiland', 'fetchpriority="high"').replace('<img', '<img class="bag"')}
<div class="buy">
<p class="lead"><b>Нативное маточное молочко.</b> Густое, с кислинкой, сбор июня 2026 года. Заморожено на пасеке, едет со льдом.</p>
<fieldset><legend>Сколько взять</legend>
<label><input type="radio" name="w" checked data-p="${rub(8100)}" data-w="12 г" data-s="По 300 мг в день хватает на 40 дней."> 12 г<small>${rub(8100)}</small></label>
<label><input type="radio" name="w" data-p="${rub(15000)}" data-w="24 г" data-s="На ${rub(1200)} меньше, чем две упаковки по 12 г."> 24 г<small>${rub(15000)}</small></label>
<label><input type="radio" name="w" data-p="${rub(21000)}" data-w="36 г" data-s="На ${rub(3300)} меньше, чем три упаковки по 12 г."> 36 г<small>${rub(21000)}</small></label>
</fieldset>
<a class="button" id="buy" href="${url.jelly}">Взять 12 г за ${rub(8100)}</a>
<p class="save" aria-live="polite">По 300 мг в день хватает на 40 дней.</p>
</div>
</div>
<section class="hits" id="goods">
<header><h2>Хиты пасеки</h2><p>Кроме маточного молочка часто заказывают вот это.</p></header>
<ul class="rail" tabindex="0" aria-label="Хиты пасеки">
${C.map(([k, pic, alt, name, text, price, go, c]) => `<li><a href="${url[k]}"><figure class="arch" style="--c:var(--${c})">${img('cut-' + pic, alt)}</figure><h3>${name}</h3><p>${text}</p><span class="price">${price}</span><span class="pill">${go}</span></a></li>`).join('\n')}
</ul>
<div class="all"><a class="button" href="${CAT}">Открыть весь каталог</a>${checked}</div>
</section>
<section class="what">
${img('cut-syringes', 'Шприцы с маточным молочком').replace('<img', '<img class="pic"')}
<div><h2>Не порошок. Не капсулы</h2><p>Маточным молочком пчёлы кормят личинок и матку. Нативное значит в исходном виде: каким достали из улья, таким и заморозили.</p>
${rows([['На вкус', 'Кисловатое, вяжущее, слегка жгучее'], ['В упаковке', '12 шприцев по 1 г: легко отмерить порцию'], ['Хранить', 'В морозилке при −18 °C или холоднее'], ['Не подходит', 'При аллергии на продукты пчеловодства. Перед применением посоветуйтесь с врачом']])}</div>
</section>
<section class="keeper" id="keeper">
${img('keeper', 'Пчеловод Антон Лундин держит рамку с пчёлами')}
<div><h2>Антон написал о нём диплом</h2><p>Антон Лундин, зооинженер. Изучал, как получают маточное молочко, а с 2013 года собирает его на своей пасеке под Юхновом, рядом с национальным парком «Угра».</p><a class="more" href="${SHOP}/about">Как устроена пасека</a></div>
</section>
<section class="cold" id="delivery">
<h2>Едет в холоде</h2>
<p class="chill">Отправляем замороженным, со льдом. Если в дороге молочко подтает, оно приедет охлаждённым. Сразу уберите его в холодильник и не замораживайте повторно.</p>
${rows([...frozen, dry])}
<a class="more" href="${SHOP}/delivery">Все способы и цены</a>
</section>
<script>
document.querySelectorAll('[name=w]').forEach(function (r) { r.addEventListener('change', function () {
  document.getElementById('buy').textContent = 'Взять ' + r.dataset.w + ' за ' + r.dataset.p;
  document.querySelector('.save').textContent = r.dataset.s; }); });
</script>`);

// D
const tint = { jelly: 'jelly', drone: 'cool', honey: 'honey', pollen: 'rose', perga: 'sage', pergaHoney: 'sand', mix: 'lilac' };
const quiz = [
  ['cups', 'Десятки восковых стаканчиков на столе', 'Что это рассыпали на столе?', ['Вафельные рожки', 'Маточники', 'Старые соты'], 1, 'Это маточники. В них пчёлы складывают маточное молочко, корм для будущей матки.', 'jelly', `Маточное молочко, ${rub(8100)}`],
  ['brood', 'Рамка с запечатанным расплодом', 'Что пчёлы спрятали за крышечками?', ['Мёд на зиму', 'Запас воска', 'Расплод'], 2, 'Расплод, то есть будущих пчёл. Каждую ячейку запечатали крышечкой.', 'all', 'Посмотреть весь каталог'],
  ['perga', 'Гранулы перги в открытой банке', 'Из чего пчёлы сделали эту пергу?', ['Из пыльцы', 'Из воска', 'Из прополиса'], 0, 'Из пыльцы. Пчёлы сами уложили её в соты и закрыли мёдом. На вкус как ржаной хлеб.', 'perga', `Перга, ${rub(1500)}`],
];
page('d', 'Apiland. Сделано пчёлами', 'Вариант D главной страницы', `
<div class="hero">
<div class="text"><h1><span>Сделано</span><span>пчёлами.</span></h1>
<div class="pitch"><p>${lead}</p><a class="button" href="#goods">Выбрать продукт</a></div></div>
<div class="crowd"><a class="back" href="${url.jelly}" style="width:74%" aria-label="Нативное маточное молочко, 12 г, ${rub(8100)}">${img('soft-jelly', '', 'fetchpriority="high"')}<span class="sticker">${rub(8100)}</span></a>${crowd.map(([k, pic, name, p, w]) => `<a href="${url[k]}" style="width:${w}%" aria-label="${name}, ${rub(p)}">${img('soft-' + pic, '', 'fetchpriority="high"')}<span class="sticker">${rub(p)}</span></a>`).join('')}</div>
</div>
<section class="hits" id="goods">
<header><h2>Хиты пасеки</h2><p class="soft">${hits}</p></header>
<ul class="bento">
${A.map(([k, pic, alt, price, name, text, go, cls]) => `<li class="${cls}" style="--c:var(--${tint[k]})"><a href="${url[k]}"><h3>${name}</h3><p>${text}</p><figure>${img('soft-' + pic, alt)}</figure><span class="price">${price}</span><span class="pill">${go}</span></a></li>`).join('\n')}
</ul>
<div class="all">${checked}<a class="button" href="${CAT}">Открыть весь каталог</a></div>
</section>
<section class="quiz" id="quiz">
<header><h2>Кто тут пчеловод?</h2><p>Три вопроса. Ошибаться можно, пчёлы не узнают.</p></header>
<div class="cards">
${quiz.map(([pic, alt, q, opts, right, tell, k, go]) => `<div class="card">${img(pic, alt)}<div><h3>${q}</h3><div class="answers">${opts.map((o, i) => `<button type="button"${i === right ? ' class="right"' : ''}>${o}</button>`).join('')}</div><div class="tell" hidden><p>${tell}</p><a class="more" href="${url[k] || CAT}">${go}</a></div></div></div>`).join('\n')}
</div>
<p class="score" role="status"></p>
</section>
<section class="keeper" id="keeper">
${img('anton-yard', 'Пчеловод Антон Лундин выглядывает из-за рамки с сотами')}
<div><h2>Антон. Он на все вопросы ответит</h2><p>Антон Лундин, зооинженер. Диплом писал о маточном молочке, с 2013 года держит пасеку под Юхновом, рядом с национальным парком «Угра».</p><p class="soft">Компания семейная и небольшая. Всё, от сбора до доставки, под его контролем.</p><a class="more" href="${SHOP}/about">Как устроена пасека</a></div>
</section>
<section class="delivery" id="delivery">
<div><h2>Едет в холоде</h2><p>Отправляем замороженным, со льдом. Если в дороге молочко подтает, оно приедет охлаждённым. Сразу уберите его в холодильник и не замораживайте повторно.</p></div>
<div>${rows([...frozen, dry])}<a class="more" href="${SHOP}/delivery">Все способы и цены</a></div>
</section>
<script>
(function () {
  var done = 0, good = 0, cards = document.querySelectorAll('.card'), score = document.querySelector('.score');
  cards.forEach(function (card) {
    var buttons = card.querySelectorAll('button');
    buttons.forEach(function (b) { b.addEventListener('click', function () {
      var ok = b.classList.contains('right');
      buttons.forEach(function (x) { x.disabled = true; });
      if (!ok) b.classList.add('wrong');
      var tell = card.querySelector('.tell'); tell.hidden = false; tell.tabIndex = -1; tell.focus({ preventScroll: true });
      done++; if (ok) good++;
      if (done === cards.length) score.textContent = good + ' из 3. ' + ['Зато честно.', 'Пчёлы вас простят.', 'Почти пчеловод.', 'Можно заводить улей.'][good];
    }); });
  });
})();
</script>`);

// Start page
fs.writeFileSync('index.html', `<!DOCTYPE html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>Apiland: варианты главной</title><link rel="stylesheet" href="base.css">
<style>body{background:#141413;color:#fff}main{padding:36px var(--pad) 48px}h1{font-size:clamp(1.6rem,4vw,3rem)}h1+p{margin:12px 0 28px;color:#cfccc8}ul{display:grid;gap:12px}li a{display:grid;align-content:space-between;gap:28px;min-height:190px;padding:22px;border-radius:28px;text-decoration:none}li:nth-child(2) a{background:#ff6421;color:#141413}li:nth-child(3) a{background:#ffa3cd;color:#10362b}li:nth-child(4) a{background:#c9d8e8;color:#26355c}.new a{background:#f3f2f0;color:#141413}.new h2{font:650 3rem/.95 Onest;letter-spacing:-.055em}h2{line-height:.95}li:nth-child(2) h2{font:400 2.6rem/1 Dela}li:nth-child(3) h2{font:900 4.2rem/.8 Sofia;text-transform:uppercase}li:nth-child(4) h2{font:600 2.5rem/1 Unbounded;letter-spacing:-.05em}.more{margin-top:20px}@media(min-width:900px){ul{grid-template-columns:repeat(3,1fr)}.new{grid-column:1/-1}.new a{min-height:220px!important}li a{min-height:380px;padding:32px}}</style></head>
<body><main><h1>Варианты главной</h1><p>Макеты для магазина apiland.ru. Кнопки товаров ведут в настоящий магазин.</p>
<ul><li class="new"><a href="d/"><h2>Сделано пчёлами.</h2><p>D, новый. Светлый, как сейчас в магазине, с банками из A и викториной.</p></a></li><li><a href="a/"><h2>Сделано пчёлами.</h2><p>A. Цветная полка: у каждого продукта свой цвет.</p></a></li><li><a href="b/"><h2>Пчёлы не торопятся. Мы тоже.</h2><p>B. Журнал: Антон на обложке, продукты по месяцам.</p></a></li><li><a href="c/"><h2>Из улья. И всё.</h2><p>C. Премьера: одно маточное молочко крупно, вес сразу.</p></a></li></ul><a class="more" href="v1/">Первые, спокойные версии</a></main></body></html>
`);
