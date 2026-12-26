import { jwiSection } from './jwi.mjs'
import games from './guides.mjs'
import {writeFileSync as save} from 'node:fs'
const base="https://arabchatter.github.io/", brand="عرب تشاتر"
const icons=['⚄','♥','●','❽','♞','♠','♦','101','⌂','〽']
const tones=['#ffe1aa','#ffc7be','#bee7db','#b6ddec','#dfd5ff','#ffd3de','#ffd9b6','#bce7df','#c5d7ff','#f7db95']
const logo='<svg width="36" height="36" viewBox="0 0 40 40" aria-hidden="true"><path fill="#106353" d="M4 11Q4 3 12 3H28Q36 3 36 11V25Q36 33 28 33H16L7 39V31Q4 29 4 25Z"/><path d="M12 16v5m5-10v14m6-11v9m5-7v4" stroke="#fff4d8" stroke-width="3" stroke-linecap="round"/></svg>'
const dots=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="8" fill="#193e38"/>'
const art=`<svg class="art" viewBox="0 0 490 350" aria-hidden="true">
<defs><linearGradient id="ball" x2=".6" y2="1"><stop stop-color="#54706c"/><stop offset=".5" stop-color="#162e33"/><stop offset="1" stop-color="#08151e"/></linearGradient><linearGradient id="card" x2="1" y2="1"><stop stop-color="#fffef2"/><stop offset="1" stop-color="#ffe4bb"/></linearGradient><g id="star"><path d="M0 -18 Q2 -2 15 0 Q2 2 0 18 Q-2 2 -15 0 Q-2 -2 0 -18" fill="#ffcf73"/></g></defs>
<ellipse cx="241" cy="295" rx="179" ry="20" fill="#032c27" opacity=".5"/>
<g transform="rotate(-19 170 161)"><rect x="112" y="43" width="146" height="216" rx="16" fill="#ebb868"/><rect x="112" y="37" width="146" height="216" rx="16" fill="url(#card)"/><text x="123" y="77" font-size="33" font-weight="bold" fill="#143b36">A</text><text x="126" y="101" font-size="24" fill="#143b36">♠</text><text x="134" y="190" font-size="122" fill="#143b36">♠</text></g>
<g transform="rotate(14 277 148)"><rect x="209" y="49" width="146" height="216" rx="16" fill="#dfaa65"/><rect x="209" y="43" width="146" height="216" rx="16" fill="url(#card)"/><g fill="#e65142"><text x="220" y="82" font-size="33" font-weight="bold">A</text><text x="222" y="107" font-size="24">♥</text><text x="228" y="198" font-size="132">♥</text></g></g>
<g transform="rotate(-12 135 238)"><rect x="82" y="184" width="111" height="118" rx="20" fill="#c06b27"/><rect x="82" y="177" width="111" height="109" rx="20" fill="#ffbf51"/>${dots(108,202)+dots(166,202)+dots(137,231)+dots(108,260)+dots(166,260)}</g>
<circle cx="341" cy="237" r="73" fill="url(#ball)"/><ellipse cx="307" cy="191" rx="23" ry="8" transform="rotate(-33 307 191)" fill="#fff" opacity=".27"/><g transform="rotate(17 352 229)"><circle cx="352" cy="229" r="38" fill="#fff7df"/><text x="352" text-anchor="middle" y="251" font-family="Arial" font-size="61" font-weight="bold" fill="#142a32">8</text></g>
<use href="#star" x="57" y="114"/><use href="#star" x="418" y="88"/><use href="#star" x="233" y="296"/><path d="M44 196l-14 -4m20 -12l-12 -12m375 -23l20 -12m-14 28l17 -2" stroke="#8ad9bc" stroke-width="5" stroke-linecap="round"/></svg>`
const href=g=>g[0]+'.html'
const cards=arr=>arr.map(g=>{
const [id,n,t,count,d]=g,i=games.indexOf(g)
return `<a class="entry" href="${href(g)}" data-type="${t}" data-name="${n} ${id} ${id==='jakaro'?'جيكارو جاكارو':''}"><span class="tile" style="background:${tones[i]}">${icons[i]}</span><span class="meta">${t} · ${count==='صوت'?'محادثة':count==='٢'?'لاعبان':count+' لاعبين'}</span><h3>${n} <span>↖</span></h3><p>${d}</p></a>`}).join('')
const hero=`<section class="hero"><div><b class="eyebrow">موسوعة الألعاب والدردشة الصوتية</b><h1>وش نلعب <em>الليلة؟</em></h1><p>من أول رمية نرد إلى آخر أكلة بلوت، تعلّم قواعد ألعاب الغرف بمواقف من اللعب ونصائح لأول جولة.</p><a class="button" href="#games">تصفّح الألعاب ↓</a></div>${art}</section>`
const home=hero+`<section id="games"><div class="bar"><h2>أدلّة الألعاب</h2><label><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg><input type="search" placeholder="ابحث عن لعبة…" aria-label="ابحث عن لعبة"></label></div><div class="filters">${['الكل','لوحية','ورق','مهارة','أحجار','دليل الغرف'].map((t,i)=>`<button aria-pressed="${!i}">${t}</button>`).join('')}</div><div class="grid">${cards(games)}</div><p hidden role="status">لم نجد دليلًا مطابقًا. جرّب اسمًا آخر أو اختر «الكل».</p></section><script src="search.js" defer></script>`
function article(g){
const [id,n,t,count,d,start,play,end,example,tip]=g,voice=id==='voice'
return `<article><a class="back" href="index.html#games">→ كل الأدلة</a><header><b>${t} · ${voice?'صوت ومحادثة':count==='٢'?'لاعبان':count+' لاعبين'}</b><h1>${voice?'كيف تستخدم الدردشة الصوتية؟':'كيف تلعب '+n+'؟'}</h1><p>${d}</p></header>${[start,play,end].map((x,i)=>`<section><h2><span>${'١٢٣'[i]}</span> ${(voice?['اختيار غرفة','تشغيل المايك','اللعب مع الأصدقاء']:['البداية','طريقة اللعب','نهاية الدور والفوز'])[i]}</h2><p>${x}</p></section>`).join('')}<aside><h2>${voice?'حل مشكلات الصوت':'مثال من الطاولة'}</h2><p>${example}</p></aside><section><h2>${voice?'خصوصيتك في الغرفة':'نصيحة لأول جولة'}</h2><p>${tip}</p></section>${question(id)}${jwiSection(id)}<a class="button" href="${voice?'index.html#games':'voice.html'}">${voice?'اختر لعبة':'كيف أبدأ اللعب في غرفة صوتية؟'} ←</a></article><h2>اقرأ أيضًا</h2><div class="grid">${cards(games.filter(o=>o!==g).sort((a,b)=>Number(b[2]===t)-Number(a[2]===t)).slice(0,3))}</div>`
}
const urls=[]
for(const g of [null,...games]){
const url=base+(g?href(g):''), title=(g?(g[0]==='voice'?'دليل الدردشة الصوتية':'شرح '+g[1]+' وقواعد اللعب'):'موسوعة الألعاب والدردشة الصوتية')+' | '+brand
urls.push(url)
save(''+(g?href(g):'index.html'),`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title><meta name="description" content="${g?g[4]:'شرح تسع ألعاب جماعية ودليل الغرف الصوتية مع أمثلة عملية للودو والبلوت وجكارو والبلياردو والشطرنج وألعاب الورق.'}"><link rel="canonical" href="${url}"><meta name="theme-color" content="#104b43"><link rel="stylesheet" href="style.css"></head><body><nav><a class="brand" href="index.html">${logo} ${brand}</a><a href="index.html#games">الألعاب</a><a href="voice.html">الدردشة الصوتية</a></nav><main>${g?article(g):home+jwiSection('home')}</main><footer><b>عرب تشاتر</b><a href="index.html">الرئيسية</a><a href="#top">أعلى الصفحة ↑</a></footer></body></html>`)
}
const sitemap = '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(u=>'<url><loc>'+u+'</loc></url>').join('')+'</urlset>'
save('sitemap.xml', sitemap)
save('sitemap-pages.xml', '<?xml version="1.0" encoding="UTF-8"?>\n' + sitemap + '\n')
save('robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'sitemap.xml\n')
import quiz from './quiz.mjs'
function question(id){
 const [prompt,a,b,why]=quiz[id]
 const first=['ludo','jakaro','chess','hand','monopoly'].includes(id)
 return `<div class="quiz" data-explanation="${why}"><h2>اختبر نفسك</h2><p>${prompt}</p><button aria-pressed="false" data-correct="${first}">${a}</button><button aria-pressed="false" data-correct="${!first}">${b}</button><output aria-live="polite"></output></div><script src="quiz.js" defer></script>`
}
