const loader=document.getElementById('loader')
window.addEventListener('load',()=>setTimeout(()=>loader?.classList.add('hide'),700))

const nav=document.getElementById('nav')
document.getElementById('menuBtn')?.addEventListener('click',()=>nav?.classList.toggle('open'))
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>nav?.classList.remove('open')))

const topbar=document.getElementById('topbar')
let lastY=0
window.addEventListener('scroll',()=>{const y=scrollY;topbar?.classList.toggle('hide',y>lastY&&y>180);lastY=y},{passive:true})

const cursor=document.getElementById('cursorLight')
window.addEventListener('mousemove',e=>{if(cursor){cursor.style.left=e.clientX+'px';cursor.style.top=e.clientY+'px'}},{passive:true})

const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')})},{threshold:.14})
document.querySelectorAll('.reveal').forEach(el=>io.observe(el))

document.querySelectorAll('.service-card').forEach(card=>{
  card.addEventListener('mousemove',e=>{
    const r=card.getBoundingClientRect()
    card.style.setProperty('--mx',((e.clientX-r.left)/r.width)*100+'%')
    card.style.setProperty('--my',((e.clientY-r.top)/r.height)*100+'%')
  })
})

const snowLayer=document.getElementById('snowLayer')
function makeSnow(){
  if(!snowLayer) return
  const count=window.innerWidth<700?45:90
  snowLayer.innerHTML=''
  for(let i=0;i<count;i++){
    const s=document.createElement('span')
    s.className='snow'
    const size=Math.random()*4+2
    s.style.width=size+'px'
    s.style.height=size+'px'
    s.style.left=Math.random()*100+'vw'
    s.style.opacity=Math.random()*.75+.18
    s.style.setProperty('--drift',(Math.random()*140-70)+'px')
    s.style.animationDuration=(Math.random()*8+7)+'s'
    s.style.animationDelay=(-Math.random()*12)+'s'
    snowLayer.appendChild(s)
  }
}
makeSnow()
window.addEventListener('resize',makeSnow)
