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
