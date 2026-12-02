(function(){
  var sc=document.getElementById('scene'),rm=matchMedia('(prefers-reduced-motion: reduce)').matches,ns='http://www.w3.org/2000/svg',g=document.getElementById('snow');
  for(var i=0;i<40;i++){var c=document.createElementNS(ns,'circle');c.setAttribute('cx',(Math.random()*640).toFixed(0));c.setAttribute('cy',(Math.random()*250-250).toFixed(0));c.setAttribute('r',(1+Math.random()*1.8).toFixed(1));c.setAttribute('class','flake');c.style.animationDuration=(6+Math.random()*6).toFixed(1)+'s';c.style.animationDelay='-'+(Math.random()*12).toFixed(1)+'s';g.appendChild(c);}
  var calls=[].slice.call(document.querySelectorAll('.call')),steps=[].slice.call(document.querySelectorAll('.hs-step')),rail=document.querySelector('.hs-rail i');
  function set(s){
    sc.setAttribute('data-s',s);
    calls.forEach(function(c){c.classList.toggle('show',s>=+c.dataset.from);c.classList.toggle('hot',c.dataset.hot.split(',').indexOf(String(s))>-1)});
    document.getElementById('tOut').textContent=s==6?'91°F':'−8°F';
    document.getElementById('tIn').textContent=s==6?'72°F':'70°F';
    steps.forEach(function(x){x.classList.toggle('on',+x.dataset.step===s)});
    rail.style.setProperty('--p',(s/6*100)+'%');
  }
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)set(+e.target.dataset.step)})},{rootMargin:'-45% 0px -45% 0px'});
  steps.forEach(function(s){io.observe(s)});set(0);
  var done=false,so=new IntersectionObserver(function(e){if(!e[0].isIntersecting||done)return;done=true;document.querySelectorAll('[data-to]').forEach(function(el){var to=+el.dataset.to,t0;function st(t){t0=t0||t;var k=Math.min((t-t0)/1200,1);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(st)}rm?el.textContent=to:requestAnimationFrame(st)})},{threshold:.4});
  so.observe(document.querySelector('.hs-spec'));
  var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}})},{threshold:.2});
  ['.hs-spec','.hs-more'].forEach(function(q){var el=document.querySelector(q);if(el)ro.observe(el)});
})();
/* Hero house flies into the drawing as you scroll (desktop) */
(function(){
  var hero=document.querySelector('.nh-house'),sc=document.getElementById('scene'),sheet=document.querySelector('.hs-sheet'),story=document.querySelector('.hs-story');
  if(!hero||!sc||!sheet||!story)return;
  var target=sc.querySelector('image.hph'),mq=matchMedia('(min-width:901px)'),rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fly=document.createElement('img');fly.src=hero.getAttribute('src');fly.alt='';fly.setAttribute('aria-hidden','true');fly.className='nh-fly';document.body.appendChild(fly);
  var tick=0;
  function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
  function off(){fly.style.display='none';hero.style.visibility='';sc.classList.remove('nohouse');sheet.style.opacity='';sheet.style.transform='';sheet.style.transition=''}
  function frame(){
    tick=0;
    if(!mq.matches||rm){off();return}
    sheet.style.transition='box-shadow 1.2s ease';
    var y=scrollY,end=Math.max(1,story.getBoundingClientRect().top+y-68),p=Math.max(0,Math.min(1,y/end));
    sheet.style.opacity=Math.min(1,p*1.5).toFixed(3);
    sheet.style.transform='translateY('+((1-ease(p))*60).toFixed(1)+'px)';
    if(p<=0){fly.style.display='none';hero.style.visibility='';sc.classList.add('nohouse');return}
    if(p>=1){fly.style.display='none';hero.style.visibility='hidden';sc.classList.remove('nohouse');return}
    var A=hero.getBoundingClientRect(),B=target.getBoundingClientRect(),e=ease(p);
    fly.style.display='block';hero.style.visibility='hidden';sc.classList.add('nohouse');
    fly.style.left=(A.left+(B.left-A.left)*e).toFixed(1)+'px';
    fly.style.top=(A.top+(B.top-A.top)*e).toFixed(1)+'px';
    fly.style.width=(A.width+(B.width-A.width)*e).toFixed(1)+'px';
    fly.style.setProperty('--g',(1-e).toFixed(3));
  }
  function q(){if(!tick)tick=requestAnimationFrame(frame)}
  addEventListener('scroll',q,{passive:true});addEventListener('resize',q);
  if(hero.complete)frame();else hero.addEventListener('load',frame);
  setTimeout(frame,1200);
})();
