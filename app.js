(function(){
'use strict';
var CHECKED='11.12.2026';
var TODAY=(function(){var m=/[?&]today=(\d{4}-\d{2}-\d{2})/.exec(location.search);var d=m?new Date(m[1]+'T00:00:00'):new Date();d.setHours(0,0,0,0);return d})();
var S={tab:'plan',area:'all',g:[],role:[],kkt:'',pay:[],edo:[],ship:[],org:'',resp:'',boss:'',done:{},past:false,open:true};

var Q=[
 {k:'g',t:'1. Что вы маркируете или продаёте',m:1,o:[['toys','Игрушки'],['dairy','Молочная продукция'],['radio','Радиоэлектроника'],['razor','Бритвы и лезвия'],['tea','Чай, кофе, какао'],['meat','Мясные изделия'],['cans','Консервы']]},
 {k:'role',t:'2. Ваша роль в цепочке',m:1,o:[['p','Производитель или импортёр'],['o','Оптовая торговля'],['r','Розничная торговля']]},
 {k:'kkt',t:'3. Онлайн-касса',m:0,o:[['none','Кассу не применяю'],['old','Касса на ФФД 1.05 или 1.1'],['new','Касса на ФФД 1.2'],['unk','Не знаю, какой формат']]},
 {k:'pay',t:'4. Расчёты и чеки',m:1,o:[['cashless','Принимаю безналичную оплату по чекам'],['remote','Продаю маркированные товары дистанционно'],['aus','Применяю АУСН'],['corr','Пробиваю чеки коррекции']]},
 {k:'edo',t:'5. Электронный документооборот',m:1,o:[['edo','Обмениваюсь УПД и счетами-фактурами по ЭДО'],['ukd','Выставляю УКД и корректировочные счета-фактуры'],['mchd','Документы подписывают по доверенности (МЧД)']]},
 {k:'ship',t:'6. Перевозки грузов',m:1,o:[['ship','Заказываю или принимаю перевозки (ЭТрН)'],['fwd','Организую перевозки чужим транспортом (экспедитор)'],['car','Сам перевожу грузы автотранспортом']]}
];
var GN={toys:'Игрушки',dairy:'Молочная продукция',radio:'Радиоэлектроника',razor:'Бритвы и лезвия',tea:'Чай, кофе, какао',meat:'Мясные изделия',cans:'Консервы'};
var AREA={mk:'Маркировка',kkt:'ККТ',edo:'ЭДО',epd:'ЭПД'};
var LV={a:'по тексту акта',v:'официальный сайт',r:'справочная система',p:'по публикациям'};

/* источники */
var U={
 toys:['ПП N 1116 от 31.08.2026, официальный текст','http://publication.pravo.gov.ru/document/0001202609010012'],
 dairy:['ПП N 745 от 15.06.2026, текст','https://legalacts.ru/doc/postanovlenie-pravitelstva-rf-ot-15062026-n-745-o-vnesenii/'],
 r1653:['ПП N 1653 от 30.11.2026, официальный текст','http://publication.pravo.gov.ru/file/pdf?eoNumber=0001202612010026'],
 r1653c:['КонсультантПлюс: сроки маркировки радиоэлектроники','https://www.consultant.ru/law/hotdocs/96542.html'],
 radk:['Контур: сроки продажи и маркировки остатков радиоэлектроники','https://kontur.ru/market/news/90482-izmenilis_sroki_prodazhi_i_markirovki_ostatkov_radioelektroniki'],
 razg:['Гарант: ПП N 656 от 30.05.2026','https://base.garant.ru/414321631/'],
 razi:['ИТС 1С: остатки химии и бритв','https://its.1c.ru/db/content/marking/src/025005_%D1%82%20%D0%BE%D1%81%D1%82%D0%B0%D1%82%D0%BA%D0%B8_%D1%85%D0%B8%D0%BC%D0%B8%D0%B8.htm'],
 razk:['Контур: маркировка косметики и бытовой химии','https://kontur.ru/markirovka/spravka/52353-uznaem_o_markirovke_kosmetiki_i_bytovoj_ximii'],
 cal:['Контур: календарь маркировки для розницы','https://kontur.ru/market/spravka/49057-kalendar_markirovki_dlya_roznicy_i_obshchepita'],
 ab:['Календарь маркировки 1ab.ru','https://www.1ab.ru/servisy/kalendar-markirovki/'],
 fns:['ФНС: изменения форматов фискальных документов','https://www.nalog.gov.ru/rn77/news/activities_fts/16669519/'],
 its:['ИТС 1С: отмена ФФД 1.05 и 1.1','https://its.1c.ru/db/content/newscomm/src/502252.htm'],
 atol:['АТОЛ: готовность касс к 2027 году','https://www.atol.ru/company/news/otmena-starykh-ffd-i-drugie-izmeneniya-v-kkt-2027-goda-proverte-gotovnost-kass-zaranee/'],
 moy:['Мой Склад: переход на ФФД 1.2','https://www.moysklad.ru/news/perekhod-na-ffd-1-2-v-2027/'],
 buh:['Buh.ru: ФФД с 2027 года','https://buh.ru/articles/edinyy-format-fiskalnykh-dokumentov-s-2027-goda-chto-pomenyaetsya-i-komu-pridetsya-menyat-kassu.html'],
 n76:['Гарант: приказ Минфина от 16.06.2026 N 76н','https://www.garant.ru/products/ipo/prime/doc/415320287/'],
 n76c:['КонсультантПлюс: новый порядок выставления электронных счетов-фактур','https://www.consultant.ru/law/hotdocs/96635.html'],
 n76d:['Диадок: универсальные сообщения с 01.04.2027','https://www.diadoc.ru/articles/90569-universalnye_soobshheniya_perehod_na_novyj_poryadok'],
 ukd:['Диадок: формат УКД, приказ ФНС N ЕД-1-26/29@','https://www.diadoc.ru/docs/forms/ukd'],
 ukd2:['Контур: переход на 29 формат корректировочных документов','https://support.kontur.ru/diadoc-1s8x/89206-modul_s_29_formatom'],
 mchd:['Федеральный закон от 04.08.2026 N 315-ФЗ, текст','http://kremlin.ru/acts/bank/53590/print'],
 mchdg:['Гарант: МЧД единой формы с 01.09.2027','https://www.garant.ru/news/2199879/'],
 mt:['Минтранс: правила грузоперевозок актуализированы (07.12.2026)','https://mintrans.gov.ru/press-center/news/13208'],
 pr:['Перечень поручений Президента от 19.07.2026 N Пр-1784','http://kremlin.ru/acts/assignments/orders/80308'],
 ast:['Астрал: переходный период по ЭПД и налоговые риски','https://astral.ru/aj/elem/perekhodnyy-period-po-epd-nalogovye-riski/'],
 f520:['Федеральный закон от 29.12.2025 N 520-ФЗ, текст','http://ips.pravo.gov.ru/api/ips/legislation/document?baseid=None&hash=6713c768556278d2709d7bca172d65e1bb7a6a6a9ac4a0607bb0821946413f88'],
 mt520:['Минтранс: порядок ведения реестра грузоперевозчиков','https://www.mintrans.gov.ru/press-center/news/12701'],
 gar474:['Гарант: приказ Минтранса от 11.11.2026 N 474','https://www.garant.ru/hotlaw/important/'],
 rtn:['Ространснадзор: реестр экспедиторов на ГосЛог','https://rostransnadzor.gov.ru/news/20442']
};
function L(){return Array.prototype.slice.call(arguments).map(function(k){return U[k]})}

/* помощники */
function has(a,v){return a.indexOf(v)>-1}
function any(a,vs){return vs.some(function(v){return has(a,v)})}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function pd(s){return new Date(s+'T00:00:00')}
function p2(n){return (n<10?'0':'')+n}
function fd(s){var d=pd(s);return p2(d.getDate())+'.'+p2(d.getMonth()+1)+'.'+d.getFullYear()}
function dn(s){return Math.round((pd(s)-TODAY)/864e5)}
function cdn(s){var n=dn(s);return n<0?'прошла':n===0?'сегодня':'через '+n+' дн.'}
function addd(s,n){var d=pd(s);d.setDate(d.getDate()+n);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())}
var MN=['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
function mon(s){var d=pd(s);return MN[d.getMonth()]+' '+d.getFullYear()}
function roleOk(e){return !e.r||!S.role.length||any(S.role,e.r)}
function v(x){return typeof x==='function'?x():x}
function isEpd(){return any(S.ship,['ship','fwd','car'])}
function fnames(){return S.g.map(function(k){return GN[k]})}

/* события плана */
var EV=[
 /* маркировка */
 {id:'toys_stock',a:'mk',d:'2027-02-28',w:function(){return has(S.g,'toys')},t:'Игрушки: последний день маркировки остатков',
  x:'Остатки, произведённые или ввезённые до 01.12.2025, нужно маркировать до этой даты; оформляется документом «Маркировка остатков» (ПП N 819 в ред. ПП N 1116).',
  acc:'Провести инвентаризацию остатков игрушек, решить, что продать до даты, а что маркировать, и назначить ответственного за документ.',l:'a',lead:45,s:L('toys')},
 {id:'toys_start',a:'mk',d:'2027-03-01',w:function(){return has(S.g,'toys')},t:'Игрушки: поэкземплярный учёт, касса и УПД с кодами',
  x:'Сведения об обороте и выводе из оборота, в том числе на кассе; УПД с кодами каждой единицы, подписанный УКЭП; оператор ЭДО передаёт УПД в ГИС МТ не позднее 3 рабочих дней со дня приёмки.',
  acc:function(){var a=[];if(!S.role.length||any(S.role,['p','o']))a.push('Проверить, что поставщики присылают УПД с кодами каждой единицы и что документ подписывается УКЭП.');if(!S.role.length||has(S.role,'r'))a.push('Проверить, что касса и сканер читают коды и продавцы знают порядок продажи.');return a.join(' ')},
  l:'a',lead:30,s:L('toys')},
 {id:'dairy_pack',a:'mk',d:'2027-02-01',w:function(){return has(S.g,'dairy')},t:'Молочная продукция: групповые упаковки и наборы',
  x:'Для групповых упаковок и наборов ввод в оборот с 01.11.2026, а оборот и вывод розничной продажей с 01.02.2027. Номер производственной партии для наборов и групповых упаковок не передаётся (ПП N 2099 в ред. ПП N 745).',
  acc:'Отметить в номенклатуре позиции, которые продаются групповыми упаковками или наборами, и проверить, что для них в УПД нет номера партии.',l:'a',lead:30,s:L('dairy')},
 {id:'dairy_40',a:'mk',d:'2027-03-01',w:function(){return has(S.g,'dairy')},t:'Молочная продукция: срок годности до 40 суток и продукция из кодов 1704, 1806, 10.51',
  x:'Партионный учёт для продукции со сроком годности до 40 суток включительно. Для продукции из кодов ТН ВЭД 1704, 1806 и 10.51 по классификатору сведения об обороте и выводе передаются с этой даты (по публикациям это творожные сырки и десерты на молочной основе).',
  acc:'Разделить ассортимент по сроку годности (до 40 суток включительно и более) и проверить, что в УПД поставщиков есть GTIN, количество и номера партий.',l:'a',lead:30,s:L('dairy')},
 {id:'radio_stock',a:'mk',d:'2027-02-28',w:function(){return has(S.g,'radio')},t:'Радиоэлектроника: последний день маркировки остатков',
  x:'Маркировка остатков (произведены или ввезены по 30.04.2026, не реализованы на 01.05.2026) и вывод из оборота немаркированных остатков продлены до 28.02.2027 (ПП N 1653 от 30.11.2026, в силу с 01.12.2026).',
  acc:'Составить перечень остатков по кодам из ПП N 1954 (разделы I–III), отделить маркированные от немаркированных и запланировать маркировку или продажу.',l:'a',lead:45,s:L('r1653','r1653c')},
 {id:'radio_kassa',a:'mk',d:'2027-03-01',w:function(){return has(S.g,'radio')},t:'Радиоэлектроника: передача сведений о выводе из оборота, в том числе на кассе',
  x:'Сведения о выводе из оборота, в том числе при продаже на кассе, передаются с 01.03.2027.',
  acc:'Для розницы проверить кассу и сканер до даты; для опта проверить, что в УПД передаются коды каждой единицы.',l:'r',lead:30,r:null,s:L('r1653c','r1653')},
 {id:'razor_stock',a:'mk',d:'2027-01-31',w:function(){return has(S.g,'razor')},t:'Бритвы и лезвия: последний день маркировки остатков',
  x:'Остатки (по состоянию на 01.12.2025) маркируются, а вывод из оборота допускается по 31.01.2027 (ПП N 656 от 30.05.2026, изменение ПП N 1681).',
  acc:'Сверить остатки на складе и в рознице, выделить то, что не успеет быть продано, и запланировать маркировку.',l:'r',lead:30,s:L('razg','razi')},
 {id:'razor_new',a:'mk',d:'2027-02-01',w:function(){return has(S.g,'razor')},t:'Бритвы и лезвия: оборот только маркированных, касса и УПД с GTIN и количеством',
  x:'С 01.02.2027 по публикациям запрещён оборот немаркированных бритв и лезвий; касса и ЭДО работают в объёмно-сортовом режиме (в УПД GTIN и количество).',
  acc:'Проверить, что остатки промаркированы, а в УПД поставщиков указаны GTIN и количество.',l:'p',lead:14,s:L('ab','cal')},
 {id:'cans_perm',a:'mk',d:'2027-04-01',w:function(){return has(S.g,'cans')},t:'Консервы: разрешительный режим на кассе',
  x:'С этой даты по публикациям при продаже действуют онлайн- и офлайн-проверки кода (разрешительный режим).',
  acc:'Для розницы: проверить, что кассовое ПО умеет проверку кода при продаже.',l:'p',lead:30,r:['r'],s:L('cal','ab')},
 {id:'tea',a:'mk',d:'2027-06-01',w:function(){return has(S.g,'tea')},t:'Чай, кофе, какао: касса и ЭДО в объёмно-сортовом режиме',
  x:'С 01.06.2027 по публикациям сведения о выводе передаются на кассе, в УПД GTIN и количество; режим действует до 30.09.2028, поэкземплярный учёт для произведённых с 01.10.2028.',
  acc:'Проверить номенклатуру (GTIN) и то, что поставщики указывают GTIN и количество в УПД.',l:'p',lead:45,s:L('cal','ab')},
 {id:'meat',a:'mk',d:'2027-06-01',w:function(){return has(S.g,'meat')},t:'Мясные изделия: партионный учёт, касса, вывод по иным причинам',
  x:'С 01.06.2027 по публикациям партионный учёт в обороте, сведения на кассе и о выводе по иным причинам; поэкземплярный учёт для произведённых с 01.03.2028.',
  acc:'Подготовить учёт партий: в УПД должны быть GTIN, количество и номера партий.',l:'p',lead:45,s:L('cal','ab')},
 {id:'cans_pe',a:'mk',d:'2027-10-01',w:function(){return has(S.g,'cans')},t:'Консервы: поэкземплярный учёт',
  x:'Для произведённых с этой даты по публикациям в УПД код каждой единицы.',
  acc:'Запланировать работу с кодами каждой единицы: приёмка, склад, продажа.',l:'p',lead:60,s:L('cal','ab')},
 /* ККТ */
 {id:'kkt_req',a:'kkt',d:'2027-03-01',w:function(){return !!S.kkt&&S.kkt!=='none'},t:'Касса: новые реквизиты фискальных документов',
  x:function(){var a=['Приказ ФНС от 04.09.2026 N ЕД-1-20/658@ вводит новые реквизиты с 01.03.2027.'];if(has(S.pay,'remote'))a.push('Тег 1127 «признак дистанционного способа продажи» для маркированных товаров.');if(has(S.pay,'aus'))a.push('Системы «АУСН доход» и «АУСН доход минус расход».');if(has(S.pay,'cashless'))a.push('При безналичных расчётах тег 1234 обязателен.');if(has(S.pay,'corr'))a.push('Таблица реквизитов чека коррекции приведена к единому стандарту с обычным чеком.');return a.join(' ')},
  acc:'Запросить у поставщика кассового ПО или ЦТО подтверждение, что версия поддерживает новые реквизиты, и проверить настройки по перечисленным пунктам.',l:'v',lead:30,s:L('fns')},
 {id:'kkt_ffd',a:'kkt',d:'2027-09-01',w:function(){return S.kkt==='old'||S.kkt==='unk'},t:'Касса: ФФД 1.05 и 1.1 исключаются из оборота, остаётся 1.2',
  x:'Переходного периода нет. Если касса поддерживает ФФД 1.2, по публикации АТОЛ перерегистрация возможна без заявления в ФНС; если нет, кассу меняют. По публикации Мой Склад фискальный накопитель без литеры «М» также заменяют.',
  acc:'Узнать у ЦТО или в карточке регистрации версию ФФД кассы и накопителя, проверить модель по реестру ККТ на сайте ФНС и запланировать переход заранее.',l:'r',lead:120,s:L('its','atol','moy')},
 /* ЭДО */
 {id:'edo_us',a:'edo',d:'2027-04-01',w:function(){return any(S.edo,['edo','ukd','mchd'])},t:'Универсальные сообщения вместо извещения о получении и уведомления об уточнении',
  x:'Приказ Минфина от 16.06.2026 N 76н (зарегистрирован в Минюсте 07.12.2026 N 89519) вступает в силу через месяц после опубликования, но не ранее первого числа очередного налогового периода по НДС. Опубликован 08.12.2026, поэтому срок наступает 01.04.2027; операторы ЭДО называют ту же дату. Универсальное сообщение отправляется не позднее следующих трёх рабочих дней и не подписывается электронной подписью.',
  acc:'Узнать у оператора ЭДО и поставщика учётной программы, когда будут готовы универсальные сообщения, и обновить внутреннюю инструкцию по обработке входящих счетов-фактур.',l:'a',lead:30,s:L('n76','n76c','n76d')},
 {id:'edo_ukd',a:'edo',d:'2027-04-01',w:function(){return has(S.edo,'ukd')},t:'УКД и корректировочный счёт-фактура только в формате 5.02',
  x:'Приказ ФНС от 19.01.2026 N ЕД-1-26/29@: формат 5.01 допускается до 31.03.2027 включительно, с 01.04.2027 применяется только 5.02. Ответный титул к документу, созданному до 01.04.2027, формируется в формате 5.01.',
  acc:'Проверить, что учётная программа и оператор формируют УКД в формате 5.02, а корректировки на границе периода обрабатываются в нужной версии.',l:'p',lead:30,s:L('ukd','ukd2')},
 {id:'edo_mchd',a:'edo',d:'2027-09-01',w:function(){return has(S.edo,'mchd')},t:'Единая форма машиночитаемой доверенности',
  x:'С 01.09.2027 полномочия представителей по квалифицированной подписи подтверждаются МЧД единой формы Минцифры на портале Госуслуг; дополнительные формы операторов государственных систем применяются на факультативной основе (ФЗ от 04.08.2026 N 315-ФЗ).',
  acc:'Составить реестр действующих МЧД (кто подписывает, какие документы, срок действия) и заранее определить, в какой форме доверенности будут выдаваться после 01.09.2027.',l:'a',lead:90,s:L('mchd','mchdg')},
 /* ЭПД */
 {id:'epd_mar',a:'epd',d:'2027-03-01',w:isEpd,t:'Окончание периода устных замечаний при проверках на дороге',
  x:'До 01.03.2027 МВД и Ространснадзору поручено ограничиваться устным замечанием, если вместо электронного перевозочного документа предъявляется бумажный (поручение Президента от 19.07.2026 N Пр-1784, п. 6). Это поручение ведомствам, а не отсрочка обязанности, которая действует с 01.09.2026.',
  acc:'Проверить, что на каждую перевозку оформляется электронный комплект с подписанными титулами, а расходы на перевозку подтверждены подписанными электронными документами; назначить ответственного за ЭПД. По публикациям налоговый контроль не ждёт 01.03.2027.',l:'a',lead:45,s:L('pr','mt','ast')},
 {id:'epd_car',a:'epd',d:'2027-03-01',w:function(){return has(S.ship,'car')},t:'ГосЛог: реестр перевозчиков грузов автомобильным транспортом',
  x:'Закон от 29.12.2025 N 520-ФЗ вступает в силу с 01.03.2027; порядок ведения реестра утверждён приказом Минтранса от 11.11.2026 N 474. По публикациям в реестр включаются перевозчики на грузовиках с технически допустимой максимальной массой более 3,5 т, а для ранее уведомивших Ространснадзор о начале деятельности предусмотрен переходный период до конца марта 2027.',
  acc:'Определить, какие автомобили и какие договоры подпадают под реестр, и подготовить сведения о транспорте и праве владения для подачи уведомления через Госуслуги.',l:'a',lead:45,s:L('f520','mt520','gar474')}
];
var PAST=[
 {id:'dairy_old',a:'mk',d:'2026-11-01',w:function(){return has(S.g,'dairy')},t:'Молочная продукция: партионный учёт при сроке годности более 40 суток',x:'В УПД GTIN, количество и номера производственных партий (ПП N 2099 в ред. ПП N 745).',l:'a',s:L('dairy')},
 {id:'radio_old',a:'mk',d:'2026-12-01',w:function(){return has(S.g,'radio')},t:'Радиоэлектроника: УПД с кодом каждой единицы через ЭДО',x:'По публикациям с 01.12.2026 поэкземплярный учёт, в УПД код каждой единицы; запрет приёмки немаркированных остатков от поставщиков указан в публикации Контура, текст ПП сверять.',l:'p',s:L('radk','r1653c')},
 {id:'cans_old',a:'mk',d:'2026-10-01',w:function(){return has(S.g,'cans')},t:'Консервы: касса и ЭДО в объёмно-сортовом режиме',x:'С 01.10.2026 по публикациям, режим действует до 30.09.2027 (ПП N 677 от 27.05.2024).',l:'p',s:L('cal','ab')},
 {id:'epd_old',a:'epd',d:'2026-09-01',w:isEpd,t:'Электронный формат накладных, заказов и заявок обязателен',x:'Федеральный закон от 07.06.2025 N 140-ФЗ; исключения для бумаги определены приказом Минтранса.',l:'v',s:L('mt')},
 {id:'fwd_old',a:'epd',d:'2026-03-01',w:function(){return has(S.ship,'fwd')},t:'ГосЛог: уведомление в реестр экспедиторов',x:'Реестр работает с 01.03.2026, срок подачи уведомления для действующих экспедиторов по публикациям истёк 30.04.2026.',l:'v',s:L('rtn')}
];

function evs(){return EV.filter(function(e){return e.w()&&roleOk(e)}).sort(function(a,b){return a.d<b.d?-1:a.d>b.d?1:(a.a<b.a?-1:1)})}
function pasts(){return PAST.filter(function(e){return e.w()}).sort(function(a,b){return a.d<b.d?-1:1})}
function upcoming(a){return a.filter(function(e){return dn(e.d)>=0})}

/* чек-лист */
function checklist(){
 var c=[],ng=S.g.length;
 var add=function(a,id,t,n){c.push({a:a,id:id,t:t,n:n||''})};
 if(ng){
  add('mk','m1','Составить перечень ассортимента по выбранным группам: код ТН ВЭД или ОКПД, GTIN, срок годности');
  if(any(S.g,['toys','radio','razor']))add('mk','m2','Провести инвентаризацию остатков по группам с датой окончания маркировки остатков','Игрушки, радиоэлектроника, бритвы и лезвия');
  if(!S.role.length||any(S.role,['p','o']))add('mk','m3','Согласовать с поставщиками формат УПД: что передаётся (коды, GTIN, количество, партии) на каждой дате этапа');
  if(!S.role.length||has(S.role,'r'))add('mk','m4','Проверить сканеры, кассу и порядок продажи маркированных товаров для каждой группы');
  if(has(S.g,'radio'))add('mk','m5','Сверить с текстом ПП N 1954 в ред. ПП N 1653 порядок приёмки немаркированных остатков от поставщиков','Требует проверки');
  add('mk','m6','Назначить ответственного и внести порядок работы с маркировкой в учётную политику (черновик на вкладке «Документы»)');
 }
 if(S.kkt&&S.kkt!=='none'){
  add('kkt','k1','Проверить модель кассы и фискального накопителя по реестру ККТ на сайте ФНС');
  if(S.kkt==='old'||S.kkt==='unk')add('kkt','k2','Выяснить версию ФФД кассы и накопителя и запланировать переход на ФФД 1.2 (срок 01.09.2027)');
  if(S.kkt==='old'||S.kkt==='unk'){if(ng)add('kkt','k3','Для маркированных товаров касса на ФФД 1.05 или 1.1 не подойдёт: перейти на ФФД 1.2 до первой даты продажи с проверкой кода','По публикации Buh.ru')}
  add('kkt','k4','Получить от поставщика кассового ПО подтверждение поддержки новых реквизитов с 01.03.2027');
  if(has(S.pay,'remote'))add('kkt','k5','Настроить тег 1127 «признак дистанционного способа продажи» для маркированных товаров');
  if(has(S.pay,'cashless'))add('kkt','k6','Проверить передачу тега 1234 при безналичных расчётах');
  if(has(S.pay,'aus'))add('kkt','k7','Проверить значения системы налогообложения «АУСН доход» и «АУСН доход минус расход» в кассовом ПО');
  if(has(S.pay,'corr'))add('kkt','k8','Проверить заполнение чека коррекции по новой таблице реквизитов');
 }
 if(S.edo.length){
  add('edo','e1','Узнать у оператора ЭДО и поставщика учётной программы сроки поддержки универсальных сообщений (с 01.04.2027)');
  if(has(S.edo,'ukd'))add('edo','e2','Проверить формирование УКД и корректировочного счёта-фактуры в формате 5.02');
  if(has(S.edo,'mchd'))add('edo','e3','Составить реестр МЧД: подписант, перечень полномочий, срок действия');
  if(has(S.g,'toys'))add('edo','e4','Убедиться, что УПД по игрушкам подписывается УКЭП и уходит оператору в срок');
 }
 if(isEpd()){
  add('epd','p1','Определить роль организации по каждому договору (грузоотправитель, грузополучатель, экспедитор, перевозчик): экспедитор не всегда принимает груз во владение');
  if(has(S.ship,'ship'))add('epd','p2','Согласовать с контрагентами оператора ИС ЭПД, подписантов и порядок подписания титулов');
  if(has(S.ship,'ship'))add('epd','p3','Проверить, что расходы на перевозку подтверждены подписанными электронными документами');
  if(has(S.ship,'fwd'))add('epd','p4','Проверить запись организации в реестре экспедиторов на ГосЛог');
  if(has(S.ship,'car'))add('epd','p5','Подготовить сведения для реестра перевозчиков (автомобили, право владения) до 01.03.2027');
 }
 return c;
}

/* требует проверки */
function checks(){
 var r=[];
 evs().forEach(function(e){if(e.l==='p')r.push(e.t+': дата и условия по публикациям, текст акта не сверялся.');else if(e.l==='r')r.push(e.t+': дата по справочной системе, сверьте с текстом акта.')});
 if(has(S.g,'radio'))r.push('Радиоэлектроника: запрет приёмки немаркированных остатков от поставщиков с 01.12.2026 указан в публикации Контура; в тексте ПП N 1653 не сверялся. Электронные сигареты идут по отдельному графику и сюда не включены.');
 if(has(S.g,'tea'))r.push('Чай, кофе, какао: номер постановления в источниках расходится (N 809 и N 1682), даты по публикациям.');
 if(has(S.g,'meat'))r.push('Мясные изделия: номер постановления в источниках расходится (N 205, N 1682, N 1646), даты по публикациям.');
 if(has(S.g,'cans'))r.push('Консервы: сроки разрешительного режима и поэкземплярного учёта по публикациям; ПП N 677 в действующей редакции не сверялось.');
 if(has(S.g,'razor'))r.push('Бритвы и лезвия: касса и ЭДО с 01.02.2027 по публикациям; даты остатков сверены по Гарант и ИТС 1С, полный текст ПП N 656 не читался.');
 if(has(S.g,'dairy'))r.push('Молочная продукция: молочные каши (01.09.2027 и 01.12.2027 по публикациям) в тексте ПП N 745 не найдены и в план не включены. Дата сканирования на кассе по группе в источниках не подтверждена.');
 if(S.kkt==='old'||S.kkt==='unk')r.push('ККТ: публикации расходятся, нужна ли заявка в ФНС при переходе на ФФД 1.2; порядок уточните у оператора ОФД или ЦТО.');
 if(S.edo.length)r.push('ЭДО: публикации называют разные даты универсальных сообщений (11.01.2027 и 01.04.2027); принята 01.04.2027 по тексту приказа N 76н и расчёту. Реестр операторов ЭДО остаётся законопроектом и в план не включён.');
 if(isEpd())r.push('ЭПД: поправки в КоАП об ответственности за отсутствие ЭПД на дату проверки не подтверждены, суммы штрафов в инструмент не включены. Минтранс пишет о предупреждениях, поручение Президента о таких проверках говорит об устном замечании.');
 if(S.g.length||S.kkt||S.edo.length||isEpd())r.push('Пункты настройки 1С в инструмент не включены: проверяйте их по справке вашей конфигурации.');
 return r;
}
var NOTINC='Не включено в версию 1.0: другие товарные группы (бакалея, корма, косметика и бытовая химия, БАД, медицинские изделия и др.), электронные сигареты, новые регионы, штрафы, настройки 1С.';
var LEGAL='Для окончательного решения рекомендуем проверить договорную схему и актуальную редакцию нормативных актов с юристом или профильным специалистом.';

/* вывод */
function ev2h(e){
 var past=dn(e.d)<0;
 var h='<div class="tl ev '+e.a+'"><div class="td"><b>'+fd(e.d)+'</b>'+(past?'<span class="pill ok">прошла</span>':'<span class="pill nx">'+cdn(e.d)+'</span>')+'</div><div class="eb">';
 h+='<span class="ar2">'+AREA[e.a]+'</span><span class="et">'+esc(e.t)+'</span><span class="tg">'+LV[e.l]+'</span>';
 h+='<p>'+esc(v(e.x))+'</p>';
 if(e.acc)h+='<div class="bx g"><b>Для бухгалтера. </b>'+esc(v(e.acc))+'</div>';
 if(e.lead&&!past)h+='<p><b>Рекомендация помощника:</b> завершить подготовку до '+fd(addd(e.d,-e.lead))+'.</p>';
 h+='<div class="src">'+e.s.map(function(s){return '<a href="'+s[1]+'" target="_blank" rel="noopener">'+esc(s[0])+'</a>'}).join('')+'</div></div></div>';
 return h;
}
function started(){return S.g.length||S.kkt||S.edo.length||S.ship.length}

function planH(){
 if(!started())return '<div class="empty"><h2>План появится после анкеты</h2><p>Отметьте в анкете слева, что есть в вашей компании. Можно нажать «Пример», чтобы посмотреть готовый план.</p></div>';
 var all=evs(),up=upcoming(all),pl=pasts();
 var h='<h2>Календарь этапов 2027</h2><p class="lg">Даты проверены '+CHECKED+'. Расчёт ведётся от '+fd(TODAY.getFullYear()+'-'+p2(TODAY.getMonth()+1)+'-'+p2(TODAY.getDate()))+'.</p>';
 var nxt=up[0],q1=up.filter(function(e){return e.d<='2027-03-31'}).length,chk=up.filter(function(e){return e.l==='p'||e.l==='r'}).length;
 h+='<div class="kp"><div class="mc on"><b>'+(nxt?fd(nxt.d):'нет')+'</b>ближайший срок'+(nxt?', '+cdn(nxt.d):'')+'</div><div class="mc"><b>'+up.length+'</b>этапов впереди</div><div class="mc"><b>'+q1+'</b>до 31.03.2027</div><div class="mc nx"><b>'+chk+'</b>требуют сверки с актом</div></div>';
 if(S.g.length&&(S.kkt==='old'||S.kkt==='unk'))h+='<div class="bx n"><b>Касса и маркировка. </b>По публикации Buh.ru форматы ФФД 1.05 и 1.1 не поддерживают проверку кодов маркировки. Для выбранных групп (' +esc(fnames().join(', '))+') кассу нужно перевести на ФФД 1.2 до первой даты продажи с проверкой кода. <a href="'+U.buh[1]+'" target="_blank" rel="noopener">Источник</a></div>';
 if(S.g.length&&S.kkt==='none'&&(!S.role.length||has(S.role,'r')))h+='<div class="bx w"><b>Розница без кассы. </b>Вы выбрали розничную роль, но кассу не применяете: проверьте, как оформляются продажи маркированных товаров.</div>';
 h+='<div class="flt noprint" role="group" aria-label="Фильтр по областям">';
 [['all','Все области']].concat(Object.keys(AREA).map(function(k){return [k,AREA[k]]})).forEach(function(a){h+='<button class="btn'+(S.area===a[0]?' on':'')+'" data-area="'+a[0]+'">'+a[1]+'</button>'});
 h+='</div>';
 var list=up.filter(function(e){return S.area==='all'||e.a===S.area});
 if(!list.length)h+='<div class="empty">По выбранной области этапов впереди нет.</div>';
 var cur='';
 list.forEach(function(e){var m=mon(e.d);if(m!==cur){cur=m;h+='<div class="mh">'+m+'</div>'}h+=ev2h(e)});
 var pf=pl.filter(function(e){return S.area==='all'||e.a===S.area});
 if(pf.length){h+='<details class="pst"'+(S.past?' open':'')+'><summary>Уже действует: '+pf.length+'</summary>';pf.forEach(function(e){h+=ev2h(e)});h+='</details>'}
 var ck=checks();
 if(ck.length){h+='<h3>Требует проверки</h3><div class="bx w"><ul style="margin:0;padding-left:1.2em">'+ck.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div>'}
 h+='<div class="bx">'+esc(NOTINC)+'</div><div class="bx n">'+LEGAL+'</div>';
 return h;
}
function chkH(){
 if(!started())return '<div class="empty"><h2>Чек-лист появится после анкеты</h2><p>Ответьте на вопросы слева.</p></div>';
 var c=checklist(),h='<h2>Чек-лист готовности</h2>',tot=c.length,dn2=c.filter(function(x){return S.done[x.id]}).length;
 h+='<p class="lg">Отметки хранятся только на открытой странице и исчезнут при её закрытии. Готово: '+dn2+' из '+tot+'.</p>';
 Object.keys(AREA).forEach(function(a){
  var it=c.filter(function(x){return x.a===a});if(!it.length)return;
  var d=it.filter(function(x){return S.done[x.id]}).length;
  h+='<h3>'+AREA[a]+' · '+d+' из '+it.length+'</h3>';
  it.forEach(function(x){h+='<label class="ck'+(S.done[x.id]?' dn':'')+'"><input type="checkbox" data-ck="'+x.id+'"'+(S.done[x.id]?' checked':'')+'><span>'+esc(x.t)+(x.n?'<small>'+esc(x.n)+'</small>':'')+'</span></label>'});
 });
 h+='<div class="bx g"><b>Для бухгалтера. </b>Чек-лист не заменяет проверку первичных документов и договоров: отметьте пункт, когда подтверждение получено от поставщика, оператора или ЦТО.</div>';
 return h;
}

/* документы */
function docPlan(){
 var all=upcoming(evs()),L2=[];
 L2.push('ПЛАН ПОДГОТОВКИ К ИЗМЕНЕНИЯМ 2027 ГОДА');
 L2.push('Организация: '+(S.org||'не указана')+'. Ответственный: '+(S.resp||'не назначен')+'.');
 L2.push('Составлено: '+fd(TODAY.getFullYear()+'-'+p2(TODAY.getMonth()+1)+'-'+p2(TODAY.getDate()))+'. Даты проверены '+CHECKED+'.');
 L2.push('Области: '+(S.g.length?'маркировка ('+fnames().join(', ')+')':'маркировка не применяется')+'; ККТ'+(S.kkt==='none'?' не применяется':'')+'; ЭДО'+(S.edo.length?'':' не применяется')+'; ЭПД'+(isEpd()?'':' не применяется')+'.');
 L2.push('');L2.push('ЭТАПЫ ПО ДАТАМ');
 all.forEach(function(e){L2.push('');L2.push(fd(e.d)+' · '+AREA[e.a]+' · '+e.t);L2.push('Что меняется: '+v(e.x));if(e.acc)L2.push('Для бухгалтера: '+v(e.acc));if(e.lead)L2.push('Подготовку завершить до: '+fd(addd(e.d,-e.lead))+' (рекомендация помощника).');L2.push('Чем подтверждено: '+LV[e.l]+'.')});
 var ck=checks();if(ck.length){L2.push('');L2.push('ТРЕБУЕТ ПРОВЕРКИ');ck.forEach(function(x){L2.push('- '+x)})}
 L2.push('');L2.push(NOTINC);L2.push(LEGAL);
 return L2.join('\n');
}
function docPolicy(){
 var a=[];
 a.push('ПУНКТ УЧЁТНОЙ ПОЛИТИКИ (ЧЕРНОВИК)');
 a.push('Порядок подготовки к изменениям 2027 года');
 a.push('');
 a.push('1. В организации '+(S.org||'[наименование]')+' назначается ответственный за отслеживание изменений и подготовку учёта: '+(S.resp||'[должность, ФИО]')+'.');
 var ar=[];if(S.g.length)ar.push('маркировке товаров ('+fnames().join(', ')+')');if(S.kkt&&S.kkt!=='none')ar.push('применению контрольно-кассовой техники');if(S.edo.length)ar.push('электронному документообороту');if(isEpd())ar.push('электронным перевозочным документам');
 a.push('2. Ответственный отслеживает изменения по: '+(ar.length?ar.join('; '):'[перечень областей]')+'.');
 a.push('3. Календарь этапов и чек-лист готовности ведутся по форме плана подготовки к 2027 году, актуализируются не реже одного раза в квартал и перед каждой датой этапа.');
 a.push('4. Данные об изменениях проверяются по текстам нормативных актов и официальным сайтам; публикации используются как справочные.');
 a.push('5. Результаты подготовки (подтверждения поставщиков, оператора ЭДО, ЦТО) хранятся вместе с чек-листом.');
 a.push('');a.push('Черновик требует согласования с руководителем и проверки юристом.');
 return a.join('\n');
}
function docBoss(){
 var up=upcoming(evs()).slice(0,5),a=[];
 a.push('ПАМЯТКА РУКОВОДИТЕЛЮ: ЧТО ПРОИЗОЙДЁТ В 2027 ГОДУ');
 a.push('Организация: '+(S.org||'не указана')+'. Подготовил: '+(S.resp||'не указан')+(S.boss?'. Руководитель: '+S.boss:'')+'.');
 a.push('');a.push('Ближайшие сроки:');
 up.forEach(function(e){a.push('- '+fd(e.d)+' ('+AREA[e.a]+'): '+e.t)});
 if(!up.length)a.push('- этапов впереди нет');
 a.push('');a.push('Что потребуется решить:');
 if(S.kkt==='old'||S.kkt==='unk')a.push('- проверить кассу и накопитель: переход на ФФД 1.2 обязателен с 01.09.2027, а для маркированных товаров по публикациям нужен раньше;');
 if(S.edo.length)a.push('- согласовать с оператором ЭДО переход на универсальные сообщения с 01.04.2027;');
 if(isEpd())a.push('- закрепить ответственного за электронные перевозочные документы;');
 if(S.g.length)a.push('- решить по остаткам маркируемых товаров: маркировать или продать до срока;');
 a.push('- выделить время и бюджет на обновления программ и кассового оборудования.');
 a.push('');a.push(LEGAL);
 return a.join('\n');
}
function docsH(){
 if(!started())return '<div class="empty"><h2>Документы появятся после анкеты</h2><p>Ответьте на вопросы слева.</p></div>';
 var h='<h2>Документы</h2><p class="lg">Необязательные поля подставляются в тексты. Персональные данные вносить не нужно: достаточно должности.</p>';
 h+='<div class="dgrid"><label class="fd"><span>Организация</span><input data-in="org" value="'+esc(S.org)+'" placeholder="ООО «Пример»"></label><label class="fd"><span>Ответственный (должность)</span><input data-in="resp" value="'+esc(S.resp)+'" placeholder="главный бухгалтер"></label><label class="fd"><span>Руководитель (должность)</span><input data-in="boss" value="'+esc(S.boss)+'" placeholder="генеральный директор"></label></div>';
 [['План подготовки',docPlan(),'plan'],['Пункт учётной политики',docPolicy(),'policy'],['Памятка руководителю',docBoss(),'boss']].forEach(function(d,i){
  h+='<h3>'+d[0]+'</h3><div class="dr" id="doc'+i+'">'+esc(d[1])+'</div><div class="sw noprint"><button class="btn pr" data-copy="'+i+'">Копировать</button><button class="btn" data-dl="'+i+'" data-name="'+d[2]+'">Скачать .txt</button>'+(i===0?'<button class="btn" data-print="1">Версия для печати</button>':'')+'</div>';
 });
 return h;
}
function srcH(){
 var all=evs().concat(pasts()),seen={},h='<h2>Основание и отметки проверки</h2>';
 h+='<div class="bx"><b>Как читать отметки. </b>«По тексту акта»: текст закона, постановления или приказа сверен. «Официальный сайт»: сообщение ведомства. «Справочная система»: Гарант, КонсультантПлюс, ИТС 1С. «По публикациям»: пересказ в публикациях операторов и изданий, текст акта не сверялся.</div>';
 if(!all.length)return h+'<div class="empty">Источники появятся после анкеты.</div>';
 Object.keys(AREA).forEach(function(a){
  var it=all.filter(function(e){return e.a===a});if(!it.length)return;
  h+='<h3>'+AREA[a]+'</h3>';
  it.forEach(function(e){e.s.forEach(function(s){if(seen[s[1]])return;seen[s[1]]=1;h+='<div class="cd"><b>'+esc(s[0])+'</b><br><a href="'+s[1]+'" target="_blank" rel="noopener">'+esc(s[1])+'</a></div>'})});
 });
 h+='<div class="bx w">'+esc(NOTINC)+'</div><div class="bx n">'+LEGAL+'</div>';
 return h;
}

/* анкета */
function railH(){
 var n=S.g.length+S.role.length+(S.kkt?1:0)+S.pay.length+S.edo.length+S.ship.length;
 var h='<details class="rl" id="anketa"'+(S.open?' open':'')+'><summary>Анкета компании · ответов: '+n+'</summary>';
 Q.forEach(function(q){
  h+='<div class="q">'+q.t+'</div>';
  q.o.forEach(function(o){var on=q.m?has(S[q.k],o[0]):S[q.k]===o[0];h+='<button class="opt'+(q.m?' m':'')+(on?' on':'')+'" data-q="'+q.k+'" data-v="'+o[0]+'" aria-pressed="'+on+'">'+o[1]+'</button>'});
 });
 h+='<div class="rbt"><button class="btn" data-ex="1">Пример</button><button class="btn" data-reset="1">Сбросить</button><button class="btn pr" data-show="1">Показать план</button></div></details>';
 return h;
}
var TABS=[['plan','План'],['chk','Чек-лист'],['doc','Документы'],['src','Основание']];
function render(){
 document.getElementById('rail').innerHTML=railH();
 document.getElementById('tabs').innerHTML=TABS.map(function(t){return '<button class="tab'+(S.tab===t[0]?' on':'')+'" role="tab" aria-selected="'+(S.tab===t[0])+'" data-tab="'+t[0]+'">'+t[1]+'</button>'}).join('');
 var f={plan:planH,chk:chkH,doc:docsH,src:srcH}[S.tab];
 document.getElementById('sc').innerHTML=f();
 writeHash();
}
function renderPanel(){var f={plan:planH,chk:chkH,doc:docsH,src:srcH}[S.tab];document.getElementById('sc').innerHTML=f()}
function writeHash(){
 var p=[];['g','role','pay','edo','ship'].forEach(function(k){if(S[k].length)p.push(k+'='+S[k].join(','))});if(S.kkt)p.push('kkt='+S.kkt);if(S.tab!=='plan')p.push('tab='+S.tab);
 try{history.replaceState(null,'',(location.search||'')+(p.length?'#'+p.join('&'):''))}catch(e){}
}
function readHash(){
 var h=location.hash.replace(/^#/,'');if(!h)return;
 h.split('&').forEach(function(kv){var a=kv.split('=');var k=a[0],val=a[1]||'';
  if(['g','role','pay','edo','ship'].indexOf(k)>-1){var ok={};Q.forEach(function(q){if(q.k===k)q.o.forEach(function(o){ok[o[0]]=1})});S[k]=val.split(',').filter(function(x){return ok[x]})}
  else if(k==='kkt'&&/^(none|old|new|unk)$/.test(val))S.kkt=val;
  else if(k==='tab'&&/^(plan|chk|doc|src)$/.test(val))S.tab=val;
 });
}
function example(){if(window.innerWidth<=900)S.open=false;S.g=['toys','radio'];S.role=['r'];S.kkt='old';S.pay=['cashless','remote','corr'];S.edo=['edo','ukd','mchd'];S.ship=['ship','car'];S.tab='plan';S.area='all'}
function reset(){S.g=[];S.role=[];S.kkt='';S.pay=[];S.edo=[];S.ship=[];S.area='all';S.done={};S.tab='plan'}
function download(name,text){var b=new Blob([text],{type:'text/plain;charset=utf-8'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)}
function docText(i){return [docPlan,docPolicy,docBoss][i]()}

document.addEventListener('click',function(e){
 var t=e.target.closest('[data-q],[data-tab],[data-area],[data-ex],[data-reset],[data-show],[data-copy],[data-dl],[data-print]');
 if(!t)return;
 if(t.dataset.q){var k=t.dataset.q,val=t.dataset.v,q=Q.filter(function(x){return x.k===k})[0];
  if(q.m){var i=S[k].indexOf(val);if(i>-1)S[k].splice(i,1);else S[k].push(val)}else S[k]=(S[k]===val?'':val);
  render();return}
 if(t.dataset.tab){S.tab=t.dataset.tab;render();return}
 if(t.dataset.area){S.area=t.dataset.area;renderPanel();return}
 if(t.dataset.ex){example();render();return}
 if(t.dataset.reset){reset();render();return}
 if(t.dataset.show){S.open=false;render();document.getElementById('sc').scrollIntoView({behavior:'smooth',block:'start'});return}
 if(t.dataset.copy!==undefined){var tx=docText(+t.dataset.copy);var done=function(){t.textContent='Скопировано';setTimeout(function(){t.textContent='Копировать'},1500)};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(tx).then(done,function(){});else{var ta=document.createElement('textarea');ta.value=tx;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done()}catch(x){}ta.remove()}return}
 if(t.dataset.dl!==undefined){download('plan-2027-'+t.dataset.name+'.txt',docText(+t.dataset.dl));return}
 if(t.dataset.print){window.print();return}
});
document.addEventListener('change',function(e){var c=e.target.closest('[data-ck]');if(c){S.done[c.dataset.ck]=c.checked;renderPanel()}});
document.addEventListener('input',function(e){var i=e.target.closest('[data-in]');if(!i)return;S[i.dataset.in]=i.value;
 var ids=[docPlan,docPolicy,docBoss];ids.forEach(function(f,n){var el=document.getElementById('doc'+n);if(el)el.textContent=f()})});
document.addEventListener('toggle',function(e){if(e.target.id==='anketa')S.open=e.target.open},true);

readHash();
if(window.innerWidth<=900&&started())S.open=false;
render();
})();
