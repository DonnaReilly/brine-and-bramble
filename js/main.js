(function(){
  var menu=[
    {c:'raw',n:'Kerry rock oysters',d:'Half dozen, shallot and bramble vinegar',p:'€18',t:'GF'},
    {c:'raw',n:'Blasket crab claws',d:'Brown butter, lemon, soda bread',p:'€16'},
    {c:'raw',n:'Cured mackerel',d:'Pickled cucumber, horseradish cream, dill',p:'€12',t:'GF'},
    {c:'small',n:'Smoked haddock chowder',d:'Leeks, potato, brown soda bread and salted butter',p:'€11'},
    {c:'small',n:'Castlemaine mussels',d:'Dingle cider, wild garlic, chips',p:'€15'},
    {c:'small',n:'Beetroot & bramble salad',d:'St Gall cheese, toasted hazelnuts, sorrel',p:'€10',t:'V'},
    {c:'main',n:'Whole grilled sea bream',d:'Charred lemon, wild greens, caper butter',p:'€29',t:'GF'},
    {c:'main',n:'Day-boat hake',d:'Mussel and saffron broth, sea herbs',p:'€27'},
    {c:'main',n:'Harbour grill for two',d:'Lobster, prawns, squid, mussels, salmon, baby potatoes',p:'€78'},
    {c:'main',n:'Oak-fired cauliflower',d:'Brown butter, toasted grains, pickled sloes',p:'€21',t:'V'},
    {c:'sweet',n:'Bramble & apple crumble',d:'Oat crumb, Kerry cream custard',p:'€9',t:'V'},
    {c:'sweet',n:'Carrageen pudding',d:'Burnt honey, sea-salt shortbread',p:'€9'}
  ];
  var grid=document.getElementById('menuGrid');
  function render(cat){
    grid.innerHTML=menu.filter(function(m){return cat==='all'||m.c===cat;}).map(function(m){
      return '<article class="dish"><div><h4>'+m.n+(m.t?'<span class="tag">'+m.t+'</span>':'')+'</h4><p>'+m.d+'</p></div><span class="price">'+m.p+'</span></article>';
    }).join('');
  }
  render('all');
  document.querySelectorAll('.tab').forEach(function(b){b.addEventListener('click',function(){
    document.querySelectorAll('.tab').forEach(function(x){x.classList.remove('active');x.setAttribute('aria-selected','false');});
    b.classList.add('active');b.setAttribute('aria-selected','true');render(b.dataset.cat);
  });});

  var nav=document.querySelector('.nav');
  function onScroll(){nav.classList.toggle('solid',window.scrollY>40);}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  var burger=document.querySelector('.burger'),links=document.querySelector('.links');
  burger.addEventListener('click',function(){var o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o);});
  links.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){links.classList.remove('open');burger.setAttribute('aria-expanded','false');});});

  var items=[].slice.call(document.querySelectorAll('.g-item')),lb=document.getElementById('lightbox'),
      lbImg=lb.querySelector('img'),lbCap=lb.querySelector('figcaption'),idx=0;
  function show(i){idx=(i+items.length)%items.length;var it=items[idx];lbImg.src=it.dataset.full;lbImg.alt=it.querySelector('img').alt;lbCap.textContent=it.dataset.cap;lb.hidden=false;document.body.style.overflow='hidden';}
  function close(){lb.hidden=true;document.body.style.overflow='';}
  items.forEach(function(it,i){it.addEventListener('click',function(){show(i);});});
  lb.querySelector('.lb-close').addEventListener('click',close);
  lb.querySelector('.lb-prev').addEventListener('click',function(){show(idx-1);});
  lb.querySelector('.lb-next').addEventListener('click',function(){show(idx+1);});
  lb.addEventListener('click',function(e){if(e.target===lb)close();});
  document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1);});

  var form=document.getElementById('bookForm'),msg=form.querySelector('.form-msg'),dateIn=form.elements.date;
  var today=new Date();today.setHours(0,0,0,0);
  dateIn.min=today.toISOString().slice(0,10);
  function setErr(el,t){el.classList.add('invalid');var s=el.parentNode.querySelector('.err');if(!s){s=document.createElement('span');s.className='err';el.parentNode.appendChild(s);}s.textContent=t;}
  function clr(el){el.classList.remove('invalid');var s=el.parentNode.querySelector('.err');if(s)s.remove();}
  form.addEventListener('submit',function(e){
    e.preventDefault();var ok=true,f=form.elements;[f.name,f.email,f.date,f.time,f.guests].forEach(clr);
    if(f.name.value.trim().length<2){setErr(f.name,'Please enter your name');ok=false;}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value)){setErr(f.email,'Please enter a valid email');ok=false;}
    if(!f.date.value){setErr(f.date,'Pick a date');ok=false;}
    else{var d=new Date(f.date.value+'T00:00:00');if(d<today){setErr(f.date,'Date is in the past');ok=false;}
      else if(d.getDay()===1||d.getDay()===2){setErr(f.date,'We are closed Mon and Tue');ok=false;}}
    if(!f.time.value){setErr(f.time,'Choose a time');ok=false;}
    var g=parseInt(f.guests.value,10);if(!(g>=1&&g<=8)){setErr(f.guests,'1 to 8 guests online');ok=false;}
    if(!ok){msg.textContent='';return;}
    msg.textContent='Thanks '+f.name.value.trim().split(' ')[0]+'! Your table for '+g+' on '+d.toLocaleDateString('en-IE',{weekday:'long',day:'numeric',month:'long'})+' at '+f.time.value+' is requested. We will confirm by email.';
    form.reset();
  });

  var day=new Date().getDay();
  document.querySelectorAll('.hours tr').forEach(function(tr){if(tr.dataset.day.split(',').indexOf(String(day))>-1)tr.classList.add('today');});
  document.getElementById('yr').textContent=new Date().getFullYear();
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.15});
    document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});}
  else document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in');});
})();
