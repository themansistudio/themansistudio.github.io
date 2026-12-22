const lands=['Studio','Market street','Garden path','Career express','Print room','Workshop','Skills & tools','Arcade','Sunset pier']
const scenes=[...document.querySelectorAll('.scene')],sections=[...document.querySelectorAll('main section')]
const low=matchMedia('(prefers-reduced-motion: reduce)')
let visited=new Set,active=0
$('#map').onclick=()=>{modal('World map','<p>'+visited.size+' / 9 stops visited. '+gems.size+' / 9 stars found. Tap a star in each scene to unlock golden Mochi.</p>');sections.forEach((s,i)=>button(box,(visited.has(i)?'✦ ':'◇ ')+lands[i],()=>{D.close();s.scrollIntoView()}));let b=document.createElement('a');b.href='Mansi-Shioharey.pdf';b.className='ink';b.textContent='Résumé ↗';b.target='_blank';box.append(b)}
function spot(i,x,y,label,action){let b=button(scenes[i],label,action);b.style.left=x+'%';b.style.top=y+'%'}
function browse(id,out,items,act){let buttons=items.map(([n,title,copy],j)=>button($(id),n,()=>{buttons.forEach((b,k)=>b.classList.toggle('active',k===j));$(out).innerHTML='<strong>'+title+'</strong><p>'+copy+'</p>';act(j)}));buttons[0].click();return buttons}
let trainStart=-8000,step=0
const rail=browse('#stations','#ticket',[
['2018','Khairagarh · B.Des in Printmaking','Indira Kala Sangeet Vishwavidyalaya, 2018–2022. My starting point was ink, paper and composition.'],
['2022','Raipur · M.Des in User Experience','Kalinga University, 2022–2024. I moved from printed surfaces to digital journeys and took part in a 48-hour Design-a-thon in Jaipur.'],
['2024','Arham Technologies · UX/UI','I joined as an intern in January and became a full-time designer in April. Through December 2025 I worked on digital products and Starshine electronics campaigns.'],
['2026','ShopDeck · Website Designer & POC','Since January 2026 I’ve worked with sellers on 100+ storefronts. I train new teammates and help build custom sections with HTML, CSS and JavaScript.']
],()=>trainStart=performance.now())
const steps=browse('#steps','#output',[
['01 Listen','Start with the seller','What does a shopper need to understand before choosing a product? I collect the brief, audience and brand guidelines.'],
['02 Sketch','Map the path to checkout','I sketch navigation, product discovery and purchase flows before adding colour.'],
['03 Design','Give the brand a visual voice','I build a responsive prototype in Figma, checking type, imagery and interactions.'],
['04 Build','Turn the layout into a store','I adapt the storefront and customise sections with HTML, CSS and JavaScript, using Claude and ChatGPT to assist.'],
['05 Test','Try it like a shopper','I check navigation, labels, touch targets and layouts across screen sizes and refine the experience.']
],j=>step=j)
scenes[4].id='galleryWall'
;[19,20,21,22,23,18].forEach((n,i)=>{button($('#art'),data[n][0],()=>project(n));if(i<4)spot(4,37+16*i,48,'0'+(i+1),()=>project(n))})
spot(3,68,31,'Next stop →',()=>rail[(rail.findIndex(b=>b.classList.contains('active'))+1)%4].click())
spot(5,51,26,'Next stage →',()=>steps[(step+1)%5].click())
;['Design','Code','Research','People'].forEach((name,j)=>spot(6,14+j*24,38,name,()=>modal(name,['Figma · Framer · Illustrator · Photoshop · Procreate · Canva · Sketch','HTML · CSS · JavaScript basics · WordPress · Claude · ChatGPT','Usability studies · User interviews · Wireframes · Miro · Balsamiq · XMind','Seller workshops · Design handoff · Presentations · Training and onboarding'][j])))
spot(7,32,30,'Play',()=>game(2));spot(7,74,42,'Draw',()=>game(5));spot(8,48,36,'Write to me',()=>{$('#contact details').open=true;$('form input').focus()})
const girl=[
'.....kkkkk.......',
'....khhhhkk......',
'....kbhbhhk......',
'.....khhhkkkk....',
'...kkkkkhhhhkk...',
'..khhhbhhbhhhk...',
'.khhbhhhhhhhbhk..',
'.khhhhhhkshhhhk..',
'.khhhhkssssshhk..',
'.khhhkssssssssk..',
'.khhkskkssskksk..',
'.khhssekssseksk..',
'.khhgsrrssssrrk..',
'.khhhksstttssk...',
'..khhhksssssk....',
'..khkccwwwwckk...',
'..kkclccwwcclck..',
'..kcllccccccllk..',
'..kcllccccccllk..',
'..kcckcccccskck..',
'..ksskdddddkssk..',
'...kkdpdpdpdkk...',
'....kpppkpppk....',
'....kpppkpppk....',
'....kpppkpppk....',
'....kdddkdddk....',
'...kwwwk.kwwwk...',
'...kkkkk.kkkkk...']
const panda=['.kkk.....kkk.','kkkkkkkkkkkkk','kkwwwwwwwwwkk','.kwwwwwwwwwk.','kwwkkwwwkkwwk','kwkkewwwekkwk','kwwkkwkwkkwwk','.kwrwwwwwrwk.','..kyyyyyyyk..','.kkkwwwwwkkk.','.kkwwwwwwwkk.','..kkwwwwwkk..','..kkk...kkk..']
let colors={k:'#281e31',h:'#442834',b:'#834941',s:'#f6b279',r:'#ed7867',e:'white',t:'#a84542',g:'#ffcf59',w:'#fff8e7',p:'#495181',d:'#303050',y:'#ffbd35'}
const shirts=['#9563ef','#f97452','#4c9a64','#7f73e8','#dd5875','#3a97ac','#b46a37','#e24882','#f5af39']
let worlds=scenes.map((scene,i)=>{
const cv=scene.querySelector('canvas'),ctx=cv.getContext('2d')
let state={x:i===0?.45:.23,target:i===0?.45:.23,face:1,jump:-500,px:.64,draw}
function resize(){if(!cv.clientWidth)return;cv.height=i?104:143;cv.width=Math.round(cv.height*cv.clientWidth/cv.clientHeight)}
new ResizeObserver(resize).observe(scene);resize()
cv.onpointerdown=e=>{let r=cv.getBoundingClientRect();state.target=Math.max(.08,Math.min(.92,(e.clientX-r.left)/r.width));state.jump=performance.now()}
function draw(now,dt){
let W=cv.width,H=cv.height,base=H-(i===0?11:i===3?20:5),time=low.matches?0:now/1000
ctx.clearRect(0,0,W,H)
function rect(x,y,w,h,col){ctx.fillStyle=col;ctx.fillRect(Math.round(x),Math.round(y),w,h)}
if(!low.matches){
for(let n=0;n<18;n++){let x=(n*67+time*(n%5+2))%W,y=(n*53+12*Math.sin(time+n)+H)%H
rect(x,y,1,1,'#ffffcf');if(Math.sin(time*3+n)>.87){rect(x-1,y,3,1,'#fffeda');rect(x,y-1,1,3,'#fffeda')}}
if([2,3,8].includes(i))for(let n=0;n<4;n++){let x=(n*31+time*12)%W,y=16+4*Math.sin(n+time);rect(x,y,2,1,'#382443');rect(x-2,y+Math.round(Math.sin(time*6)),2,1,'#382443');rect(x+2,y+Math.round(Math.sin(time*6)),2,1,'#382443')}
if(!i){for(let n=0;n<7;n++)rect(W*.58+Math.sin(time*3+n)*1.5,78-((n*2+time*5)%14),2,2,'#ffffff92');rect(W*.645,61,23,1,'#a1ffdf55')}
if(i===8)for(let n=0;n<15;n++)rect(W*.35+Math.sin(n*4+time)*28,66+n*2,10,1,'#fffac7b0')
}
if(i===3){let k=low.matches?0:Math.min(1,(now-trainStart)/4000),x=k===1?(time*41)%(W+340)-310:k*(W+310)-310
for(let a=0;a<5;a++){let u=x+a*61;rect(u,57,60,26,'#2b214e');rect(u+1,58,58,21,'#c9677a');rect(u+1,71,58,4,'#ffc772');rect(u+3,55,54,3,'#483a70');for(let m=0;m<5;m++){rect(u+3+m*11,60,9,10,'#433259');rect(u+4+m*11,61,7,7,'#fff0b4')}rect(u+5,82,9,3,'#191b38');rect(u+44,82,9,3,'#191b38')}}
if(i===5){let x=W*(.18+.15*step);rect(x-8,52,16,14,'#322a50');rect(x-7,53,14,12,shirts[step]);rect(x-4,57,8,2,'white');for(let n=0;n<10;n++)rect(W*.23+((n*W*.05+time*16)%(W*.5)),69,4,2,'#ffd45c')}
let diff=state.target-state.x,moving=Math.abs(diff)>.004
if(moving)state.face=Math.sign(diff)
state.x+=Math.sign(diff)*Math.min(Math.abs(diff),dt*65/W)
let aim=state.x+(state.x>.7?-.16:.16)
state.px+=Math.sign(aim-state.px)*Math.min(Math.abs(aim-state.px),dt*53/W)
colors.c=shirts[i];colors.l=['#c8a2fc','#ffc098','#99d396','#b3afff','#ffabb9','#75cfd9','#f4ad6c','#ffa1ce','#ffde8f'][i]
function sprite(rows,x,y,scale,dir,walk){
let X=Math.round(x*W),Y=base
rect(X-8*scale,Y-2,16*scale,3,'#39243c65')
let phase=Math.round(Math.sin(time*14)*2)
rows.forEach((row,j)=>{for(let m=0;m<row.length;m++){let key=row[m];if(key==='.')continue
let leg=walk&&j>=rows.length-4?(m<row.length/2?phase:-phase):0
let blink=time%4<.15&&key==='e'
rect(X+((m-Math.floor(row.length/2))*dir+leg)*scale,Y+(j-rows.length)*scale-y,scale,scale,blink?colors.k:colors[key])}})
}
let bounce=!low.matches&&now-state.jump<500?Math.sin((now-state.jump)*Math.PI/500)*12:0
sprite(girl,state.x,bounce+(moving?Math.abs(Math.sin(time*14))*2:Math.sin(time*3)*.55),i?1:2,state.face,moving)
sprite(panda,state.px,Math.sin(time*5)*1+(moving?3:0),i?1:2,1,moving)
}
return state})
let last=0
function frame(now){requestAnimationFrame(frame);if(now-last<40)return;let dt=Math.min(.07,(now-last)/1000);last=now
sections.forEach((s,i)=>{let r=s.getBoundingClientRect();if(r.top<=innerHeight*.45&&r.bottom>innerHeight*.45){if(active!==i){active=i;document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+s.id))}visited.add(i)}
let q=scenes[i].getBoundingClientRect();if(q.height&&q.top<innerHeight&&q.bottom>0)worlds[i].draw(now,dt)})}
requestAnimationFrame(frame)
addEventListener('keydown',e=>{if(D.open||e.target.matches('input,textarea,button,select')||!['ArrowLeft','ArrowRight','ArrowUp'].includes(e.key))return
e.preventDefault();let s=worlds[active];if(e.key==='ArrowUp')s.jump=performance.now();else s.target=Math.max(.08,Math.min(.92,s.target+(e.key==='ArrowLeft'?-.09:.09)))})
;[...$('#games').children].forEach((b,i)=>b.dataset.icon=['♥','?','↓','✦','◉','✎','◆','✧','✉'][i])
document.addEventListener('click',e=>{if(!audio||!e.target.closest('button,a'))return;const t=audio.currentTime,o=audio.createOscillator(),g=audio.createGain();o.type='triangle';o.frequency.value=523+active*49;g.gain.value=.035;g.gain.exponentialRampToValueAtTime(.001,t+.12);o.connect(g).connect(audio.destination);o.start();o.stop(t+.13)})
const gems=new Set,toast=document.createElement('div')
toast.id='reward';toast.hidden=true;toast.role='status';document.body.append(toast)
let hideToast
;[[51,17],[95,61],[41,55],[8,16],[12,26],[78,42],[91,76],[52,60],[86,17]].forEach(([x,y],i)=>{
let coin=button(scenes[i],'★',()=>{coin.hidden=true;gems.add(i);toast.hidden=false;toast.textContent=gems.size===9?'★ All nine stars! Golden Mochi unlocked.':'★ Star collected · '+gems.size+' / 9';clearTimeout(hideToast);hideToast=setTimeout(()=>toast.hidden=true,2500)
if(gems.size===9)colors.w='#ffdc70'
})
coin.className='coin';coin.style.left=x+'%';coin.style.top=y+'%';coin.setAttribute('aria-label','Collect '+lands[i]+' star')
})
const appear=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('arrive');appear.unobserve(e.target)}}))
scenes.slice(1).forEach(s=>appear.observe(s))
