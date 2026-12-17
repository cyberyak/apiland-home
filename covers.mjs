// Draft page: blog covers now and proposed. Run: node covers.mjs. Files: handoff/covers/, made by tools/covers.py
import fs from 'fs';
const rep='повтор', bg='сливается с фоном';
const R=[
[26,'/blog/matochnoe-molochko-unikalnyy-prirodnyy-biostimulyator/206','Маточное молочко: уникальный природный биостимулятор','другое фото','Восковые мисочки на столе','наше фото'],
[45,'/blog/pochemu-matochnoe-molochko-nazyvaetsya-korolevskim-zhele','Почему маточное молочко называется королевским желе','другое фото','Рамка с маточниками, как в списке блога','наше фото с сайта'],
[36,'/node/91','В чём разница между трутневым гомогенатом и маточным молочком',rep+' (шприцы, 4 статьи), '+bg,'Рамка с запечатанным расплодом','наше фото'],
[41,'/blog/lekarstvo-ot-prirody-pchelinoe-matochnoe-molochko','Лекарство от природы: пчелиное маточное молочко',rep+' (шприцы), '+bg,'Рамка с мисочками над ульем','наше фото'],
[51,'/blog/volshebnyy-eliksir-dlya-zhenskoy-molodosti-i-zdorovya-matochnoe-molochko','Волшебный эликсир для женской молодости и здоровья',rep+' (шприцы), '+bg,'Поле фацелии','фото с сайта'],
[58,'/blog/pokupka-100-nativnogo-matochnogo-molochka','Покупка 100% нативного маточного молочка',rep+' (шприцы), '+bg,'Шприцы на деревянном столе','наше фото'],
[6,'/blog/uluchshenie-pamyati-s-pomoshchyu-priema-pchelinoy-pergi','Улучшение памяти с помощью приёма пчелиной перги',rep+' (банка перги, та же на /node/93)','Пыльца в лотке','фото из магазина'],
[20,'/blog/lechenie-gastrita-pchelinoy-pergoy/196','Лечение гастрита пчелиной пергой',rep+' (девушка с лошадью)','Два пчеловода','фото со старого matmol.ru'],
[71,'/blog/antimyullerov-gormon-amg-i-matochnoe-molochko/212','Антимюллеров гормон (АМГ) и маточное молочко',rep+' (девушка с лошадью)','Река и лес','фото с сайта'],
[21,'/blog/perga-pri-lechenii-serdechno-sosudistyh-zabolevaniy/197','Перга при лечении сердечно-сосудистых заболеваний',rep+' (мальчик)','Пасека с цветными ульями','фото со старого matmol.ru'],
[70,'/blog/matochnoe-molochko-detyam/216','Маточное молочко для детей',rep+' (мальчик)','Ящики с пчёлами у ряда ульев','фото из магазина'],
[35,'/node/92','Новости нашей компании в одном посте','почти повтор (банки мёда), очень узкое фото','Антон с рамкой','наше фото'],
[38,'/blog/novaya-premium-lineyka-nashego-myoda-bee-honey/224','Новая premium-линейка нашего мёда Bee Honey',bg,'То же фото на жёлтом фоне','фото с сайта, фон окрашен'],
[48,'/blog/propolis','Прополис',bg,'Прополис на зеленоватом фоне','фото из магазина, фон окрашен'],
[9,'/blog/lifting-kozhi-matochnym-molochkom','Лифтинг кожи маточным молочком',bg,'Медовое мыло на розовом фоне','фото из магазина, фон окрашен'],
[14,'/blog/kak-vylechit-bolezni-gorla-s-pomoshchyu-propolisa','Как вылечить болезни горла с помощью прополиса',bg,'Рамки с пчёлами в ящике','фото из магазина'],
[19,'/blog/lechim-kashel-i-bronhit-pchelinoy-ognevkoy/195','Лечим кашель и бронхит пчелиной огнёвкой',bg,'Розовый и синий ульи','фото со старого matmol.ru'],
[32,'/node/94','Как правильно сохранить маточное молочко',bg+', мелкое фото','Пакет молочка на голубом фоне','наш товар, вырезан из фото магазина'],
[44,'/blog/istoriya-poyavleniya-matochnogo-molochka-13-interesnyh-faktov','История появления маточного молочка: 12 интересных фактов',bg,'Пчёлы на мисочках, как в списке блога','наше фото с сайта, мелкое: 600 × 450'],
[55,'/blog/sinergeticheskiy-effekt-matochnogo-molochka-i-produktov-pchelovodstva','Синергетический эффект маточного молочка и продуктов пчеловодства',bg,'Пчеловоды у ряда ульев','фото из магазина'],
[65,'/blog/uvelichenie-metabolizma-organizma-matochnym-molochkom','Увеличение метаболизма организма маточным молочком',bg+', слайд со схемой','Соты в улье','фото из магазина'],
[56,'/blog/matochnoe-molochko-s-myodom-kupit','Маточное молочко с мёдом купить','её фото уходит к статье о королевском желе','Банка молочка с мёдом','фото из магазина'],
[63,'/blog/lechenie-psoriaza-matochnym-molochkom-i-medovymi-kompoziciyami','Лечение псориаза маточным молочком и медовыми композициями','её фото уходит к статье об истории','Рамка с мисочками у ульев','наше фото'],
];
const now={};for(const l of fs.readFileSync(process.argv[2],'utf8').split('\n')){const m=l.match(/^\| (\d+) \|.*(https:\S+) \|?/);if(m)now[+m[1]]=m[2].replace('static.tildacdn.com','thb.tildacdn.com').replace(/\/([^/]+)$/,'/-/resize/504x/$1')}
const files=Object.fromEntries(fs.readdirSync('handoff/covers').map(f=>[+f.slice(0,2),f]));
for(const r of R)if(!files[r[0]]||!now[r[0]])throw r[0];
fs.mkdirSync('blog/oblozhki',{recursive:true});
fs.writeFileSync('blog/oblozhki/index.html',`<!DOCTYPE html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>Обложки статей: сейчас и замена</title>
<link rel="stylesheet" href="../../base.css"><style>body{background:#fbfaf7}main{max-width:1000px;margin:auto;padding:32px 20px 64px}h1{font-size:clamp(2rem,6vw,3.5rem);line-height:1;letter-spacing:-.04em}h1+p{margin:14px 0 8px;max-width:60ch}article{padding:28px 0;border-top:1px solid #14141333;margin-top:28px}h2{font-size:1.3rem;line-height:1.25}.p{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:14px}.p img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:16px}figcaption{margin-top:8px;line-height:1.4}small{font-size:.95rem;color:#55524c}</style></head><body><main>
<h1>Обложки статей</h1><p>Слева фото на сайте, справа замена. Это черновик, на сайте ничего не изменено.</p>
${R.map(([n,h,t,why,what,src])=>`<article id="n${n}"><h2>${n}. <a href="https://apiland.ru${h}">${t}</a></h2><div class="p"><figure><img src="${now[n]}" alt="Обложка сейчас" loading="lazy"><figcaption>Сейчас: ${why}</figcaption></figure><figure><img src="../../handoff/covers/${files[n]}" alt="${what}" loading="lazy"><figcaption>${what}<br><small>${src}</small></figcaption></figure></div></article>`).join('\n')}
</main></body></html>`);

console.log(R.length,Object.keys(files).length);
