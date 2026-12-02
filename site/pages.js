// Renders the public website. Everything is built from site/content.js; nothing from visitors is ever shown.
// Look: bold Poppins / Cairo headings with a gold highlight, arch-framed photos, Nile turquoise, warm sand, and motion
// that appears as the page scrolls (sliders, zooming backgrounds, cards that react to the pointer).
const { contact, places, dest, tours: BASE, ui } = require('./content');
const { photo, destPhotos, scenePhoto } = require('./photos');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => '$' + n.toLocaleString('en-US');

// Texts this design adds (English, Arabic).
const W = {
  home: ['Home', 'الرئيسية'], destinations: ['Destinations', 'الوجهات'], contact: ['Contact', 'تواصل معنا'], plan: ['Plan a trip', 'خطط رحلتك'],
  kHero: ['Licensed in Egypt since 2010', 'شركة مصرية مرخصة منذ 2010'], heroA: ['Discover', 'اكتشف'], heroB: ['Egypt', 'مصر'], heroC: ['with the people who live here', 'مع أهلها'],
  sWhere: ['Where to', 'إلى أين'], sDays: ['Days', 'الأيام'], sPeople: ['People', 'الأفراد'], sGo: ['Plan my trip', 'خطط رحلتي'],
  kIntro: ['Planned by locals', 'بتخطيط أهل البلد'], introT: ['One team, from the airport to the last day', 'فريق واحد، من المطار لآخر يوم'],
  introP: ['We meet you, drive you, guide you and book every hotel and cruise. You talk to one person who knows Egypt, and you get a clear quote before paying anything.', 'نستقبلك ونوصلك ونرشدك ونحجز كل فندق ورحلة نيلية. تتعامل مع شخص واحد يعرف مصر، ويصلك عرض سعر واضح قبل أي دفع.'],
  more: ['More about us', 'المزيد عنا'],
  f1: ['Nile cruises', 'رحلات نيلية'], f2: ['Private guides', 'مرشدون خاصون'], f3: ['Desert & Red Sea', 'الصحراء والبحر الأحمر'],
  kTours: ['Follow the river', 'على خط النهر'], kBand: ['Your trip, your way', 'رحلتك على مزاجك'], bandT: ['Start planning now', 'ابدأ التخطيط الآن'],
  bandP: ['Tell us where and when. A person from our team prepares the route and the price, usually the same day.', 'قل لنا إلى أين ومتى. يجهز أحد أفراد فريقنا المسار والسعر، غالبًا في نفس اليوم.'],
  kDest: ['Next adventure', 'مغامرتك القادمة'], destT: ['From Cairo to the far south', 'من القاهرة لأقصى الجنوب'], destP: ['Six regions, thousands of years, one trip.', 'ست مناطق، آلاف السنين، ورحلة واحدة.'],
  seeTours: ['See the tours', 'شاهد الرحلات'], toursIn: ['tours', 'رحلات'],
  kWhy: ['Why travel with us', 'لماذا تسافر معنا'], whyT: ['Egypt, without the guesswork', 'مصر من غير حيرة'],
  why: [['Licensed Egyptian company, licence no. 1603', 'شركة مصرية مرخصة، ترخيص رقم 1603'], ['Our own drivers, guides and partners on the ground', 'سائقونا ومرشدونا وشركاؤنا على الأرض'], ['A clear quote first, payment only when you confirm', 'عرض سعر واضح أولًا، والدفع فقط عند التأكيد']],
  kHow: ['How it works', 'كيف نعمل'], kSvc: ['More than tours', 'أكثر من رحلات'], svcT: ['Services for travellers and agencies', 'خدمات للمسافرين والوكالات'],
  kDay: ['Short on time', 'وقتك قصير'], details: ['Details', 'التفاصيل'], people: ['people', 'أفراد'],
  footT: ['Egypt beyond the postcard, planned with care.', 'مصر أبعد من الصور، بتخطيط واهتمام.'], call: ['Call or WhatsApp', 'اتصال أو واتساب'], write: ['Write to us', 'راسلنا'], follow: ['Follow us', 'تابعنا'],
  privacy: ['Privacy', 'الخصوصية'], rights: ['All rights reserved.', 'جميع الحقوق محفوظة.'],
  sortBy: ['Sort', 'ترتيب'], sortRec: ['Recommended', 'المقترح'], sortLow: ['Price: low to high', 'السعر: من الأقل'], sortHigh: ['Price: high to low', 'السعر: من الأعلى'], allDest: ['All destinations', 'كل الوجهات'],
  grid: ['Grid', 'شبكة'], list: ['List', 'قائمة'], results: ['tours', 'رحلات'],
  duration: ['Duration', 'المدة'], type: ['Type', 'النوع'], places: ['Places', 'الأماكن'], startFrom: ['Price from', 'السعر من'],
  about: ['About this tour', 'عن الرحلة'], incl: ['Included / Excluded', 'يشمل / لا يشمل'],
  inc: [['Private air-conditioned transport', 'انتقالات خاصة مكيفة'], ['Licensed Egyptologist guide', 'مرشد سياحي مرخص'], ['Entry tickets on the route', 'تذاكر الدخول على المسار'], ['Pick-up from your hotel', 'الاستقبال من الفندق']],
  exc: [['Flights to Egypt', 'الطيران إلى مصر'], ['Tips and personal spending', 'الإكراميات والمصروفات الشخصية']],
  gallery: ['Gallery', 'معرض الصور'], date: ['Date', 'التاريخ'], adults: ['Adults', 'البالغون'], kids: ['Children', 'الأطفال'], requestThis: ['Request this tour', 'اطلب هذه الرحلة'],
  noPay: ['No payment now. We reply with a full quote.', 'لا دفع الآن. نرد عليك بعرض سعر كامل.'],
  kContact: ['We answer fast', 'نرد بسرعة'], contactT: ['Talk to our team', 'تحدث مع فريقنا'], contactP: ['Write, call or send a WhatsApp. For a full quote, the trip form is the quickest way.', 'راسلنا أو اتصل أو ابعت واتساب. للحصول على عرض سعر كامل، نموذج الرحلة هو الأسرع.'],
  formBtn: ['Open the trip form', 'افتح نموذج الرحلة'], stats: [['since', 'منذ'], ['licence', 'ترخيص'], ['tours', 'رحلة'], ['regions', 'مناطق']],
  dTours: ['Tours in', 'رحلات في'], none: ['No tours here yet. Tell us what you want and we plan it.', 'لا توجد رحلات هنا بعد. قل لنا ما تريد ونخطط لك.'],
  dl: { cairo: ['Pyramids, museums and the old city', 'الأهرامات والمتاحف والقاهرة القديمة'], alexandria: ['The Mediterranean and Greco-Roman history', 'البحر المتوسط والتاريخ اليوناني الروماني'], luxor: ['Temples, tombs and the West Bank', 'المعابد والمقابر والبر الغربي'], aswan: ['Nubian villages, feluccas and Philae', 'القرى النوبية والفلوكة ومعبد فيلة'], abusimbel: ['The great temples of Ramesses II', 'معابد رمسيس الثاني العظيمة'], redsea: ['Coral reefs and long sunny beaches', 'الشعاب المرجانية والشواطئ المشمسة'] },
  prev: ['Previous', 'السابق'], next: ['Next', 'التالي'], close: ['Close', 'إغلاق'], openMenu: ['Open menu', 'فتح القائمة'],
  svcGet: ['What you get', 'ما تحصل عليه'], svcAsk: ['Ask for this service', 'اطلب هذه الخدمة'], svcMore: ['Other services', 'خدمات أخرى'], allSvc: ['All services', 'كل الخدمات'], readMore: ['Read more', 'اقرأ المزيد'],
  svcWho: ['For travellers, agencies and companies. Tell us the dates and the number of people, and we reply with a clear quote.', 'للمسافرين والوكالات والشركات. أخبرنا بالمواعيد وعدد الأفراد، ونرد عليك بعرض سعر واضح.'],
  kPrice: ['Clear prices', 'أسعار واضحة'], priceT: ['A trip for every schedule', 'رحلة تناسب كل جدول'], priceP: ['Starting prices per person. Your quote confirms the final price and what it includes.', 'أسعار البداية للفرد. عرض السعر يؤكد السعر النهائي وما يشمله.'],
  perPerson: ['/ person', '/ للفرد'], fromWord: ['from', 'من'], hours: ['About 4 to 5 hours', 'حوالي 4 إلى 5 ساعات'], fullDay: ['A full day', 'يوم كامل'], hotels: ['Hotels on the route', 'الفنادق على المسار'],
  dayRange: ['days', 'أيام'], complete: ['Most complete', 'الأشمل'], see: ['See the tours', 'شاهد الرحلات'], priceFoot: ['* Every quote is free and you pay only when you confirm.', '* عرض السعر مجاني والدفع فقط عند التأكيد.'],
  kAdv: ['Travel your way', 'سافر بطريقتك'], advT: ['Discover your next adventure', 'اكتشف مغامرتك القادمة'], advP: ['Coming with family, friends or a group from your company? We plan the route around your people and your time.', 'قادم مع العائلة أو الأصدقاء أو مجموعة من شركتك؟ نخطط المسار حسب أفرادك ووقتك.'],
  group: ['Group trip', 'رحلة مجموعة'], priv: ['Private trip', 'رحلة خاصة'], groupP: ['Companies, schools and friends', 'شركات ومدارس وأصدقاء'], privP: ['Just you, at your pace', 'أنت فقط، على راحتك']
};
// One page per service, in the order of ui.sv. The points need the company's confirmation.
const SV = [
  { slug: 'airport', icon: 'guide', photo: 'street', c: '#0f9b8e', pts: [['A person waiting at arrivals with your name', 'شخص في انتظارك في صالة الوصول باسمك'], ['Help with the visa, passports and luggage', 'مساعدة في التأشيرة والجوازات والحقائب'], ['A car and driver at the door', 'سيارة وسائق عند الباب'], ['The same care on the way home', 'نفس الاهتمام في رحلة العودة']] },
  { slug: 'transport', icon: 'map', photo: 'camels2', c: '#d8a640', pts: [['Cars, vans and buses for any group size', 'سيارات وميكروباصات وأتوبيسات لأي عدد'], ['Airport transfers, city tours and trips between cities', 'انتقالات المطار وجولات المدن والسفر بين المدن'], ['Experienced, licensed drivers', 'سائقون مرخصون وذوو خبرة'], ['By the trip or by the day', 'بالمشوار أو باليوم']] },
  { slug: 'hotels-cruises', icon: 'boat', photo: 'felucca3', c: '#2d7fb8', pts: [['Hotels in every city on your route', 'فنادق في كل مدينة على مسارك'], ['Nile cruise cabins between Luxor and Aswan', 'كبائن الرحلات النيلية بين الأقصر وأسوان'], ['Booked together with your transfers and tours', 'تُحجز مع انتقالاتك وجولاتك'], ['One quote for the whole trip', 'عرض سعر واحد للرحلة كلها']] },
  { slug: 'private-jet', icon: 'star', photo: 'balloons', c: '#c4584a', pts: [['Quotes for private flights inside Egypt and abroad', 'عروض أسعار للطيران الخاص داخل مصر وخارجها'], ['Your schedule and your airports', 'مواعيدك ومطاراتك'], ['A car waiting when you land', 'سيارة في انتظارك عند الهبوط']] },
  { slug: 'events', icon: 'users', photo: 'cairoDomes', c: '#0f9b8e', pts: [['Venues for conferences and meetings', 'قاعات للمؤتمرات والاجتماعات'], ['Incentive trips for teams', 'رحلات تحفيزية لفرق العمل'], ['Group transport, hotels and guides', 'انتقالات وفنادق ومرشدون للمجموعات'], ['One coordinator from start to finish', 'منسق واحد من البداية للنهاية']] }
];
// The home page slider: two photos per slide and the place it lights on the map.
const HERO = [{ k: 'cairo', a: 'camelPyramid', b: 'cairoDomes' }, { k: 'luxor', a: 'balloon', b: 'balloons' }, { k: 'aswan', a: 'felucca3', b: 'aswan' }];
const EGMAP = require('./egypt-map');

const CSS = `
:root{--ink:#14181b;--text:#5f6468;--nile:#0f9b8e;--nile2:#0b7f74;--gold:#d8a640;--goldsoft:#f3dba3;--sand:#f6f0e4;--sand2:#efe5d2;--line:#ece4d4;--night:#16262b;--blue:#2d7fb8;--rose:#c4584a;--r:18px;--shadow:0 14px 40px rgba(20,24,27,.10)}
*{box-sizing:border-box}html{scroll-behavior:smooth;overflow-x:clip}
body{margin:0;background:#fff;color:var(--text);font:400 16px/1.75 Poppins,system-ui,sans-serif;overflow-x:hidden}
[dir=rtl] body{font-family:Cairo,Tahoma,sans-serif;font-size:17px}
h1,h2,h3,h4{color:var(--ink);font-weight:700;line-height:1.2;margin:0;text-wrap:balance}
h1{font-size:clamp(2.3rem,5.2vw,4.1rem);letter-spacing:-.02em}h2{font-size:clamp(1.8rem,3.4vw,2.8rem);letter-spacing:-.01em}h3{font-size:1.2rem}
[dir=rtl] h1,[dir=rtl] h2{letter-spacing:0}
p{margin:.6em 0}a{color:inherit}img{max-width:100%;display:block}
.wrap{width:min(1220px,92vw);margin:auto}.ltr{direction:ltr;unicode-bidi:isolate;display:inline-block}
.skip{position:absolute;top:0;left:0;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.skip:focus{width:auto;height:auto;clip-path:none;top:12px;inset-inline-start:12px;z-index:99;background:#fff;padding:8px 14px;border-radius:8px}
:focus-visible{outline:3px solid var(--gold);outline-offset:3px}
.kick{font:400 1.5rem/1 Caveat,cursive;color:var(--nile);display:inline-flex;align-items:center;gap:10px;margin-bottom:12px}
[dir=rtl] .kick{font:400 1.45rem/1.3 "Aref Ruqaa",serif}
.kick::before{content:"";width:28px;height:2px;background:var(--gold);border-radius:2px}
.hl{position:relative;z-index:0;white-space:nowrap}.hl::after{content:"";position:absolute;z-index:-1;inset-inline:-.08em;bottom:.08em;height:.32em;background:var(--gold);border-radius:4px;transform:scaleX(0);transform-origin:var(--o,left);transition:transform .9s .4s cubic-bezier(.2,.8,.2,1)}
[dir=rtl] .hl::after{--o:right}.in .hl::after,.hl.in::after{transform:scaleX(1)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;background:var(--nile);color:#fff;border:0;border-radius:10px;padding:13px 26px;font:700 .92rem/1 inherit;font-family:inherit;text-decoration:none;cursor:pointer;transition:transform .25s,background .25s,box-shadow .25s;box-shadow:0 8px 20px rgba(15,155,142,.25)}
.btn:hover{background:var(--nile2);transform:translateY(-2px)}.btn.gold{background:var(--gold);color:var(--ink);box-shadow:0 8px 20px rgba(216,166,64,.3)}.btn.gold:hover{background:#c89530}
.btn.ghost{background:transparent;border:2px solid currentColor;box-shadow:none}
section{padding:110px 0}.sand{background:var(--sand)}
.dotbg{background-image:radial-gradient(rgba(20,24,27,.09) 1.4px,transparent 1.6px);background-size:14px 14px}
.head{max-width:640px;margin-bottom:46px}.head.c{margin-inline:auto;text-align:center}.head.c .kick{justify-content:center}.head p{font-size:1.02rem}
/* header */
header.top{position:sticky;top:0;z-index:40;background:rgba(255,255,255,.0);transition:background .35s,box-shadow .35s,padding .35s;padding:18px 0}
body.onphoto header.top:not(.solid) :is(.brand,nav.main>a,.dd>a,.lang,.burger){color:#fff}body.onphoto header.top:not(.solid) .brand small{color:var(--goldsoft)}
header.top.solid{background:#fff;box-shadow:0 6px 30px rgba(20,24,27,.08);padding:10px 0}
.bar{display:flex;align-items:center;gap:24px}
.brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:var(--ink);font-weight:800;font-size:1.35rem;letter-spacing:-.01em;white-space:nowrap}
.brand svg{flex:none}.brand small{display:block;font-size:.58rem;letter-spacing:.32em;color:var(--nile);font-weight:600;text-transform:uppercase;margin-top:-3px}
[dir=rtl] .brand small{letter-spacing:0;font-size:.72rem}
nav.main{margin-inline:auto;display:flex;align-items:center}
nav.main>a,nav.main .dd>a{position:relative;padding:8px 18px;text-decoration:none;color:var(--ink);font-weight:500;font-size:.95rem;transition:color .25s}
nav.main>a+a::before,nav.main>*+*::before{content:"";position:absolute;inset-inline-start:-2px;top:50%;width:5px;height:5px;margin-top:-2.5px;border-radius:50%;background:var(--gold)}
nav.main a:hover,nav.main a[aria-current]{color:var(--nile)}
.dd{position:relative}.dd>a::after{content:"";display:inline-block;width:6px;height:6px;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg);margin-inline-start:8px;vertical-align:3px}
.dd .menu{position:absolute;top:calc(100% + 14px);inset-inline-start:0;min-width:230px;background:#fff;border-radius:14px;box-shadow:var(--shadow);padding:10px;opacity:0;visibility:hidden;transform:translateY(10px);transition:.3s}
.dd:hover .menu,.dd:focus-within .menu{opacity:1;visibility:visible;transform:none}
.dd .menu a{display:block;padding:9px 14px;border-radius:8px;text-decoration:none;color:var(--ink);font-size:.92rem;transition:background .2s,color .2s,padding .2s}
.dd .menu a:hover{background:var(--sand);color:var(--nile);padding-inline-start:20px}
.tools{display:flex;align-items:center;gap:12px}
.lang{font-weight:600;text-decoration:none;color:var(--ink);font-size:.92rem}
.burger{width:44px;height:44px;border:0;border-radius:10px;background:transparent;cursor:pointer;display:grid;place-items:center;color:var(--ink)}
.burger span{display:block;width:22px;height:2px;background:currentColor;border-radius:2px;box-shadow:0 -7px 0 currentColor,0 7px 0 currentColor}
.panel{position:fixed;inset:0;z-index:60;visibility:hidden}.panel.open{visibility:visible}
.panel .shade{position:absolute;inset:0;background:rgba(10,18,20,.55);opacity:0;transition:opacity .35s}
.panel .box{position:absolute;top:0;bottom:0;inset-inline-end:0;width:min(400px,88vw);background:var(--night);color:#cfd8da;padding:34px 30px;transform:translateX(100%);transition:transform .45s cubic-bezier(.2,.8,.2,1);overflow:auto}
[dir=rtl] .panel .box{transform:translateX(-100%)}
.panel.open .shade{opacity:1}.panel.open .box{transform:none}
.panel h3{color:#fff;margin:26px 0 10px}.panel a{color:#fff}.panel nav a{display:block;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.09);text-decoration:none;font-weight:500}
.panel .x{position:absolute;top:18px;inset-inline-end:18px;width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:none;color:#fff;font-size:22px;cursor:pointer}
/* hero */
.hero{position:relative;margin-top:-82px;padding:150px 0 90px;background:var(--sand);overflow:hidden}
.hero .wrap{display:grid;grid-template-columns:1.05fr .95fr;gap:40px;align-items:center}
.hero h1{margin-bottom:18px}.hero .lead{font-size:1.1rem;max-width:520px}
.arches{position:relative;height:560px}
.arch{position:absolute;overflow:hidden;border-radius:999px 999px 24px 24px;box-shadow:var(--shadow);background:var(--sand2)}
.arch img{width:100%;height:100%;object-fit:cover;transition:transform 6s ease}.arch:hover img{transform:scale(1.08)}
.arch.a{width:58%;height:92%;inset-inline-start:2%;top:0}.arch.b{width:46%;height:70%;inset-inline-end:0;bottom:-6%;border:8px solid #fff}
.hero .map{position:absolute;z-index:0;top:90px;bottom:20px;inset-inline-start:calc(50% - 360px);width:620px;pointer-events:none}
.hero .map svg{width:100%;height:100%;-webkit-mask-image:linear-gradient(90deg,transparent 5%,#000 50%);mask-image:linear-gradient(90deg,transparent 5%,#000 50%)}
.hero .map .nile{stroke-dasharray:900;stroke-dashoffset:900;animation:nile 3.2s .3s ease forwards}@keyframes nile{to{stroke-dashoffset:0}}
.hero .map .pin circle:first-child{transform-box:fill-box;transform-origin:center;transition:transform .5s,fill-opacity .5s}
.hero .map .pin.on circle:first-child{animation:pulse 1.8s ease-out infinite;fill-opacity:.45}@keyframes pulse{0%{transform:scale(.6)}100%{transform:scale(2.2);fill-opacity:0}}
.hero .wrap{position:relative;z-index:1}
.hslide{position:relative;height:580px}
.hs{position:absolute;inset:0;visibility:hidden;opacity:0;transition:opacity 1.1s ease,visibility 0s 1.1s}
.hs.on{visibility:visible;opacity:1;transition:opacity 1.1s ease}
.hs.on .arch img{animation:kb 7s ease-out both}@keyframes kb{from{transform:scale(1.16)}to{transform:scale(1)}}
.hs .arch.b{opacity:0;transform:translateY(50px);transition:opacity .8s .35s,transform .9s .35s cubic-bezier(.2,.8,.2,1)}
.hs.on .arch.b{opacity:1;transform:none}
.hs .cap{position:absolute;z-index:2;inset-inline-start:6%;bottom:16%;display:flex;align-items:center;gap:8px;background:#fff;color:var(--ink);font-weight:700;padding:10px 18px 10px 12px;border-radius:999px;text-decoration:none;box-shadow:var(--shadow);opacity:0;transform:translateX(-30px);transition:opacity .7s .7s,transform .7s .7s}
[dir=rtl] .hs .cap{transform:translateX(30px);padding:10px 12px 10px 18px}
.hs.on .cap{opacity:1;transform:none}.hs .cap svg{color:var(--gold)}
.hctl{position:absolute;z-index:3;bottom:-8px;inset-inline-start:2%;display:flex;align-items:center;gap:14px}
.hctl .arr{width:46px;height:46px;border-radius:50%;border:0;background:#fff;color:var(--ink);cursor:pointer;display:grid;place-items:center;box-shadow:0 6px 18px rgba(0,0,0,.12);transition:background .25s,color .25s}
.hctl .arr:hover{background:var(--nile);color:#fff}[dir=rtl] .hctl .arr svg{transform:scaleX(-1)}
.hdots{display:flex;gap:8px}.hdots button{width:10px;height:10px;border-radius:99px;border:0;background:rgba(20,24,27,.2);cursor:pointer;padding:0;transition:width .35s,background .35s}
.hdots button[aria-current]{width:30px;background:var(--nile)}
.sun{position:absolute;z-index:2;width:120px;height:120px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#ffe6a6,var(--gold));inset-inline-end:8%;top:2%;opacity:.95;animation:float 7s ease-in-out infinite}
/* prices (three cards, the middle one raised) */
.tiers{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;align-items:center}
.tier{background:var(--sand);border-radius:22px;padding:44px 34px;text-align:center;position:relative;transition:transform .35s,box-shadow .35s}
.tier:hover{transform:translateY(-6px);box-shadow:var(--shadow)}
.tier h3{font-size:1.35rem}.tier .pr{margin:18px 0 6px;color:var(--ink);font-weight:800;font-size:2.8rem;line-height:1}.tier .pr small{font-size:.9rem;font-weight:600;color:var(--text)}
.tier .pr .fr{display:block;font-size:.8rem;font-weight:600;text-transform:uppercase;letter-spacing:.12em;color:var(--text);margin-bottom:6px}
.tier ul{list-style:none;padding:0;margin:22px 0 28px}.tier li{padding:7px 0;font-size:.94rem}
.tier.mid{background:var(--gold);padding:62px 34px}.tier.mid :is(h3,.pr,.pr small,.pr .fr,li){color:var(--ink)}.tier.mid .btn{background:var(--ink);box-shadow:none}
.tier.dark{background:var(--night)}.tier.dark :is(h3,.pr){color:#fff}.tier.dark :is(li,.pr small,.pr .fr){color:#cfd8da}
.tier .badge{position:absolute;top:18px;inset-inline-end:18px;background:var(--nile);color:#fff;font-size:.72rem;font-weight:700;padding:6px 12px;border-radius:6px;text-transform:uppercase;letter-spacing:.06em}
.foot-note{text-align:center;font-size:.88rem;margin-top:30px}
/* next adventure: text and a big arch photo that runs to the edge */
.adv{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center}
.adv .ph{height:540px;border-radius:999px 0 0 999px;overflow:hidden;margin-inline-end:calc((100vw - min(1220px,92vw)) / -2)}
[dir=rtl] .adv .ph{border-radius:0 999px 999px 0}
.adv .ph img{width:100%;height:100%;object-fit:cover}
.choose{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:30px}
.choose a{display:flex;gap:14px;align-items:center;padding:18px;border-radius:16px;background:#fff;box-shadow:var(--shadow);text-decoration:none;transition:transform .3s}
.choose a:hover{transform:translateY(-4px)}.choose .ic{flex:none;width:50px;height:50px;border-radius:14px;display:grid;place-items:center;color:#fff;background:var(--c,var(--nile))}
.choose b{display:block;color:var(--ink)}.choose small{font-size:.84rem}
/* service pages */
.svbox{display:grid;grid-template-columns:1.1fr .9fr;gap:60px;align-items:start}
.svbox .ph{border-radius:999px 999px 24px 24px;overflow:hidden;height:520px;box-shadow:var(--shadow)}.svbox .ph img{width:100%;height:100%;object-fit:cover}
.box .more{display:inline-flex;align-items:center;gap:6px;margin-top:10px;font-weight:700;color:var(--c,var(--nile));text-decoration:none}
.box .more svg{transition:transform .3s}.box:hover .more svg{transform:translateX(5px)}[dir=rtl] .box .more svg{transform:scaleX(-1)}[dir=rtl] .box:hover .more svg{transform:scaleX(-1) translateX(5px)}
a.box{display:block;text-decoration:none;color:inherit}
@keyframes float{50%{transform:translateY(-14px)}}
.search{position:relative;z-index:3;margin-top:34px;background:#fff;border-radius:20px;box-shadow:var(--shadow);display:grid;grid-template-columns:1.7fr 1fr 1fr auto;gap:0;align-items:center;padding:12px;max-width:760px}
.search label{display:flex;gap:12px;align-items:center;padding:8px 16px;border-inline-end:1px solid var(--line);cursor:pointer}
.search label:nth-of-type(3){border:0}
.search .ic{flex:none;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:var(--sand);color:var(--nile)}
.search b{display:block;color:var(--ink);font-size:.9rem}.search select,.search input{border:0;background:transparent;font:inherit;font-size:.88rem;color:var(--text);padding:0;width:100%;outline:none}
.search .btn{height:58px;padding:0 30px}
/* intro + features */
.split{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center}
.feat{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;margin-top:60px}
.feat a{position:relative;display:flex;align-items:center;gap:16px;height:120px;border-radius:var(--r);overflow:hidden;text-decoration:none;color:#fff;font-weight:700;font-size:1.1rem;isolation:isolate}
.feat img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;transition:transform .8s}.feat a:hover img{transform:scale(1.1)}
.feat a::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,var(--c) 0 34%,rgba(0,0,0,.25) 34.2%)}
[dir=rtl] .feat a::before{background:linear-gradient(-90deg,var(--c) 0 34%,rgba(0,0,0,.25) 34.2%)}
.feat .i{width:34%;display:grid;place-items:center}.feat .i svg{width:46px;height:46px;transition:transform .4s}.feat a:hover .i svg{transform:translateY(-4px) rotate(-6deg)}
/* tour cards */
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:30px}
.card{background:#fff;border-radius:var(--r);box-shadow:0 6px 24px rgba(20,24,27,.07);overflow:hidden;display:flex;flex-direction:column;transition:transform .35s,box-shadow .35s}
.card:hover{transform:translateY(-8px);box-shadow:0 22px 44px rgba(20,24,27,.13)}
.card .ph{position:relative;height:250px;overflow:hidden}.card .ph img{width:100%;height:100%;object-fit:cover;transition:transform 1s}.card:hover .ph img{transform:scale(1.08)}
.card .tag{position:absolute;top:16px;inset-inline-end:16px;background:var(--c,var(--nile));color:#fff;font-size:.72rem;font-weight:700;padding:4px 12px;border-radius:30px;text-transform:uppercase;letter-spacing:.04em}
.card .meta{position:relative;margin:-24px 20px 0;background:#fff;border-radius:12px;box-shadow:0 6px 18px rgba(20,24,27,.1);display:flex;justify-content:space-between;align-items:center;padding:10px 16px;font-size:.82rem;z-index:2}
.card .meta span{display:flex;align-items:center;gap:6px}.card .meta svg{color:var(--c,var(--nile))}
.card .bd{padding:20px 24px 24px;display:flex;flex-direction:column;flex:1}.card h3 a{text-decoration:none}.card h3 a:hover{color:var(--c,var(--nile))}
.card .pin{display:flex;align-items:center;gap:6px;font-size:.85rem;margin:6px 0 10px}.card .pin svg{color:var(--c,var(--nile))}
.card .stops{font-size:.9rem;flex:1;border-bottom:1px solid var(--line);padding-bottom:16px}
.card .ft{display:flex;justify-content:space-between;align-items:flex-end;padding-top:16px}
.card .ft .btn{padding:10px 20px;background:var(--c,var(--nile));box-shadow:none}
.price{text-align:end;line-height:1.1}.price small{display:block;font-size:.8rem}.price b{font-size:1.5rem;color:var(--ink)}
.list .cards{grid-template-columns:1fr}.list .card{flex-direction:row}.list .card .ph{width:38%;height:auto;min-height:230px}.list .card .meta{position:absolute;margin:0;bottom:16px;inset-inline-start:16px}
/* destinations */
.dests{display:grid;grid-template-columns:repeat(3,1fr);gap:26px}
.dest{position:relative;height:420px;border-radius:var(--r);overflow:hidden;color:#fff;text-decoration:none;isolation:isolate;display:flex;flex-direction:column;justify-content:flex-end;padding:28px;text-align:center}
.dest img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;transition:transform 1.2s}
.dest::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,transparent 35%,rgba(10,18,20,.78));transition:background .5s}
.dest h3{color:#fff;font-size:1.6rem;transition:transform .55s cubic-bezier(.2,.8,.2,1)}.dest p{margin:4px 0 0;font-size:.9rem;transition:transform .55s cubic-bezier(.2,.8,.2,1)}
.dest .go{margin:14px auto 0;background:#fff;color:var(--ink);padding:10px 22px;border-radius:10px;font-weight:700;font-size:.85rem;opacity:0;transform:translateY(20px);transition:.45s}
.dest:hover img{transform:scale(1.12)}.dest:hover::before{background:rgba(10,18,20,.55)}.dest:hover h3,.dest:hover p{transform:translateY(-120px)}.dest:hover .go{opacity:1;transform:translateY(-120px)}
.dest .n{position:absolute;top:20px;inset-inline-start:20px;background:var(--gold);color:var(--ink);font-weight:700;font-size:.78rem;padding:4px 12px;border-radius:30px}
/* full-bleed band with zooming background and an image slider */
.band{position:relative;overflow:hidden;color:#fff;padding:120px 0;isolation:isolate}
.band .bg{position:absolute;inset:-10%;z-index:-2;background-size:cover;background-position:center;will-change:transform}
.band::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(10,18,20,.25),rgba(10,18,20,.8))}
[dir=rtl] .band::before{background:linear-gradient(-90deg,rgba(10,18,20,.25),rgba(10,18,20,.8))}
.band h2,.band h3{color:#fff}.band .kick{color:var(--goldsoft)}
.checks{list-style:none;padding:0;margin:22px 0 30px}.checks li{display:flex;gap:12px;align-items:flex-start;margin:12px 0;font-weight:500}
.checks li::before{content:"✓";flex:none;width:26px;height:26px;border-radius:50%;background:var(--gold);color:var(--ink);display:grid;place-items:center;font-weight:800;font-size:.8rem;margin-top:2px}
/* slider */
.slider{position:relative;overflow:hidden;border-radius:var(--r)}
.slider .track{display:flex;transition:transform .6s cubic-bezier(.25,.8,.25,1)}
.slider .slide{flex:0 0 calc(100%/var(--per,1));padding:0 calc(var(--gap,0px)/2)}
.slider.photos{height:470px;box-shadow:0 20px 50px rgba(0,0,0,.35)}.slider.photos .track,.slider.photos .slide{height:100%}.slider.photos img{width:100%;height:100%;object-fit:cover}
.slider .arr{position:absolute;top:50%;margin-top:-24px;width:48px;height:48px;border-radius:50%;border:0;background:rgba(255,255,255,.92);color:var(--ink);cursor:pointer;display:grid;place-items:center;z-index:3;opacity:0;transition:opacity .3s,transform .3s;box-shadow:0 6px 18px rgba(0,0,0,.15)}
.slider:hover .arr,.slider .arr:focus-visible{opacity:1}.slider .arr:hover{transform:scale(1.08)}
.slider .arr.p{inset-inline-start:16px}.slider .arr.n{inset-inline-end:16px}[dir=rtl] .slider .arr svg{transform:scaleX(-1)}
.slider .dots{position:absolute;bottom:16px;inset-inline:0;display:flex;justify-content:center;gap:8px;z-index:3;background:none}
.slider .dots button{width:10px;height:10px;border-radius:10px;border:0;background:rgba(255,255,255,.6);cursor:pointer;padding:0;transition:width .35s,background .35s}
.slider .dots button[aria-current]{width:28px;background:var(--gold)}
.slider.svc{overflow:hidden;border-radius:0;padding-bottom:50px}.slider.svc .dots{bottom:0}.slider.svc .dots button{background:var(--line)}
.svc-card{background:var(--nile);color:#e8f6f4;border-radius:var(--r);padding:34px;min-height:250px;position:relative;overflow:hidden}
.slide:nth-child(even) .svc-card{background:var(--night)}
.svc-card h3{color:#fff;margin:14px 0 8px;font-size:1.35rem}.svc-card .num{font:700 3rem/1 Poppins,sans-serif;color:rgba(255,255,255,.14);position:absolute;top:18px;inset-inline-end:24px}
a.svc-card{display:block;text-decoration:none;height:100%;transition:transform .35s}a.svc-card:hover{transform:translateY(-6px)}
.svc-card .go{display:inline-flex;align-items:center;gap:6px;margin-top:6px;font-weight:700;color:var(--goldsoft)}[dir=rtl] .svc-card .go svg{transform:scaleX(-1)}
.svc-card img{width:70px;height:70px;border-radius:50%;object-fit:cover;border:3px solid rgba(255,255,255,.35)}
/* steps */
.steps{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(3,1fr);gap:30px;counter-reset:s}
.steps li{position:relative;background:#fff;border-radius:var(--r);padding:34px 30px;box-shadow:0 6px 24px rgba(20,24,27,.06);counter-increment:s;transition:transform .35s}
.steps li:hover{transform:translateY(-6px)}
.steps li::before{content:counter(s,decimal-leading-zero);display:block;font:800 2.6rem/1 Poppins,sans-serif;color:var(--gold);margin-bottom:14px}
.split .steps li::after{display:none}.steps li::after{content:"";position:absolute;top:56px;inset-inline-end:-30px;width:30px;border-top:2px dashed var(--gold)}.steps li:last-child::after{display:none}
/* inner page hero */
.phero{position:relative;margin-top:-82px;padding:190px 0 110px;text-align:center;color:#fff;overflow:hidden;isolation:isolate}
.phero .bg{position:absolute;inset:-8%;z-index:-2;background-size:cover;background-position:center}
.phero::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(10,18,20,.55),rgba(10,18,20,.35) 60%,rgba(10,18,20,.6))}
.phero h1{color:#fff}.phero .crumb{margin-top:14px;font-size:.9rem;opacity:.9}.phero .crumb a{text-decoration:none}
/* tours page tools */
.toolbar{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;margin-bottom:34px}
.chips{display:flex;flex-wrap:wrap;gap:8px}.chips a{padding:9px 18px;border-radius:30px;background:var(--sand);text-decoration:none;color:var(--ink);font-weight:500;font-size:.9rem;transition:.25s}
.chips a:hover{background:var(--sand2)}.chips a[aria-current]{background:var(--nile);color:#fff}
.tb-r{display:flex;gap:10px;align-items:center}.tb-r select{border:1px solid var(--line);border-radius:10px;padding:9px 12px;font:inherit;font-size:.9rem;background:#fff}
.view{display:flex;border:1px solid var(--line);border-radius:10px;overflow:hidden}.view button{border:0;background:#fff;padding:9px 12px;cursor:pointer;color:var(--text)}.view button[aria-pressed=true]{background:var(--nile);color:#fff}
.count{font-size:.9rem}
/* tour page */
.tstrip{background:var(--sand);padding:34px 0}.tstrip .wrap{display:flex;flex-wrap:wrap;gap:20px 40px;align-items:center;justify-content:space-between}
.facts{display:flex;flex-wrap:wrap;gap:30px}.fact{display:flex;gap:12px;align-items:center}.fact .ic{width:50px;height:50px;border-radius:50%;background:var(--nile);color:#fff;display:grid;place-items:center}
.fact small{display:block;font-size:.8rem}.fact b{color:var(--ink)}
.tlay{display:grid;grid-template-columns:1fr 380px;gap:50px;align-items:start}
.tlay h2{font-size:1.7rem;margin:0 0 14px}.tlay .blk{padding:0 0 40px;margin-bottom:40px;border-bottom:1px solid var(--line)}
.ie{display:grid;grid-template-columns:1fr 1fr;gap:8px 24px;list-style:none;padding:0;margin:0}.ie li{display:flex;gap:10px;align-items:center}
.ie .y::before{content:"✓";color:var(--nile);font-weight:800}.ie .n::before{content:"✕";color:var(--rose);font-weight:800}
.acc details{border-bottom:1px solid var(--line)}.acc summary{list-style:none;cursor:pointer;padding:18px 0;font-weight:700;color:var(--ink);display:flex;justify-content:space-between;gap:10px}
.acc summary::-webkit-details-marker{display:none}.acc summary b{color:var(--nile);margin-inline-end:6px}
.acc summary::after{content:"";width:9px;height:9px;border:solid var(--ink);border-width:0 2px 2px 0;transform:rotate(-45deg);transition:transform .3s;margin-top:6px;flex:none}
[dir=rtl] .acc summary::after{transform:rotate(135deg)}.acc details[open] summary::after{transform:rotate(45deg)}
.acc .in{padding:0 0 18px}.acc .s{padding:6px 0}.acc .s b{color:var(--ink)}
.gal{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.gal button{border:0;padding:0;border-radius:14px;overflow:hidden;cursor:zoom-in;height:170px}
.gal img{width:100%;height:100%;object-fit:cover;transition:transform .7s}.gal button:hover img{transform:scale(1.1)}
.book{position:sticky;top:96px;background:#fff;border-radius:var(--r);box-shadow:var(--shadow);padding:28px}
.book .row{display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-bottom:1px solid var(--line)}
.book .big{font-size:2rem;font-weight:800;color:var(--ink)}
.step{display:flex;align-items:center;gap:12px}.step button{width:32px;height:32px;border-radius:50%;border:1px solid var(--line);background:#fff;cursor:pointer;font-size:1.1rem;color:var(--ink)}
.step output{min-width:20px;text-align:center;font-weight:700;color:var(--ink)}
.book input[type=date]{border:1px solid var(--line);border-radius:10px;padding:8px 10px;font:inherit;font-size:.9rem}
.book .btn{width:100%;margin-top:20px}.book .note{font-size:.82rem;margin-top:12px;text-align:center}
.lb{position:fixed;inset:0;z-index:80;background:rgba(10,18,20,.92);display:grid;place-items:center;opacity:0;visibility:hidden;transition:.3s}.lb.open{opacity:1;visibility:visible}
.lb img{max-width:90vw;max-height:84vh;border-radius:12px;transform:scale(.92);transition:transform .35s}.lb.open img{transform:none}
.lb button{position:absolute;top:20px;inset-inline-end:20px;width:46px;height:46px;border-radius:50%;border:0;background:#fff;font-size:24px;cursor:pointer}
/* contact, about, forms */
.boxes{display:grid;grid-template-columns:repeat(3,1fr);gap:26px}
.box{background:#fff;border-radius:var(--r);padding:34px;box-shadow:0 6px 24px rgba(20,24,27,.06);transition:transform .35s}.box:hover{transform:translateY(-6px)}
.box .ic{width:58px;height:58px;border-radius:50%;display:grid;place-items:center;background:var(--c,var(--nile));color:#fff;margin-bottom:18px}
.box h3{margin-bottom:8px}.box a{color:var(--nile);font-weight:600;text-decoration:none}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;text-align:center;margin-top:50px}
.stats b{display:block;font:800 clamp(2.2rem,4vw,3.2rem)/1 Poppins,sans-serif;color:var(--nile)}.stats span{font-size:.95rem}
.rqbox{display:grid;grid-template-columns:1fr 360px;gap:40px;align-items:start}
.rq{background:#fff;border-radius:var(--r);box-shadow:var(--shadow);padding:34px;display:grid;gap:16px}
.rq label{display:grid;gap:6px;font-weight:600;color:var(--ink);font-size:.9rem}
.rq input,.rq select,.rq textarea{border:1px solid var(--line);border-radius:10px;padding:12px 14px;font:inherit;font-size:.95rem;color:var(--ink);background:#fff;font-weight:400;transition:border .2s,box-shadow .2s}
.rq input:focus,.rq select:focus,.rq textarea:focus{outline:none;border-color:var(--nile);box-shadow:0 0 0 4px rgba(15,155,142,.12)}
.rq .two{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.rq .ok{display:flex;gap:10px;align-items:flex-start;font-weight:400}.rq .ok input{margin-top:6px}
.err{color:var(--rose);font-weight:600}.done{background:#fff;border-radius:var(--r);box-shadow:var(--shadow);padding:40px;text-align:center}
.done h2{color:var(--nile)}.aside{background:var(--night);color:#cfd8da;border-radius:var(--r);padding:30px}.aside h3{color:#fff}.aside a{color:#fff}
.prose{max-width:760px}.prose p{font-size:1.05rem}
/* footer */
footer{position:relative;color:#b9c4c7;padding:100px 0 30px;isolation:isolate;overflow:hidden}
footer .bg{position:absolute;inset:0;z-index:-2;background-size:cover;background-position:center}
footer::before{content:"";position:absolute;inset:0;z-index:-1;background:rgba(18,32,37,.86)}
.fgrid{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:50px;align-items:start}
footer h2{color:#fff;font-size:clamp(1.7rem,3vw,2.5rem)}footer h3{color:#fff;margin-bottom:14px}
footer a{color:#fff;text-decoration:none}footer a:hover{color:var(--goldsoft)}
.pill{display:inline-block;background:var(--nile);padding:9px 18px;border-radius:10px;font-weight:600;margin:6px 0}
.soc{display:flex;gap:10px;margin-top:12px}.soc a{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.08);transition:background .3s,transform .3s}
.soc a:hover{background:var(--gold);color:var(--ink);transform:translateY(-3px)}
.fbot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;border-top:1px solid rgba(255,255,255,.1);margin-top:60px;padding-top:24px;font-size:.88rem}
.fbot nav{display:flex;gap:20px}
.totop{position:fixed;bottom:24px;inset-inline-end:24px;z-index:30;width:48px;height:48px;border-radius:50%;border:0;background:var(--nile);color:#fff;cursor:pointer;opacity:0;transform:translateY(20px);transition:.35s;box-shadow:0 10px 24px rgba(15,155,142,.35)}
.totop.show{opacity:1;transform:none}
/* entrance motion */
[data-a]{opacity:0;transition:opacity .9s ease,transform .9s cubic-bezier(.2,.8,.2,1);transition-delay:var(--d,0s)}
[data-a=up]{transform:translateY(46px)}[data-a=down]{transform:translateY(-40px)}[data-a=left]{transform:translateX(-60px)}[data-a=right]{transform:translateX(60px)}[data-a=zoom]{transform:scale(.9)}
[dir=rtl] [data-a=left]{transform:translateX(60px)}[dir=rtl] [data-a=right]{transform:translateX(-60px)}
[data-a].in{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important}[data-a]{opacity:1;transform:none}.hero .map .nile{stroke-dashoffset:0}.hs .arch.b,.hs .cap{opacity:1;transform:none}}
/* responsive */
@media (max-width:1060px){nav.main{display:none}.hero .wrap,.split,.tlay,.rqbox,.adv,.svbox{grid-template-columns:1fr}.arches,.hslide{height:440px}.hero .map{width:90vw;top:auto;height:70%;opacity:.6}
.tiers{grid-template-columns:1fr;max-width:520px;margin:auto}.tier.mid{padding:44px 34px}.adv .ph{height:380px}.svbox .ph{height:400px}.cards,.dests{grid-template-columns:repeat(2,1fr)}.book{position:static}.fgrid{grid-template-columns:1fr 1fr}}
@media (max-width:720px){section{padding:76px 0}.search{grid-template-columns:1fr}.search label{border:0;border-bottom:1px solid var(--line)}.search .btn{width:100%}
.cards,.dests,.feat,.steps,.boxes,.gal,.ie,.fgrid,.choose{grid-template-columns:1fr}.stats{grid-template-columns:repeat(2,1fr)}.steps li::after{display:none}.arches,.hslide{height:360px}.hs .cap{bottom:22%;font-size:.88rem}
.list .card{flex-direction:column}.list .card .ph{width:100%}.rq .two{grid-template-columns:1fr}.slider.photos{height:320px}.tools .btn{display:none}}
`;

// Small line icons (stroke follows the text colour).
const I = {
  pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 7 8.5-7"/>',
  chat: '<path d="M4 18.5 5.2 15A8 8 0 1 1 9 19l-5-.5z"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', up: '<path d="M12 19V5M6 11l6-6 6 6"/>', star: '<path d="m12 3 2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 17l-5.6 3 1.3-6.2L3 9.5l6.3-.7z"/>',
  boat: '<path d="M3 16h18l-2.5 4h-13zM12 3v13M12 3l6 10H12M12 6 7 13h5"/>', guide: '<circle cx="12" cy="6" r="3"/><path d="M6 21v-5a6 6 0 0 1 12 0v5M9 21v-4M15 21v-4"/>', wave: '<path d="M2 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 19c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M7 11l5-7 5 7"/>',
  map: '<path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>', fb: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
  ig: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6"/>', grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>', chev: '<path d="m9 5 7 7-7 7"/>'
};
const icon = (k, s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;
// Logo: a pyramid under the sun.
const LOGO = '<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><circle cx="28" cy="11" r="6" fill="#d8a640"/><path d="M4 34 18 9l14 25z" fill="#0f9b8e"/><path d="M18 9l14 25H18z" fill="#0b7f74"/><path d="M2 35h36" stroke="#14181b" stroke-width="2" stroke-linecap="round"/></svg>';

// Runs in the browser: header on scroll, side menu, entrance motion, zooming backgrounds, sliders, tours view, booking card, gallery.
const CLIENT_JS = `(()=>{const d=document,rtl=d.documentElement.dir==='rtl',$=(s,r=d)=>r.querySelector(s),$$=(s,r=d)=>[...r.querySelectorAll(s)];
const hd=$('header.top'),tt=$('.totop');const onS=()=>{const y=scrollY;hd&&hd.classList.toggle('solid',y>40);tt&&tt.classList.toggle('show',y>700)};addEventListener('scroll',onS,{passive:true});onS();
tt&&tt.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
const pn=$('.panel');const op=o=>{if(!pn)return;pn.classList.toggle('open',o);d.body.style.overflow=o?'hidden':'';if(o)$('.x',pn).focus()};
$$('[data-open]').forEach(b=>b.addEventListener('click',()=>op(true)));pn&&$$('.x,.shade',pn).forEach(b=>b.addEventListener('click',()=>op(false)));
d.addEventListener('keydown',e=>{if(e.key==='Escape'){op(false);lbx(false)}});
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -40px 0px'}):null;
$$('[data-a],.hl').forEach(el=>io?io.observe(el):el.classList.add('in'));
const zs=$$('[data-zoom]');const zoom=()=>{const h=innerHeight;zs.forEach(z=>{const r=z.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;const p=1-(r.top+r.height)/(h+r.height);z.style.transform='scale('+(1+p*.18).toFixed(3)+') translateY('+((p-.5)*40).toFixed(1)+'px)'})};
if(zs.length&&!matchMedia('(prefers-reduced-motion: reduce)').matches){addEventListener('scroll',()=>requestAnimationFrame(zoom),{passive:true});zoom()}
$$('.slider').forEach(s=>{const tr=$('.track',s),sl=$$('.slide',s),dots=$('.dots',s);let i=0,timer=null;
const per=()=>{const w=innerWidth,p=+(w<720?s.dataset.m||1:w<1060?s.dataset.t||s.dataset.per||1:s.dataset.per||1);s.style.setProperty('--per',p);return p};
const max=()=>Math.max(0,sl.length-per());
const go=n=>{const m=max();i=n>m?0:n<0?m:n;tr.style.transform='translateX('+(rtl?1:-1)*i*(100/per())+'%)';dots&&$$('button',dots).forEach((b,k)=>b.toggleAttribute('aria-current',k===i))};
if(dots){dots.innerHTML='';for(let k=0;k<=max();k++){const b=d.createElement('button');b.type='button';b.setAttribute('aria-label',(k+1)+' / '+(max()+1));b.addEventListener('click',()=>{go(k);rs()});dots.appendChild(b)}}
const nx=$('.arr.n',s),pv=$('.arr.p',s);nx&&nx.addEventListener('click',()=>{go(i+1);rs()});pv&&pv.addEventListener('click',()=>{go(i-1);rs()});
const ms=+s.dataset.auto||0;const st=()=>{if(ms&&!timer)timer=setInterval(()=>go(i+1),ms)},sp=()=>{clearInterval(timer);timer=null},rs=()=>{sp();st()};
s.addEventListener('mouseenter',sp);s.addEventListener('mouseleave',st);s.addEventListener('focusin',sp);
let x0=null;s.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});s.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40){go(i+((dx<0)!==rtl?1:-1));rs()}x0=null});
addEventListener('resize',()=>go(Math.min(i,max())));go(0);st()});
const hs=$('.hslide');if(hs){const S=$$('.hs',hs),D=$('.hdots',hs),pins=$$('.hero .map .pin');let i=0,tm=null;
const show=n=>{i=(n+S.length)%S.length;S.forEach((s,k)=>{s.classList.toggle('on',k===i);s.setAttribute('aria-hidden',k!==i)});$$('button',D).forEach((b,k)=>b.toggleAttribute('aria-current',k===i));pins.forEach(p=>p.classList.toggle('on',p.dataset.k===S[i].dataset.k))};
S.forEach((s,k)=>{const b=d.createElement('button');b.type='button';b.setAttribute('aria-label',(k+1)+' / '+S.length);b.addEventListener('click',()=>{show(k);rs()});D.appendChild(b)});
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,sp=()=>{clearInterval(tm);tm=null},rs=()=>{sp();if(!still)tm=setInterval(()=>show(i+1),6000)};
$('.arr.n',hs).addEventListener('click',()=>{show(i+1);rs()});$('.arr.p',hs).addEventListener('click',()=>{show(i-1);rs()});
hs.addEventListener('mouseenter',sp);hs.addEventListener('mouseleave',rs);hs.addEventListener('focusin',sp);
let x0=null;hs.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});hs.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40){show(i+((dx<0)!==rtl?1:-1));rs()}x0=null});
show(0);rs()}
const tl=$('#tours');if(tl){const cards=$$('.card',tl),srt=$('#sort'),dst=$('#dst'),cnt=$('#cnt');
const apply=()=>{const v=dst?dst.value:'';let L=cards.filter(c=>!v||(c.dataset.dests||'').split(' ').includes(v));cards.forEach(c=>c.hidden=!L.includes(c));
const o=srt?srt.value:'';L.sort((a,b)=>o==='low'?a.dataset.price-b.dataset.price:o==='high'?b.dataset.price-a.dataset.price:a.dataset.i-b.dataset.i);L.forEach(c=>c.parentElement.appendChild(c));if(cnt)cnt.textContent=L.length};
srt&&srt.addEventListener('change',apply);dst&&dst.addEventListener('change',apply);apply();
$$('.view button').forEach(b=>b.addEventListener('click',()=>{$$('.view button').forEach(x=>x.setAttribute('aria-pressed',x===b));tl.classList.toggle('list',b.dataset.v==='list')}))}
const bk=$('.book');if(bk){$$('.step',bk).forEach(g=>{const o=$('output',g),mn=+g.dataset.min||0;$$('button',g).forEach(b=>b.addEventListener('click',()=>{o.value=Math.max(mn,Math.min(50,+o.value+(+b.dataset.d)))}))});
$('.btn',bk).addEventListener('click',e=>{e.preventDefault();const q=new URLSearchParams({tour:bk.dataset.tour,adults:$('[data-k=adults] output',bk).value,children:$('[data-k=children] output',bk).value});const dt=$('input[type=date]',bk).value;if(dt)q.set('date',dt);location.href=bk.dataset.go+'?'+q})}
const lb=$('.lb');const lbx=(o,src)=>{if(!lb)return;if(src)$('img',lb).src=src;lb.classList.toggle('open',o)};
$$('.gal button').forEach(b=>b.addEventListener('click',()=>lbx(true,b.dataset.big)));lb&&lb.addEventListener('click',e=>{if(e.target===lb||e.target.tagName==='BUTTON')lbx(false)})
})()`;

const FORM_JS = `(()=>{const f=document.getElementById('rq');if(!f)return;const E=JSON.parse(f.dataset.err),b=f.querySelector('button'),e=document.getElementById('err');
const q=new URLSearchParams(location.search);['tour','adults','children','date'].forEach(k=>{const x=f.elements[k];if(x&&q.get(k)){const o=x.value;x.value=q.get(k);if(x.tagName==='SELECT'&&!x.value)x.value=o}});
const D=JSON.parse(f.dataset.pre),m=[];Object.keys(D).forEach(k=>{const v=q.get(k);if(v&&Object.prototype.hasOwnProperty.call(D[k],v))m.push(D[k][v])});if(/^\\d{1,2}$/.test(q.get('days')||''))m.push(q.get('days')+' '+f.dataset.days);if(m.length&&!f.elements.msg.value)f.elements.msg.value=m.join(' · ');
f.addEventListener('submit',async v=>{v.preventDefault();e.textContent='';const d=Object.fromEntries(new FormData(f));d.ok=f.elements.ok.checked;d.lang=document.documentElement.lang;b.disabled=true;const t=b.textContent;b.textContent=f.dataset.sending;
try{const r=await fetch('/api/site/request',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});const j=await r.json();if(!r.ok)throw new Error(j.why||j.error);
document.getElementById('ref').textContent=j.ref;f.hidden=true;const x=document.getElementById('done');x.hidden=false;x.focus()}
catch(x){e.textContent=E[x.message]||E.other;const el=f.elements[x.message];if(el&&el.focus)el.focus()}b.disabled=false;b.textContent=t})})()`;

function site(lang, origin, tours) {
  const L = lang === 'ar' ? 1 : 0, t = v => v[L], w = k => t(W[k]), base = L ? '/ar' : '';
  const url = p => base + (p === '/' ? (L ? '' : '/') : p) || '/';
  const pl = k => places[k];
  const tourUrl = x => url('/tours/' + x.id);
  const stops = x => [...new Set(x.plan.flat())].filter(k => !['arrive', 'depart', 'flycairo'].includes(k));
  const stopLine = (x, n = 5) => stops(x).slice(0, n).map(k => esc(pl(k)[L])).join(L ? '، ' : ', ') + (stops(x).length > n ? '…' : '');
  const len = x => x.kind === 'package' ? (L ? (x.days > 10 ? `${x.days} يومًا` : `${x.days} أيام`) : `${x.days} days`) : t(ui.kinds[x.kind]);
  const KC = { half: '#d8a640', day: '#2d7fb8', package: '#0f9b8e' };
  const tourPhoto = (x, w, h) => { const same = tours.filter(y => y.scene === x.scene), n = same.indexOf(x); if (n <= 0) return scenePhoto(x.scene, w, h); const pool = [...new Set(x.dests.slice().reverse().flatMap(d => destPhotos(d)))]; return pool[(n - 1) % pool.length](w, h); };
  const img = (src, alt = '', a = '') => `<img src="${src}" alt="${esc(alt)}" loading="lazy" decoding="async"${a}>`;

  function page({ path, title, desc, body, now, status, ld }) {
    const full = title ? `${title} · ${t(ui.brand)}` : `${t(ui.brand)} · ${w('kHero')}`, other = (L ? '' : '/ar') + (path === '/' ? (L ? '/' : '') : path);
    const link = (p, k) => `<a href="${url(p)}"${now === p ? ' aria-current="page"' : ''}>${esc(k)}</a>`;
    const alt = status ? '' : `<link rel="canonical" href="${origin}${url(path)}"><link rel="alternate" hreflang="en" href="${origin}${path}"><link rel="alternate" hreflang="ar" href="${origin}/ar${path === '/' ? '' : path}">`;
    const kindsMenu = Object.keys(ui.kinds).map(k => `<a href="${url('/tours')}?kind=${k}">${esc(t(ui.kinds[k]))}</a>`).join('');
    const svcMenu = SV.map((s, i) => `<a href="${url('/services/' + s.slug)}">${esc(t(ui.sv[i][0]))}</a>`).join('');
    const destMenu =Object.keys(dest).map(k => `<a href="${url('/destinations/' + k)}">${esc(t(dest[k]))}</a>`).join('');
    return `<!doctype html><html lang="${lang}" dir="${L ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(full)}</title><meta name="description" content="${esc(desc)}">${status ? '<meta name="robots" content="noindex">' : ''}${alt}
<meta property="og:title" content="${esc(full)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${photo('pyramids', 1200, 630)}"><meta name="theme-color" content="#0f9b8e">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="preconnect" href="https://images.unsplash.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${L ? 'Cairo:wght@400;500;600;700;800&family=Aref+Ruqaa:wght@400' : 'Poppins:wght@400;500;600;700;800&family=Caveat:wght@500'}&display=swap">
<style>${CSS}</style>${ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>` : ''}</head><body${body.startsWith('<div class="phero"') ? ' class="onphoto"' : ''}>
<a class="skip" href="#main">${L ? 'إلى المحتوى' : 'Skip to content'}</a>
<header class="top"><div class="wrap bar"><a class="brand" href="${url('/')}">${LOGO}<span>${esc(t(ui.brand))}<small>${L ? 'سياحة مصرية' : 'Egypt travel'}</small></span></a>
<nav class="main" aria-label="${esc(t(ui.menu))}">${link('/', w('home'))}<div class="dd"><a href="${url('/tours')}"${now === '/tours' ? ' aria-current="page"' : ''}>${esc(t(ui.tours))}</a><div class="menu">${kindsMenu}<a href="${url('/tours')}">${esc(t(ui.allTours))}</a></div></div><div class="dd"><a href="${url('/destinations')}"${now === '/destinations' ? ' aria-current="page"' : ''}>${esc(w('destinations'))}</a><div class="menu">${destMenu}</div></div><div class="dd"><a href="${url('/services')}"${now === '/services' ? ' aria-current="page"' : ''}>${esc(t(ui.services))}</a><div class="menu">${svcMenu}<a href="${url('/services')}">${esc(w('allSvc'))}</a></div></div>${link('/about', t(ui.about))}${link('/contact', w('contact'))}</nav>
<div class="tools"><a class="lang" href="${other || '/'}" lang="${L ? 'en' : 'ar'}" hreflang="${L ? 'en' : 'ar'}">${esc(t(ui.other))}</a><button class="burger" type="button" data-open aria-label="${esc(w('openMenu'))}"><span></span></button><a class="btn" href="${url('/request')}">${esc(w('plan'))}</a></div></div></header>
<div class="panel" role="dialog" aria-modal="true" aria-label="${esc(t(ui.menu))}"><div class="shade"></div><div class="box"><button class="x" type="button" aria-label="${esc(w('close'))}">×</button>
<a class="brand" href="${url('/')}" style="color:#fff">${LOGO}<span>${esc(t(ui.brand))}</span></a><p style="margin-top:18px">${esc(w('introP'))}</p>
<nav>${[['/', w('home')], ['/tours', t(ui.tours)], ['/destinations', w('destinations')], ['/services', t(ui.services)], ['/about', t(ui.about)], ['/contact', w('contact')], ['/request', w('plan')]].map(([p, k]) => `<a href="${url(p)}">${esc(k)}</a>`).join('')}</nav>
<h3>${esc(w('call'))}</h3><a class="ltr" href="tel:${contact.phone.replace(/\s/g, '')}">${contact.phone}</a><h3>${esc(w('write'))}</h3><a class="ltr" href="mailto:${contact.email}">${contact.email}</a>
<div class="soc"><a href="${contact.facebook}" rel="noopener" aria-label="Facebook">${icon('fb', 18)}</a><a href="${contact.instagram}" rel="noopener" aria-label="Instagram">${icon('ig', 18)}</a></div></div></div>
<main id="main">${body}</main>
<footer><div class="bg" style="background-image:url('${photo('felucca2', 1600)}')"></div><div class="wrap"><div class="fgrid"><div data-a="up"><a class="brand" href="${url('/')}" style="color:#fff;margin-bottom:22px">${LOGO}<span>${esc(t(ui.brand))}</span></a><h2>${esc(w('footT'))}</h2></div>
<div data-a="up" style="--d:.1s"><h3>${esc(w('call'))}</h3><a class="ltr" href="tel:${contact.phone.replace(/\s/g, '')}">${contact.phone}</a><p>${esc(t(ui.licence))} ${contact.licence} · ${L ? 'منذ' : 'Since'} ${contact.since}</p><div class="soc"><a href="${contact.facebook}" rel="noopener" aria-label="Facebook">${icon('fb', 18)}</a><a href="${contact.instagram}" rel="noopener" aria-label="Instagram">${icon('ig', 18)}</a></div></div>
<div data-a="up" style="--d:.2s"><h3>${esc(w('write'))}</h3><a class="pill ltr" href="mailto:${contact.email}">${contact.email}</a><p><a href="${url('/request')}">${esc(w('plan'))} →</a></p></div></div>
<div class="fbot"><div>© ${new Date().getFullYear()} ${esc(t(ui.brand))}. ${esc(w('rights'))}</div><nav><a href="${url('/tours')}">${esc(t(ui.tours))}</a><a href="${url('/privacy')}">${esc(w('privacy'))}</a><a href="/login">${esc(t(ui.staff))}</a></nav></div></div></footer>
<button class="totop" type="button" aria-label="${L ? 'لأعلى' : 'Back to top'}">${icon('up')}</button>
<script>${CLIENT_JS}</script></body></html>`;
  }

  const card = (x, i = 0) => `<article class="card" data-a="up" style="--d:${(i % 3) * 0.12}s;--c:${KC[x.kind]}" data-price="${x.price}" data-i="${i}" data-dests="${x.dests.join(' ')}">
<div class="ph"><a href="${tourUrl(x)}" tabindex="-1" aria-hidden="true">${img(tourPhoto(x, 700, 500), t(x.title))}</a><span class="tag">${esc(t(ui.kinds[x.kind]))}</span></div>
<div class="meta"><span>${icon('clock', 16)}${esc(len(x))}</span><span>${icon('map', 16)}${x.dests.length}</span></div>
<div class="bd"><h3><a href="${tourUrl(x)}">${esc(t(x.title))}</a></h3><div class="pin">${icon('pin', 15)}${x.dests.map(d => esc(t(dest[d]))).join(' · ')}</div><div class="stops">${stopLine(x, 5)}</div>
<div class="ft"><a class="btn" href="${tourUrl(x)}">${esc(w('details'))}</a><div class="price"><small>${esc(t(ui.from))}</small><b class="ltr">${money(x.price)}</b></div></div></div></article>`;
  const howSteps = `<ol class="steps">${ui.how.map(([h, p], i) => `<li data-a="up" style="--d:${i * 0.15}s"><h3>${esc(t(h))}</h3><p>${esc(t(p))}</p></li>`).join('')}</ol>`;
  const svcBoxes = (skip = '') => `<div class="boxes">${SV.map((s, i) => [s, i]).filter(([s]) => s.slug !== skip).map(([s, i], n) => `<a class="box" href="${url('/services/' + s.slug)}" data-a="up" style="--d:${(n % 3) * 0.12}s;--c:${s.c}"><span class="ic">${icon(s.icon, 26)}</span><h3>${esc(t(ui.sv[i][0]))}</h3><p>${esc(t(ui.sv[i][1]))}</p><span class="more">${esc(w('readMore'))} ${icon('arrow', 16)}</span></a>`).join('')}</div>`;
  const search = (a = '') => `<form class="search" action="${url('/request')}" method="get"${a}><label><span class="ic">${icon('pin')}</span><span><b>${esc(w('sWhere'))}</b><select name="to">${Object.entries(dest).map(([k, v]) => `<option value="${k}">${esc(t(v))}</option>`).join('')}</select></span></label>
<label><span class="ic">${icon('cal')}</span><span><b>${esc(w('sDays'))}</b><input name="days" type="number" min="1" max="30" value="7" aria-label="${esc(w('sDays'))}"></span></label><label><span class="ic">${icon('users')}</span><span><b>${esc(w('sPeople'))}</b><input name="adults" type="number" min="1" max="99" value="2" aria-label="${esc(w('sPeople'))}"></span></label>
<button class="btn">${icon('search', 18)}${esc(w('sGo'))}</button></form>`;
  const phero = (title, bg, crumb = '') => `<div class="phero"><div class="bg" data-zoom style="background-image:url('${bg}')"></div><div class="wrap"><h1 data-a="up">${esc(title)}</h1><div class="crumb" data-a="up" style="--d:.15s"><a href="${url('/')}">${esc(w('home'))}</a> · ${crumb || esc(title)}</div></div></div>`;
  const arr = `<button class="arr p" type="button" aria-label="${esc(w('prev'))}">${icon('chev', 20).replace('m9 5 7 7-7 7', 'm15 5-7 7 7 7')}</button><button class="arr n" type="button" aria-label="${esc(w('next'))}">${icon('chev', 20)}</button>`;
  const destCards = Object.keys(dest).map((k, i) => { const n = tours.filter(x => x.dests.includes(k)).length;
    return `<a class="dest" href="${url('/destinations/' + k)}" data-a="up" style="--d:${(i % 3) * 0.12}s">${img(destPhotos(k)[0](800, 1000), t(dest[k]))}<span class="n">${n} ${esc(w('toursIn'))}</span><h3>${esc(t(dest[k]))}</h3><p>${esc(t(W.dl[k]))}</p><span class="go">${esc(w('seeTours'))}</span></a>` }).join('');

  return {
    home() {
      const pk = tours.filter(x => x.kind === 'package').slice(0, 6), dy = [tours.find(x => x.kind === 'half'), ...tours.filter(x => x.kind === 'day').slice(0, 2)].filter(Boolean);
      const kinds = Object.keys(ui.kinds).map(k => ({ k, L: tours.filter(x => x.kind === k) })).filter(x => x.L.length);
      const days = tours.filter(x => x.kind === 'package').map(x => x.days);
      const tierInfo = { half: [w('hours')], day: [w('fullDay')], package: [days.length ? `${Math.min(...days)}–${Math.max(...days)} ${w('dayRange')}` : '', w('hotels')] };
      const tiers = kinds.map(({ k, L: list }, n) => `<div class="tier${n === 1 ? ' mid' : n === 2 ? ' dark' : ''}" data-a="up" style="--d:${n * 0.15}s">${n === 2 ? `<span class="badge">${esc(w('complete'))}</span>` : ''}<h3>${esc(t(ui.kinds[k]))}</h3>
<div class="pr"><span class="fr">${esc(w('fromWord'))}</span><span class="ltr">${money(Math.min(...list.map(x => x.price)))}</span> <small>${esc(w('perPerson'))}</small></div>
<ul>${[...(tierInfo[k] || []), ...W.inc.slice(0, 3).map(t)].filter(Boolean).map(v => `<li>${esc(v)}</li>`).join('')}</ul><a class="btn${n === 2 ? ' gold' : ''}" href="${url('/tours')}?kind=${k}">${esc(w('see'))}</a></div>`).join('');
      // slides behind the first are hidden, so their photos must not wait for lazy loading
      const himg = (src, alt, a = '') => `<img src="${src}" alt="${esc(alt)}" decoding="async"${a}>`;
      const slides = HERO.map((s, n) => `<div class="hs" data-k="${s.k}"><div class="arch a">${himg(photo(s.a, 700, 1000), t(dest[s.k]), n ? '' : ' fetchpriority="high"')}</div><div class="arch b">${himg(photo(s.b, 600, 800), '')}</div><a class="cap" href="${url('/destinations/' + s.k)}">${icon('pin', 18)}${esc(t(dest[s.k]))}</a></div>`).join('');
      return page({ path: '/', title: '', desc: t(ui.heroP), body: `<div class="hero"><div class="map" aria-hidden="true">${EGMAP.svg}</div><div class="wrap"><div>
<span class="kick" data-a="down">${esc(w('kHero'))}</span><h1 data-a="up">${esc(w('heroA'))} <span class="hl">${esc(w('heroB'))}</span><br>${esc(w('heroC'))}</h1><p class="lead" data-a="up" style="--d:.15s">${esc(t(ui.heroP))}</p>${search(' data-a="up" style="--d:.3s"')}</div>
<div class="hslide" data-a="zoom" style="--d:.2s" aria-roledescription="carousel"><div class="sun"></div>${slides}<div class="hctl">${arr}<div class="hdots"></div></div></div></div></div>
<section class="dotbg"><div class="wrap"><div class="split"><div data-a="left"><span class="kick">${esc(w('kIntro'))}</span><h2>${esc(w('introT'))}</h2><p>${esc(w('introP'))}</p><a class="btn" href="${url('/about')}" style="margin-top:14px">${esc(w('more'))}</a></div>
<div data-a="right"><ol class="steps" style="grid-template-columns:1fr">${ui.how.map(([h, p]) => `<li style="padding:22px 26px"><h3>${esc(t(h))}</h3><p style="margin:4px 0 0">${esc(t(p))}</p></li>`).join('')}</ol></div></div>
<div class="feat">${[['f1', 'boat', '#d8a640', 'felucca', '/destinations/aswan'], ['f2', 'guide', '#0f9b8e', 'karnak', '/services'], ['f3', 'wave', '#2d7fb8', 'redsea', '/destinations/redsea']].map(([k, ic, c, p, h], i) => `<a href="${url(h)}" style="--c:${c};--d:${i * 0.15}s" data-a="up">${img(photo(p, 700, 300), '')}<span class="i">${icon(ic, 46)}</span><span>${esc(w(k))}</span></a>`).join('')}</div></div></section>
<section style="padding-top:20px"><div class="wrap"><div class="head"><span class="kick" data-a="down">${esc(w('kTours'))}</span><h2 data-a="up">${esc(t(ui.pkT))}</h2><p data-a="up">${esc(t(ui.pkP))}</p></div><div class="cards">${pk.map(card).join('')}</div>
<div style="text-align:center;margin-top:46px" data-a="up"><a class="btn ghost" href="${url('/tours')}" style="color:var(--nile)">${esc(t(ui.allTours))} ${icon('arrow', 18)}</a></div></div></section>
<section class="sand dotbg"><div class="wrap"><div class="head c"><span class="kick" data-a="down">${esc(w('kBand'))}</span><h2 data-a="up">${esc(w('bandT'))}</h2><p data-a="up">${esc(w('bandP'))}</p></div><div style="display:flex;justify-content:center">${search(' data-a="zoom" style="margin-top:0;width:100%"')}</div></div></section>
<section><div class="wrap"><div class="head"><span class="kick" data-a="down">${esc(w('kDest'))}</span><h2 data-a="up">${esc(w('destT'))}</h2><p data-a="up">${esc(w('destP'))}</p></div><div class="dests">${destCards}</div></div></section>
<div class="band"><div class="bg" data-zoom style="background-image:url('${photo('aswan', 1800)}')"></div><div class="wrap split"><div data-a="left"><div class="slider photos" data-auto="3500">${arr}<div class="track">${['karnak', 'abusimbel', 'felucca', 'mosque', 'redsea'].map(k => `<div class="slide">${img(photo(k, 900, 700), '')}</div>`).join('')}</div><div class="dots"></div></div></div>
<div data-a="right"><span class="kick">${esc(w('kWhy'))}</span><h2>${esc(w('whyT'))}</h2><p>${esc(t(ui.ab)[1])}</p><ul class="checks">${W.why.map(x => `<li>${esc(t(x))}</li>`).join('')}</ul><a class="btn gold" href="${url('/request')}">${esc(w('plan'))}</a></div></div></div>
<section><div class="wrap"><div class="head c"><span class="kick" data-a="down">${esc(w('kSvc'))}</span><h2 data-a="up">${esc(w('svcT'))}</h2></div>
<div class="slider svc" data-per="3" data-t="2" data-m="1" data-auto="5000" style="--gap:26px" data-a="up"><div class="track">${ui.sv.map(([h, p], i) => `<div class="slide"><a class="svc-card" href="${url('/services/' + SV[i].slug)}"><span class="num">0${i + 1}</span>${img(photo(SV[i].photo, 200, 200), '')}<h3>${esc(t(h))}</h3><p>${esc(t(p))}</p><span class="go">${esc(w('readMore'))} ${icon('arrow', 16)}</span></a></div>`).join('')}</div><div class="dots"></div></div></div></section>
<section class="sand"><div class="wrap"><div class="head c"><span class="kick" data-a="down">${esc(w('kPrice'))}</span><h2 data-a="up">${esc(w('priceT'))}</h2><p data-a="up">${esc(w('priceP'))}</p></div><div class="tiers">${tiers}</div><p class="foot-note" data-a="up">${esc(w('priceFoot'))}</p></div></section>
<section style="overflow:hidden"><div class="wrap adv"><div data-a="left"><span class="kick">${esc(w('kAdv'))}</span><h2>${esc(w('advT'))}</h2><p>${esc(w('advP'))}</p>
<div class="choose"><a href="${url('/request')}?trip=group" style="--c:var(--gold)"><span class="ic">${icon('users', 24)}</span><span><b>${esc(w('group'))}</b><small>${esc(w('groupP'))}</small></span></a><a href="${url('/request')}?trip=private"><span class="ic">${icon('star', 24)}</span><span><b>${esc(w('priv'))}</b><small>${esc(w('privP'))}</small></span></a></div></div>
<div class="ph" data-a="right">${img(photo('camels2', 1200, 1000), '')}</div></div></section>
<section class="sand dotbg"><div class="wrap"><div class="head"><span class="kick" data-a="down">${esc(w('kDay'))}</span><h2 data-a="up">${esc(t(ui.dyT))}</h2></div><div class="cards">${dy.map(card).join('')}</div></div></section>` });
    },
    tours(kind) {
      const k = ui.kinds[kind] ? kind : '', L2 = tours.filter(x => !k || x.kind === k);
      return page({ path: '/tours', now: '/tours', title: t(ui.tours), desc: t(ui.pkP), body: `${phero(t(ui.tours), photo('pyramids3', 1800))}
<section><div class="wrap"><div class="toolbar" data-a="up"><div class="chips"><a href="${url('/tours')}"${k ? '' : ' aria-current="true"'}>${esc(t(ui.all))}</a>${Object.keys(ui.kinds).map(x => `<a href="${url('/tours')}?kind=${x}"${k === x ? ' aria-current="true"' : ''}>${esc(t(ui.kinds[x]))}</a>`).join('')}</div>
<div class="tb-r"><span class="count"><b id="cnt">${L2.length}</b> ${esc(w('results'))}</span><select id="dst" aria-label="${esc(w('destinations'))}"><option value="">${esc(w('allDest'))}</option>${Object.entries(dest).map(([d, v]) => `<option value="${d}">${esc(t(v))}</option>`).join('')}</select>
<select id="sort" aria-label="${esc(w('sortBy'))}"><option value="">${esc(w('sortRec'))}</option><option value="low">${esc(w('sortLow'))}</option><option value="high">${esc(w('sortHigh'))}</option></select>
<div class="view"><button type="button" data-v="grid" aria-pressed="true" aria-label="${esc(w('grid'))}">${icon('grid', 18)}</button><button type="button" data-v="list" aria-pressed="false" aria-label="${esc(w('list'))}">${icon('list', 18)}</button></div></div></div>
<div id="tours"><div class="cards">${L2.map(card).join('')}</div></div></div></section>` });
    },
    tour(id) {
      const x = tours.find(y => y.id === id);
      if (!x) return null;
      const many = x.kind === 'package', st = k => `<div class="s"><b>${esc(pl(k)[L])}</b> · ${esc(pl(k)[2 + L])}</div>`;
      const days = many ? x.plan : [x.plan[0]];
      const way = days.map((d, i) => `<details${i === 0 ? ' open' : ''}><summary><span><b>${esc(t(ui.day))} ${i + 1}</b> – ${esc(d.filter(k => pl(k)).slice(0, 2).map(k => pl(k)[L]).join(L ? '، ' : ', '))}</span></summary><div class="in">${d.map(st).join('')}</div></details>`).join('');
      const pics = [...new Set([scenePhoto(x.scene, 1200, 800), ...x.dests.flatMap(d => destPhotos(d).map(f => f(1200, 800)))])].slice(0, 6);
      const near = tours.filter(y => y.id !== id && y.kind === x.kind).sort((a, b) => stops(b).filter(s => stops(x).includes(s)).length - stops(a).filter(s => stops(x).includes(s)).length).slice(0, 3);
      const fact = (ic, k, v) => `<div class="fact"><span class="ic">${icon(ic)}</span><div><small>${esc(w(k))}</small><b>${v}</b></div></div>`;
      return page({ path: '/tours/' + id, now: '/tours', title: t(x.title), desc: stops(x).map(k => pl(k)[L]).join(', ').slice(0, 155),
        ld: { '@context': 'https://schema.org', '@type': 'TouristTrip', name: t(x.title), provider: { '@type': 'TravelAgency', name: 'Retage Travel' } },
        body: `<div style="height:82px"></div><div class="slider" data-per="3" data-t="2" data-m="1" data-auto="4000" style="border-radius:0">${arr}<div class="track">${pics.map(p => `<div class="slide" style="height:360px">${img(p, t(x.title), ' style="width:100%;height:100%;object-fit:cover"')}</div>`).join('')}</div></div>
<div class="tstrip"><div class="wrap"><div data-a="left"><h1 style="font-size:clamp(1.8rem,3.2vw,2.6rem)">${esc(t(x.title))}</h1><div class="pin" style="display:flex;gap:6px;align-items:center;margin-top:6px">${icon('pin', 16)}${x.dests.map(d => esc(t(dest[d]))).join(' · ')}</div></div>
<div class="facts" data-a="right">${fact('clock', 'duration', esc(len(x)))}${fact('star', 'type', esc(t(ui.kinds[x.kind])))}${fact('map', 'places', stops(x).length)}</div></div></div>
<section><div class="wrap tlay"><div><div class="blk" data-a="up"><h2>${esc(w('about'))}</h2><p>${stopLine(x, 12)}</p><p>${esc(t(ui.priceNote))}</p></div>
<div class="blk" data-a="up"><h2>${esc(w('incl'))}</h2><ul class="ie">${W.inc.map(v => `<li class="y">${esc(t(v))}</li>`).join('')}${W.exc.map(v => `<li class="n">${esc(t(v))}</li>`).join('')}</ul></div>
<div class="blk acc" data-a="up"><h2>${esc(t(ui.route))}</h2>${way}</div>
<div class="blk" data-a="up" style="border:0"><h2>${esc(w('gallery'))}</h2><div class="gal">${pics.map(p => `<button type="button" data-big="${p}" aria-label="${esc(w('gallery'))}">${img(p.replace('w=1200', 'w=500'), '')}</button>`).join('')}</div></div></div>
<aside class="book" data-a="up" data-tour="${x.id}" data-go="${url('/request')}"><div class="row" style="padding-top:0"><span>${esc(w('startFrom'))}</span><span class="big ltr">${money(x.price)}</span></div>
<div class="row"><label for="bd">${esc(w('date'))}</label><input id="bd" type="date"></div><div class="row"><span>${esc(w('adults'))}</span><div class="step" data-k="adults" data-min="1"><button type="button" data-d="-1" aria-label="−">−</button><output>2</output><button type="button" data-d="1" aria-label="+">+</button></div></div>
<div class="row"><span>${esc(w('kids'))}</span><div class="step" data-k="children" data-min="0"><button type="button" data-d="-1" aria-label="−">−</button><output>0</output><button type="button" data-d="1" aria-label="+">+</button></div></div>
<a class="btn" href="${url('/request')}?tour=${x.id}">${esc(w('requestThis'))}</a><p class="note">${esc(w('noPay'))}</p></aside></div></section>
<section class="sand dotbg"><div class="wrap"><div class="head"><span class="kick" data-a="down">${esc(w('kTours'))}</span><h2 data-a="up">${esc(t(ui.like))}</h2></div><div class="cards">${near.map(card).join('')}</div></div></section>
<div class="lb" role="dialog" aria-modal="true"><img alt=""><button type="button" aria-label="${esc(w('close'))}">×</button></div>` });
    },
    destinations() {
      return page({ path: '/destinations', now: '/destinations', title: w('destinations'), desc: w('destP'), body: `${phero(w('destinations'), photo('abusimbel', 1800))}<section><div class="wrap"><div class="head"><span class="kick" data-a="down">${esc(w('kDest'))}</span><h2 data-a="up">${esc(w('destT'))}</h2></div><div class="dests">${destCards}</div></div></section>` });
    },
    destination(k) {
      if (!dest[k]) return null;
      const L2 = tours.filter(x => x.dests.includes(k));
      return page({ path: '/destinations/' + k, now: '/destinations', title: t(dest[k]), desc: `${w('dTours')} ${t(dest[k])}`, body: `${phero(t(dest[k]), destPhotos(k)[0](1800), `<a href="${url('/destinations')}">${esc(w('destinations'))}</a> · ${esc(t(dest[k]))}`)}
<section><div class="wrap"><div class="head"><span class="kick" data-a="down">${esc(w('kTours'))}</span><h2 data-a="up">${esc(w('dTours'))} ${esc(t(dest[k]))}</h2></div>${L2.length ? `<div class="cards">${L2.map(card).join('')}</div>` : `<p>${esc(w('none'))}</p>`}
<div style="margin-top:40px" data-a="up"><a class="btn" href="${url('/request')}?to=${k}">${esc(w('plan'))}</a></div></div></section>` });
    },
    services() {
      return page({ path: '/services', now: '/services', title: t(ui.services), desc: t(ui.sv[0][1]), body: `${phero(t(ui.services), photo('felucca2', 1800))}
<section><div class="wrap"><div class="head"><span class="kick" data-a="down">${esc(w('kSvc'))}</span><h2 data-a="up">${esc(t(ui.svT))}</h2></div>${svcBoxes()}</div></section>
<section class="sand dotbg"><div class="wrap"><div class="head c"><span class="kick" data-a="down">${esc(w('kHow'))}</span><h2 data-a="up">${esc(t(ui.howT))}</h2></div>${howSteps}</div></section>` });
    },
    service(slug) {
      const n = SV.findIndex(s => s.slug === slug);
      if (n < 0) return null;
      const s = SV[n], [h, p] = ui.sv[n];
      return page({ path: '/services/' + slug, now: '/services', title: t(h), desc: t(p), body: `${phero(t(h), photo(s.photo, 1800), `<a href="${url('/services')}">${esc(t(ui.services))}</a> · ${esc(t(h))}`)}
<section class="dotbg"><div class="wrap svbox"><div data-a="left"><span class="kick">${esc(w('kSvc'))}</span><h2>${esc(t(h))}</h2><p class="lead" style="font-size:1.1rem">${esc(t(p))}</p><p>${esc(w('svcWho'))}</p>
<h3 style="margin-top:28px">${esc(w('svcGet'))}</h3><ul class="checks">${s.pts.map(x => `<li>${esc(t(x))}</li>`).join('')}</ul><a class="btn" href="${url('/request')}?svc=${s.slug}">${esc(w('svcAsk'))}</a></div>
<div class="ph" data-a="right">${img(photo(s.photo, 800, 1000), t(h))}</div></div></section>
<section class="sand"><div class="wrap"><div class="head c"><span class="kick" data-a="down">${esc(w('kHow'))}</span><h2 data-a="up">${esc(t(ui.howT))}</h2></div>${howSteps}</div></section>
<section><div class="wrap"><div class="head"><span class="kick" data-a="down">${esc(w('kSvc'))}</span><h2 data-a="up">${esc(w('svcMore'))}</h2></div>${svcBoxes(slug)}</div></section>` });
    },
    about() {
      const nums = [[contact.since, 'since'], [contact.licence, 'licence'], [tours.length, 'tours'], [Object.keys(dest).length, 'regions']];
      return page({ path: '/about', now: '/about', title: t(ui.about), desc: t(ui.ab)[0], body: `${phero(t(ui.about), photo('karnak2', 1800))}
<section class="dotbg"><div class="wrap split"><div data-a="left"><span class="kick">${esc(w('kIntro'))}</span><h2>${esc(t(ui.abT))}</h2>${t(ui.ab).map(p => `<p>${esc(p)}</p>`).join('')}<a class="btn" href="${url('/request')}" style="margin-top:14px">${esc(w('plan'))}</a></div>
<div class="arches" data-a="right" style="height:480px"><div class="arch a">${img(photo('mosque', 700, 1000), '')}</div><div class="arch b">${img(photo('felucca', 600, 800), '')}</div></div></div>
<div class="wrap stats">${nums.map(([n, k], i) => `<div data-a="up" style="--d:${i * 0.12}s"><b class="ltr">${esc(n)}</b><span>${esc(t(W.stats[['since', 'licence', 'tours', 'regions'].indexOf(k)]))}</span></div>`).join('')}</div></section>
<section class="sand dotbg"><div class="wrap"><div class="head c"><span class="kick" data-a="down">${esc(w('kHow'))}</span><h2 data-a="up">${esc(t(ui.howT))}</h2></div>${howSteps}</div></section>` });
    },
    contact() {
      return page({ path: '/contact', now: '/contact', title: w('contact'), desc: w('contactP'), body: `${phero(w('contact'), photo('alexandria2', 1800))}
<section><div class="wrap"><div class="head"><span class="kick" data-a="down">${esc(w('kContact'))}</span><h2 data-a="up">${esc(w('contactT'))}</h2><p data-a="up">${esc(w('contactP'))}</p></div>
<div class="boxes"><div class="box" data-a="up"><span class="ic">${icon('phone', 26)}</span><h3>${esc(w('call'))}</h3><a class="ltr" href="tel:${contact.phone.replace(/\s/g, '')}">${contact.phone}</a><br><a class="ltr" href="https://wa.me/${contact.phone.replace(/\D/g, '')}" rel="noopener">WhatsApp</a></div>
<div class="box" data-a="up" style="--d:.12s;--c:#d8a640"><span class="ic">${icon('mail', 26)}</span><h3>${esc(w('write'))}</h3><a class="ltr" href="mailto:${contact.email}">${contact.email}</a></div>
<div class="box" data-a="up" style="--d:.24s;--c:#2d7fb8"><span class="ic">${icon('chat', 26)}</span><h3>${esc(w('follow'))}</h3><a href="${contact.facebook}" rel="noopener">Facebook</a> · <a href="${contact.instagram}" rel="noopener">Instagram</a></div></div>
<div style="margin-top:50px" data-a="up"><a class="btn" href="${url('/request')}">${esc(w('formBtn'))}</a></div></div></section>` });
    },
    privacy() { return page({ path: '/privacy', title: t(ui.prT), desc: t(ui.pr)[0], body: `${phero(t(ui.prT), photo('alexandria', 1800))}<section><div class="wrap prose">${t(ui.pr).map(p => `<p data-a="up">${esc(p)}</p>`).join('')}<p><a class="ltr" href="mailto:${contact.email}">${contact.email}</a></p></div></section>` }); },
    request() {
      const f = ui.f, i = (k, a = '') => `<label>${esc(t(f[k]))}<input name="${k}" ${a}></label>`;
      const errs = Object.fromEntries(Object.entries(ui.err).map(([k, v]) => [k, t(v)])), names = Object.fromEntries(Object.entries(dest).map(([k, v]) => [k, t(v)]));
      const pre = { to: names, svc: Object.fromEntries(SV.map((s, n) => [s.slug, t(ui.sv[n][0])])), trip: { group: w('group'), private: w('priv') } };
      return page({ path: '/request', title: t(ui.rqT), desc: t(ui.rqP), body: `${phero(t(ui.rqT), photo('camels', 1800))}
<section><div class="wrap rqbox"><div><div class="head" style="margin-bottom:26px"><span class="kick" data-a="down">${esc(w('kBand'))}</span><h2 data-a="up">${esc(t(ui.rqT))}</h2><p data-a="up">${esc(t(ui.rqP))}</p></div>
<form class="rq" id="rq" novalidate data-a="up" data-err="${esc(JSON.stringify(errs))}" data-pre="${esc(JSON.stringify(pre))}" data-days="${esc(t(ui.days))}" data-sending="${esc(t(f.sending))}"><div class="two">${i('name', 'autocomplete="name" maxlength="100" required')}${i('email', 'type="email" autocomplete="email" maxlength="190" required')}${i('phone', 'type="tel" autocomplete="tel" maxlength="40"')}</div>
<div class="two">${i('country', 'autocomplete="country-name" maxlength="60"')}<label style="grid-column:span 2">${esc(t(f.tour))}<select name="tour"><option value="">${esc(t(f.none))}</option>${Object.entries(ui.kinds).map(([k, v]) => `<optgroup label="${esc(t(v))}">${tours.filter(x => x.kind === k).map(x => `<option value="${x.id}">${esc(t(x.title))}</option>`).join('')}</optgroup>`).join('')}</select></label></div>
<div class="two">${i('date', 'type="date"')}${i('adults', 'type="number" min="1" max="200" value="2"')}${i('children', 'type="number" min="0" max="100" value="0"')}</div><label>${esc(t(f.msg))}<textarea name="msg" rows="5" maxlength="3000" required></textarea></label>
<label class="ok"><input type="checkbox" name="ok"><span>${esc(t(f.ok))} <a href="${url('/privacy')}">${esc(t(ui.prT))}</a></span></label><div class="err" id="err" role="alert"></div><div><button class="btn">${esc(t(f.send))}</button></div></form>
<div class="done" id="done" tabindex="-1" hidden><h2>${esc(t(ui.done))}</h2><div>${esc(t(ui.doneP))} <b id="ref"></b></div><div>${esc(t(ui.doneQ))}</div></div></div>
<aside class="aside" data-a="right"><h3>${esc(t(ui.howT))}</h3>${ui.how.map(([h, p], n) => `<p><b style="color:var(--gold)">0${n + 1}</b> <b style="color:#fff">${esc(t(h))}</b><br>${esc(t(p))}</p>`).join('')}<h3 style="margin-top:24px">${esc(w('call'))}</h3><a class="ltr" href="tel:${contact.phone.replace(/\s/g, '')}">${contact.phone}</a><br><a class="ltr" href="mailto:${contact.email}">${contact.email}</a></aside></div></section><script>${FORM_JS}</script>` });
    },
    missing() { return page({ path: '/', status: 404, title: t(ui.nf), desc: '', body: `${phero(t(ui.nf), photo('camels', 1800))}<section><div class="wrap" style="text-align:center"><a class="btn" href="${url('/')}">${esc(t(ui.home))}</a></div></section>` }); }
  };
}

// Returns { status, html } for a public address, or null when the address is not the website's.
function route(path, query, origin, tours = BASE) {
  const ar = path === '/ar' || path.startsWith('/ar/'), p = (ar ? path.slice(3) : path) || '/', s = site(ar ? 'ar' : 'en', origin, tours);
  const fixed = { '/': s.home, '/services': s.services, '/about': s.about, '/privacy': s.privacy, '/request': s.request, '/contact': s.contact, '/destinations': s.destinations };
  if (Object.prototype.hasOwnProperty.call(fixed, p)) return { status: 200, html: fixed[p]() };
  if (p === '/tours') return { status: 200, html: s.tours(query.get('kind') || '') };
  const m = p.match(/^\/tours\/([a-z0-9-]{1,80})$/), html = m && s.tour(m[1]);
  if (html) return { status: 200, html };
  const d = p.match(/^\/destinations\/([a-z]{1,20})$/), dh = d && s.destination(d[1]);
  if (dh) return { status: 200, html: dh };
  const v = p.match(/^\/services\/([a-z-]{1,30})$/), vh = v && s.service(v[1]);
  if (vh) return { status: 200, html: vh };
  return { status: 404, html: s.missing() };
}
const sitemap = (origin, tours = BASE) => `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/', '/tours', '/destinations', '/services', '/about', '/contact', '/request', '/privacy', ...Object.keys(dest).map(k => '/destinations/' + k), ...SV.map(s => '/services/' + s.slug), ...tours.map(x => '/tours/' + x.id)].flatMap(p => [p, '/ar' + (p === '/' ? '' : p)]).map(p => `<url><loc>${origin}${p}</loc></url>`).join('')}</urlset>`;

module.exports = { route, sitemap };
