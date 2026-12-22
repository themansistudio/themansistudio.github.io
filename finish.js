const theme=$('#theme')
theme.onclick=()=>document.body.classList.toggle('night')
new MutationObserver(()=>{theme.firstChild.src='icons/'+(document.body.classList.contains('night')?'moon':'sun')+'.svg'}).observe(document.body,{attributes:true,attributeFilter:['class']})
const hero=$('.hero')
if(!low.matches){
 hero.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse')return
 hero.style.setProperty('--dx',((e.clientX/innerWidth-.5)*14)+'px')
 hero.style.setProperty('--dy',((e.clientY/innerHeight-.5)*9)+'px')
 })
 hero.onpointerleave=()=>{hero.style.setProperty('--dx','0px');hero.style.setProperty('--dy','0px')}
 const reveal=new IntersectionObserver(entries=>{for(let e of entries)if(e.isIntersecting){e.target.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0)'}],{duration:480,easing:'ease-out'});reveal.unobserve(e.target)}})
 document.querySelectorAll('section h2, .cols, #ticket, #output').forEach(el=>reveal.observe(el))
}
const winds=document.createElement('div')
winds.className='winds'
winds.setAttribute('aria-hidden','true')
winds.innerHTML='<i></i><i></i><i></i>'
for(let s of ['#about','#rail','#contact'])$(s).prepend(winds.cloneNode(true))
function updateLine(){let p=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight);$('#progressBar').style.transform='scaleX('+p+')'}
addEventListener('scroll',updateLine,{passive:true});updateLine()
steps.forEach((b,i)=>{
 let icon=['messages-square','pencil-ruler','palette','code-xml','badge-check'][i]
 b.innerHTML='<img width=26 height=26 src="icons/'+icon+'.svg" alt="">'+b.textContent
})
