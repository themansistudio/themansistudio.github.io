const $=s=>document.querySelector(s), D=$('dialog'), box=$('#inside'), email='mansishioharey20@gmail.com'
const data=`Dyuende|dyuende.com|A fashion storefront with an editorial approach to product discovery.
C-Koza|c-koza.shopdeck.com|An electronics storefront with bold product launches and high-contrast navigation.
Oviella|oviella.in|Beauty products and campaign-led shopping.
Forever Love 24|foreverlove24.in|A gifting storefront built around occasions.
Sakkath Bites|sakkath-bites.shopdeck.com|A food storefront pairing product imagery with ingredient storytelling.
Turtle Bliss|turtlebliss.com
India RedPower|india-redpower.shopdeck.com|Electronics and accessories.
Kyraa Herbal|kyraaherbal.store|Natural care and fragrance.
The Little Story|thelittlestory.in|Kids and lifestyle.
Knotique Threads|knotiquethreads.com|Fashion and textiles.
Go Nayls|go-nayls.shopdeck.com|Beauty and personal care.
Pijn|pijn.in|Fashion and lifestyle.
Bombay Textile Company|bombaytextilecompany.com|A full website build for a textile brand.
Reflect Trackers|reflecttrackers.com|Lifestyle and accessories.
Tissu|tissu.shopdeck.com|Fashion and apparel.
Swasti Fashion|swastifashion.in|Jewellery and accessories.
Cotton Treasure|cottontreasure.com
Farsan Gold|farsan-gold.shopdeck.com
Logofolio|www.figma.com/design/R1EIJAFjqNXNpvN26xeOkg/Logofolio--1?node-id=0-1&t=iXZhucGa8Jf2Tq5X-1|A collection of identity marks and lettering.|Logos
Catalogue Design|www.figma.com/design/VncBS4WStvoveqkBGOHCvp/CATALOGUE?node-id=0-1|Catalogue layouts and product presentation.|Print
Packaging Design|www.figma.com/design/C8phBW8giRmZ89jqoXzTEm/Packaging-Designs?node-id=0-1|Brand identity applied to packaging.|Packaging
A+ Content|www.figma.com/design/rb6CayWwF20IPZy0e1x3cL/A--Content?node-id=0-1|Product feature graphics for Amazon.|Digital
Newspaper Ad|www.figma.com/design/EazNbH8lNOV6kHnvtkzYJj/Newspaper-Ad?node-id=0-1|Advertising for the printed page.|Print
Social Media Posts|www.behance.net/mansishioharey20|Social campaigns and graphic design on Behance.|Digital`.split('\n').map(s=>s.split('|'))
function button(parent,label,fn){let b=document.createElement('button');b.textContent=label;b.onclick=fn;parent.append(b);return b}
function modal(title,html=''){box.innerHTML='<h3>'+title+'</h3>'+html;if(!D.open)D.showModal()}
$('#close').onclick=()=>D.close()
$('#toggle').onclick=()=>$('#menu').classList.toggle('open')
$('#menu').onclick=()=>$('#menu').classList.remove('open')
let live=true
const covers='shirt headphones spray-can flower-2 cookie turtle plug-zap leaf toy-brick spool hand handbag gallery-horizontal-end watch shirt gem spool candy shapes book-open package images newspaper message-circle-heart'.split(' ')
const fields='Fashion|Audio|Beauty|Gifting|Snacks|Lifestyle|Electronics|Personal care|Kids|Textiles|Beauty|Fashion|Textiles|Accessories|Apparel|Jewellery|Cotton|Snacks|Identity|Editorial|Packaging|Amazon|Advertising|Social media'.split('|')
function cover(host,i){
 const pic=document.createElement('div')
 pic.className='sample layout'+(i%3)
 pic.innerHTML='<div class="screen"><div class="topbar"><i></i><i></i><i></i></div><div class="mock"><div><b>'+data[i][0]+'</b><s></s><s></s><u></u></div><div class="product"><img src="icons/'+covers[i]+'.svg" alt=""></div></div><div class="mini"><i></i><i></i><i></i></div><img class="pointer" src="icons/mouse-pointer-2.svg" alt=""></div>'
 host.append(pic)
}
function embed(frameHost,i){
let f=document.createElement('iframe')
f.title=data[i][0]+' live preview';f.referrerPolicy='no-referrer'
f.setAttribute('sandbox','allow-scripts allow-same-origin')
f.src='https://'+data[i][1]+'/'
if(frameHost.classList.contains('thumb')){
 f.tabIndex=-1;f.setAttribute('aria-hidden','true')
 frameHost.style.setProperty('--scale',frameHost.clientWidth/1280)
}
frameHost.append(f)
}
const lazyFrames=new IntersectionObserver(entries=>entries.forEach(({target:t,isIntersecting:v})=>{
 if(!live||!v||!t.isConnected){t.querySelector('iframe')?.remove();return}
 if(!t.querySelector('iframe'))embed(t,+t.dataset.id)
}),{rootMargin:'120px'})
const resizeFrames=new ResizeObserver(entries=>entries.forEach(({target:t})=>t.style.setProperty('--scale',t.clientWidth/1280)))
function project(i){
let [name,url,desc,cat]=data[i]
D.classList.toggle('wide',live&&!cat)
modal(name,'<small>'+(cat||'E-commerce website')+'</small><p>'+(desc||'Responsive storefront design at ShopDeck.')+'</p><p><a class=line target=_blank rel=noopener href="https://'+url+'">Open '+(cat?'collection':'live website')+' ↗</a></p>')
if(!cat){
 let host=document.createElement('div');host.className='detail';box.append(host)
 function show(){D.classList.add('wide');host.innerHTML='<p>Some stores restrict embedding. Use the direct link above if the preview is blank.</p>';embed(host,i)}
 if(live)show();else button(host,'Preview this website',show)
}
button(box,'Next project →',()=>project((i+1)%24))
D.scrollTop=0
}
D.addEventListener('close',()=>{D.classList.remove('wide');box.querySelectorAll('iframe').forEach(f=>f.remove())})
const featured=[0,1,4,18]
featured.forEach((i,k)=>{let b=button($('#city'),'',()=>project(i));b.style.left=(1+25*k)+'%';b.textContent=data[i][0]})
let category='All',grid=true
function render(){
let city=!grid&&category==='All'
$('#city').hidden=!city;$('#more').hidden=!city;$('#view').textContent=city?'View grid ↗':'View city ↗'
lazyFrames.disconnect();resizeFrames.disconnect()
$('#projects').replaceChildren()
$('#projects').classList.toggle('live',!city)
$('#live').textContent='Live previews: '+(live?'ON':'OFF')
$('#live').setAttribute('aria-checked',String(live))
$('#previewHint').hidden=!live||city||!['Websites','All'].includes(category)
data.forEach(([name,,,cat],i)=>{if(city?!featured.includes(i):category!=='All'&&(cat||'Websites')!==category)return
let entry=document.createElement('article');entry.className='entry';$('#projects').append(entry)
if(!city){
 let host=document.createElement('div');host.className='thumb';host.dataset.id=i
 entry.style.setProperty('--tint',['#dce8fd','#e8defc','#ffe0e8','#d4ede4','#ffeac2','#e5e6f8'][i%6])
 cover(host,i)
 entry.append(host)
 if(live&&!cat){lazyFrames.observe(host);resizeFrames.observe(host)}
}
let link=document.createElement('a');link.href='https://'+data[i][1];link.target='_blank';link.rel='noopener';link.textContent='↗';link.setAttribute('aria-label','Open '+name+' directly');entry.append(link)
let b=button(entry,name,()=>project(i));b.insertAdjacentHTML('afterbegin','<small>'+String(i+1).padStart(2,'0')+' &nbsp; / &nbsp; '+fields[i]+'</small>');if(!city)b.insertAdjacentHTML('beforeend','<span class="kind">'+(cat?'View design':'Explore storefront')+' →</span>')})
for(let b of $('#filters').children)b.classList.toggle('active',b.textContent===category)}
for(let c of ['All','Websites','Logos','Packaging','Print','Digital'])button($('#filters'),c,()=>{category=c;grid=true;render()})
$('#live').onclick=()=>{live=!live;if(live){grid=true;if(!['All','Websites'].includes(category))category='All'}render()}
$('#more').onclick=$('#view').onclick=()=>{grid=!grid;category='All';render();$('#work').scrollIntoView()};render()
for(let [title,text] of [
['ShopDeck · 2026 — Present','Website Designer & client point of contact since January 2026. I lead seller conversations, launch storefronts and onboard teammates. Since July I’ve helped the team customise sections using HTML, CSS, JavaScript, Claude and ChatGPT.'],
['Arham Technologies · 2024 — 2025','I joined as a UX/UI intern in January 2024, then moved into a full-time role from April 2024 through December 2025 in Raipur. My work included digital products, banners, presentations, social campaigns and Amazon A+ content for Starshine electronics.'],
['Education & printmaking','M.Des in User Experience, Kalinga University, Raipur (2022–24). B.Des in Printmaking, Indira Kala Sangeet Vishwavidyalaya, Khairagarh (2018–22).'],
['How I build','I ask what the shopper needs, sketch a path to the product, prototype the key screens, then refine the layout on mobile and desktop before handoff.'],
['Design tools & code','Figma, Framer, Photoshop, Illustrator, Sketch, Procreate, Canva, Miro, Balsamiq, XMind and WordPress. I use research, wireframing, prototyping and usability testing alongside front-end basics.'],
['Courses & participation','Google UX Design on Coursera — Foundations of UX Design, Empathize, Define and Ideate, and Wireframes and Low-Fidelity Prototypes. Participant in the 48-hour Design-a-thon at ACIC–VGU, Jaipur, 2023.']
])$('#journey').insertAdjacentHTML('beforeend','<details><summary>'+title+'</summary><p>'+text+'</p></details>')
$('form').onsubmit=e=>{e.preventDefault();let [n,m,p]=e.target.elements;location.href='mailto:'+email+'?subject=Project%20enquiry&body='+encodeURIComponent(p.value+'\n\n'+n.value+'\n'+m.value)}
$('#copy').onclick=async e=>{try{await navigator.clipboard.writeText(email);e.target.textContent='Copied'}catch{prompt('Copy email',email)}}
let timer,score=new Set
function badges(){score.forEach(i=>$("#games").children[i].classList.add("done"));$('#badges').textContent=score.size+' / 7 studio stamps collected this visit'}
function win(){score.add(current);badges();clearInterval(timer);modal('A stamp for you!','<p>✽ '+names[current]+' · '+score.size+'/7</p>');button(box,'Play again',()=>game(current))}
const names=['Feed Mochi','Find Mochi','Claw machine','Catch the pixels','Colour match','Pixel sketch','Memory pairs','Mini Mansi','Leave a note']
let current
D.onclose=()=>clearInterval(timer)
names.forEach((n,i)=>button($('#games'),n,()=>game(i)));badges()
function game(i){
current=i;clearInterval(timer);modal(names[i],'<p id=hint></p><div id=board></div>')
let h=$('#hint'),a=$('#board'),k=0
const say=t=>h.textContent=t
if(i===0){say('🐼 Choose three bamboo snacks.');for(let f of ['🍫','🎋','☕'])button(a,f,()=>{if(f==='🎋'){if(++k===3)return win();say('🐼 Yum! '+k+'/3')}else say('Mochi prefers bamboo.')})}
if(i===1){say('Peek behind the leaves.');let j=Math.floor(Math.random()*12);for(let t=0;t<12;t++){let b=button(a,'🌿',()=>{if(t===j){b.textContent='🐼';timer=setTimeout(win,550)}else b.disabled=true});b.style.width='22%';b.style.padding='16px 0'}}
if(i===2){say('Drop the claw when it reaches the panda.');a.innerHTML='<div style="font:24px monospace;white-space:pre"></div><div style="text-align:center">🐼</div>';let draw=()=>{a.firstChild.style.textAlign='center';a.firstChild.style.transform='translateX('+((k-4)*10)+'%)';a.firstChild.textContent='↓'};draw();timer=setInterval(()=>{k=(k+1)%9;draw()},320);button(box,'Drop claw',()=>k===4?win():say('Try again when the arrow is centred.'))}
if(i===3){say('Tap five pixels before they move.');a.style.cssText='height:220px;position:relative';let b=button(a,'✦',()=>{if(++k===5)return win();say(k+' / 5');move()});b.className='ink';b.style.position='absolute';function move(){b.style.left=Math.random()*70+'%';b.style.top=Math.random()*70+'%'}timer=setInterval(move,1100)}
if(i===4){say('Match the swatch.');let colors=['#c4786d','#b25c55','#d88a75','#b96371'],j=Math.floor(Math.random()*4);a.innerHTML='<div style="height:72px;background:'+colors[j]+'"></div>';colors.forEach((c,t)=>{let b=button(a,String(t+1),()=>t===j?win():say('Try another shade.'));b.style.background=c;b.style.color='white'})}
if(i===5){say('Draw a tiny print.');a.innerHTML='<canvas width=320 height=240></canvas>';let c=$('#board canvas'),ctx=c.getContext('2d');for(let col of ['#322425','#ca643d','#889779','#9872a4','#ffffff'])button(a,' ',()=>ctx.fillStyle=col).style.background=col;c.onpointerdown=c.onpointermove=e=>{if(!e.buttons&&e.type!=='pointerdown')return;let r=c.getBoundingClientRect();ctx.fillRect(Math.floor((e.clientX-r.left)*32/r.width)*10,Math.floor((e.clientY-r.top)*24/r.height)*10,10,10)};let save=document.createElement('a');save.textContent='Save PNG ↓';save.download='print.png';save.onclick=()=>{save.href=c.toDataURL();score.add(5);badges()};a.append(save)}
if(i===6){say('Find four matching pairs.');let first,lock=false;for(let x of Array.from('✿✿★★♥♥◆◆').sort(()=>Math.random()-.5)){let b=button(a,'?',()=>{if(lock||first===b)return;b.textContent=x;if(!first){first=b;return}if(first.textContent===x){first.disabled=b.disabled=true;first=null;if(++k===4)win()}else{lock=true;timer=setTimeout(()=>{first.textContent=b.textContent='?';first=null;lock=false},650)}});b.style.width='21%'}}
if(i===7){say('Choose a question for a prepared answer.');for(let [q,r] of [['What do you design?','Online stores, digital products, identities, packaging and print.'],['Experience?','Three years in design, including 100+ storefronts. I’m currently at ShopDeck.'],['Available?','Selectively open to full-time, freelance, remote and collaborative work.'],['Contact? ',email+' · +91 6264266226']])button(a,q,()=>say(r))}
if(i===8){say('Private sticky notes on this device only.');a.innerHTML='<textarea maxlength=180 aria-label="Note"></textarea>';try{let notes=JSON.parse(localStorage.mansiNotes||'[]');function show(){for(let n of notes){let p=document.createElement('p');p.style.cssText='padding:14px;background:#ffecb6;overflow-wrap:anywhere';p.textContent=n;a.append(p)}}button(a,'Stick note',()=>{let v=$('dialog textarea').value.trim();if(v){localStorage.mansiNotes=JSON.stringify([v,...notes].slice(0,12));game(i)}});button(a,'Clear notes',()=>{localStorage.removeItem('mansiNotes');game(i)});show()}catch{say('Enable browser storage to save notes.')}}}
let audio,beat
$('#sound').onclick=async e=>{let b=e.currentTarget;if(audio){clearInterval(beat);audio.close();audio=null;b.textContent='♪ ×';return}audio=new AudioContext();b.textContent='♪ On';let i=0;function chime(){let o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;o.frequency.value=[261.63,329.63,392,493.88,440,392,329.63,293.66][i++%8];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.039,t+.08);g.gain.exponentialRampToValueAtTime(.0001,t+2);o.connect(g).connect(audio.destination);o.start();o.stop(t+2)}chime();beat=setInterval(chime,850)}
for(let mode of ['Clear','Rain','Snow','Day / night'])button($('#weather'),mode,()=>{if(mode==='Day / night'){document.body.classList.toggle('night');return}$('#sky').replaceChildren();if(mode!=='Clear')for(let i=0;i<46;i++){let p=document.createElement('i');p.textContent=mode==='Rain'?'╱':'✳';p.style.cssText='left:'+Math.random()*100+'%;animation-duration:'+(mode==='Rain'?1:6)+'s;animation-delay:-'+Math.random()*6+'s';$('#sky').append(p)}})
