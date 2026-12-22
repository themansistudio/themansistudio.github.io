const hands=[
['Skills',[
['UX research','Discovery','Study shoppers’ needs and test whether they can complete key tasks.','◎'],
['UI design','Interface','Turn wireframes into consistent screens with clear visual hierarchy.','▤'],
['Web design','E-commerce','Plan responsive stores from the first product discovery to checkout.','▦'],
['Prototyping','Interaction','Connect wireframes and test paths through a product before handoff.','↗'],
['Branding','Identity','Develop visual identities, marks and reusable brand elements.','✿'],
['Packaging','Graphic design','Apply layout, hierarchy and brand identity to packaging.','◇'],
['Print design','Editorial','Design catalogue spreads, newspaper ads and print compositions.','▥'],
['A+ content','Commerce','Explain product features through images and short copy.','✧'],
['Social media','Campaigns','Adapt a brand’s visual language across posts and banners.','✳'],
['Service design','Experience','Map touchpoints across a customer journey.','⌘'],
['Client work','Communication','Run briefings, manage expectations and present ideas directly to sellers.','☏'],
['Team training','Leadership','Onboard new points of contact and help teammates with custom storefront sections.','✦']]],
['Tools',[
['Figma','UI & UX','Wireframes, prototypes, brand layouts and developer handoff.','figma'],
['Photoshop','Adobe','Product imagery, photo editing and campaign compositions.','Ps'],
['Illustrator','Adobe','Vector logos, print graphics and packaging artwork.','Ai'],
['Framer','Web design','Responsive pages and interactive prototypes.','framer'],
['Claude','AI assistant','Generate, review and adapt front-end ideas and code.','claude'],
['ChatGPT','AI assistant','Explore creative directions and prototype storefront interactions.','GPT'],
['Sketch','Interface','Interface layouts and reusable components.','sketch'],
['Canva','Graphic design','Social media layouts, collateral and presentations.','Ca'],
['Procreate','Illustration','Drawing, sketching and exploring visual ideas.','Pr'],
['WordPress','Web','Create and organise website content.','wordpress'],
['Miro','Research','Map ideas and plan user journeys.','miro'],
['XMind','Planning','Organise requirements into mind maps.','Xm'],
['Balsamiq','Prototype','Sketch low-fidelity wireframes.','Ba']]],
['Front-end',[
['HTML','Structure','Structure custom sections for e-commerce stores.','html5'],
['CSS','Styling','Adapt grids, typography, colours and interactions to a range of screen sizes.','css'],
['JavaScript','Basics','Add lightweight interactions with AI-assisted coding.','javascript']]]
]
const artwork='scan-search panels-top-left monitor-smartphone mouse-pointer-click palette package-open newspaper shopping-bag message-circle-heart network messages-square presentation figma adobe-photoshop adobe-illustrator framer claude-icon chatgpt.png sketch canva.png procreate.png wordpress.png miro-icon xmind.com.ico balsamiq.com.ico html-5.png css3.png javascript.png'.split(' ')
let offset=0
for(const [title,items] of hands){
const panel=document.createElement('div');panel.className='hand'
panel.innerHTML='<div class="row"><h3>'+title+'</h3><span>'+items.length+' cards</span></div><div class="track"></div>'
$('#deck').append(panel)
const track=panel.lastChild
for(const dir of [-1,1]){
let move=button(panel.firstChild,dir<0?'←':'→',()=>{const max=track.scrollWidth-track.clientWidth;let left=track.scrollLeft+dir*track.clientWidth*.78;if(dir===1&&track.scrollLeft>=max-3)left=0;if(dir===-1&&track.scrollLeft<=3)left=max;track.scrollTo({left,behavior:low.matches?'instant':'smooth'})})
move.setAttribute('aria-label','Scroll '+title+' '+(dir<0?'left':'right'));if(items.length<4)move.className='short'
}
items.forEach(([name,type,description,icon],j)=>{
const file=artwork[offset++]
let art='<img src="icons/'+file+(file.includes('.')?'':'.svg')+'" width=44 height=44 alt="">'

let card=button(track,'',()=>modal(name,'<div class="art">'+art+'</div><small>'+type+'</small><p>'+description+'</p>'))
card.className='collect';card.style.setProperty('--j',j)
card.style.setProperty('--tone',['#dcd6ff','#ccebe7','#ffe0aa','#ffd6e6'][Math.floor((offset-1)/3)%4])
card.innerHTML='<b>'+name+'</b><span class="art">'+art+'</span><span class="rank">'+type+'<span>'+String(j+1).padStart(2,'0')+'</span></span><span>'+description+'</span>'
})
}
const deal=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('dealt');deal.unobserve(e.target)}})
document.querySelectorAll('.hand').forEach(h=>deal.observe(h))
