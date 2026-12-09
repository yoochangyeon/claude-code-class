/* TRIS 발표 틀 동작: 방향키 · 스페이스 · 화면 좌우 클릭으로 넘긴다. .r 은 한 번에 하나씩 나타난다. F 는 전체 화면.
   움직임은 구성 이름을 보고 자동으로 붙는다(제목 낱말 · 숫자 세기 · 사진 가림막 · 튜브 선 · 고리 · 마디 전환). 주소 끝에 ?still 을 붙이면 움직임 없이 다 보인다 */
(function(){
  var stage=document.getElementById('stage'),S=[].slice.call(document.querySelectorAll('.s')),i=-1,busy=false,live=[],gen=0;
  var ALL=/[?&]still/.test(location.search),STILL=ALL||!stage.animate||matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EASE='cubic-bezier(.16,1,.3,1)',POP='cubic-bezier(.34,1.56,.64,1)',UP=[{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}];
  function $(e,q){return [].slice.call(e.querySelectorAll(q));}
  function add(id,html){var e=document.createElement('div');e.id=id;e.innerHTML=html||'';stage.appendChild(e);return e;}
  var no=add('no'),tube=add('tube','<i></i>'),iris=add('iris');
  function fit(){var k=Math.min(innerWidth/1920,innerHeight/1080);stage.style.transform='scale('+k+') translate(-50%,-50%)';}
  /* 글이 넘치는 장은 그 장만 줄인다 */
  function fitS(s){s.style.zoom='';for(var z=1;z>.62&&s.scrollHeight>s.clientHeight+4;z-=.04)s.style.zoom=z;}
  /* 제목을 낱말로 나눈다 */
  function words(n){[].slice.call(n.childNodes).forEach(function(c){
    if(c.nodeType===3){var f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(t){if(!t)return;
      if(/^\s+$/.test(t)){f.appendChild(document.createTextNode(' '));return;}
      var w=document.createElement('span'),v=document.createElement('span');w.className='w';v.textContent=t;w.appendChild(v);f.appendChild(w);});
      n.replaceChild(f,c);}
    else if(c.nodeType===1&&c.tagName!=='BR')words(c);});}
  $(stage,'.s h1,.s h2').forEach(words);
  /* 배경 사진은 미리 받아 둔다(그 장에 가서야 받으면 늦게 뜬다) */
  $(stage,'.bg,.rings').forEach(function(e){var m=/url\(["']?([^"')]+)/.exec(e.getAttribute('style')||'');if(m)(new Image()).src=m[1];});
  /* 숫자를 p(0~1)만큼만 보여 준다. 쉼표와 소수 자리는 원래 모양을 따른다 */
  function count(el,p){var t=el.firstChild;if(!t||t.nodeType!==3)return;var src=el._t||(el._t=t.textContent);
    t.textContent=p>=1?src:src.replace(/\d[\d,]*(\.\d+)?/g,function(m,d){var v=(parseFloat(m.replace(/,/g,''))*p).toFixed(d?d.length-1:0);
      return m.indexOf(',')>0?v.replace(/\B(?=(\d{3})+(?!\d))/g,','):v;});}
  function countUp(el,delay){var g=gen,t0=performance.now()+delay;count(el,0);
    (function f(){if(g!==gen)return;var p=Math.max(0,Math.min(1,(performance.now()-t0)/900));count(el,1-Math.pow(1-p,3));if(p<1)requestAnimationFrame(f);})();}
  function an(el,kf,dur,delay,o){o=o||{};o.duration=dur;o.delay=delay;o.fill='both';o.easing=o.easing||EASE;
    try{var a=el.animate(kf,o);a.onfinish=function(){a.cancel();};live.push(a);}catch(e){}}
  function hidden(e,root){var h=e.closest('.r:not(.in)');return h&&h!==root;}
  /* 덩어리 하나의 등장: 구성에 따라 다르게 */
  function fx(e,d){var c,m=function(q){return e.matches(q);};
    if(m('.row>div')){c=e.querySelector('.ring');c&&an(c,[{transform:'scale(0)'},{transform:'none'}],560,d,{easing:POP});
      $(e,'h3,p').forEach(function(x,n){an(x,UP,520,d+140+n*80);});}
    else if(m('.nums>div')){an(e,[{transform:'scaleX(0)'},{transform:'none'}],700,d,{pseudoElement:'::before'});an(e,UP,520,d);
      c=e.querySelector('.n');c&&countUp(c,d+120);}
    else if(m('.cols>div')){an(e,[{opacity:0,transform:'translateX('+(e.previousElementSibling?56:-56)+'px)'},{opacity:1,transform:'none'}],680,d);
      m('.hot')&&an(e,[{boxShadow:'0 0 0 0 rgba(237,27,36,.5)'},{boxShadow:'0 0 0 30px rgba(237,27,36,0)'}],950,d+380,{easing:'ease-out'});}
    else if(m('.rows>div')){an(e,[{opacity:0,transform:'translateX(-40px)'},{opacity:1,transform:'none'}],520,d);
      c=e.querySelector('.ring');c&&an(c,[{transform:'scale(0)'},{transform:'none'}],520,d+90,{easing:POP});}
    else if(m('img,figure')){c=m('img')?e:e.querySelector('img');if(!c)return an(e,UP,560,d);
      var from=!c.closest('.split')?'inset(0 0 100% 0)':c.nextElementSibling?'inset(0 100% 0 0)':'inset(0 0 0 100%)';
      an(c,[{clipPath:from,transform:'scale(1.08)'},{clipPath:'inset(0 0 0 0)',transform:'none'}],950,d);
      $(e,'figcaption').forEach(function(x){an(x,UP,520,d+260);});}
    else if(m('.section .ring'))an(e,[{opacity:0,transform:'scale(2.6) rotate(-50deg)'},{opacity:1,transform:'none'}],950,d);
    else an(e,UP,m('tr')?420:560,d);}
  /* 장에 들어올 때 */
  function enter(s,d){var k=0;
    $(s,'.bg').forEach(function(e){an(e,[{transform:'scale(1.12)'},{transform:'none'}],2600,d,{easing:'cubic-bezier(.2,.6,.2,1)'});});
    $(s,'.rings').forEach(function(e){an(e,[{opacity:0,transform:'translateX(340px)'},{opacity:1,transform:'none'}],1300,d);
      an(e,[{transform:'rotate(-160deg)'},{transform:'none'}],1600,d,{pseudoElement:'::after'});});
    $(s,'.tag').forEach(function(e){hidden(e)||an(e,[{opacity:0,transform:'translateX(-28px)'},{opacity:1,transform:'none'}],520,d);});
    $(s,'.w>span').forEach(function(e,n){hidden(e)||an(e,[{transform:'translateY(112%)'},{transform:'none'}],720,d+120+n*45);});
    $(s,'.say em,.end em').forEach(function(e){an(e,[{backgroundSize:'0% 8px'},{backgroundSize:'100% 8px'}],800,d+760);});
    $(s,'.steps .row').forEach(function(e){an(e,[{transform:'scaleX(0)'},{transform:'none'}],900,d+300,{pseudoElement:'::before'});});
    $(s,'.section .ring,.row>div,.nums>div,.cols>div,.rows>div,.shots figure,img,tr,p').forEach(function(e){
      if(hidden(e)||e.closest('.row>div,.nums>div,.cols>div,.rows>div,figure')!==null&&!e.matches('.row>div,.nums>div,.cols>div,.rows>div,figure'))return;
      fx(e,d+(e.matches('.section .ring')?0:360+(k++)*130));});}
  /* 장을 떠날 때 움직임을 끝 모습으로 정리한다 */
  function done(){gen++;var L=live;live=[];L.forEach(function(a){try{a.cancel();}catch(e){}});
    if(i>=0)$(S[i],'.n').forEach(function(e){if(!hidden(e))count(e,1);});}
  function reveal(r){r.classList.add('in');if(STILL)return;
    if(r.matches('.row>div,.nums>div,.cols>div,.rows>div,figure,img'))fx(r,0);else an(r,UP,560,0);}
  function show(n,back){n=Math.max(0,Math.min(S.length-1,n));if(n===i)return;
    var a=S[i],b=S[n],fwd=n>i;done();i=n;
    $(b,'.r').forEach(function(e){e.classList.toggle('in',!!back||ALL);});$(b,'.n').forEach(function(e){count(e,1);});
    stage.classList.toggle('dark',b.matches('.has-bg,.photo'));no.textContent=(i+1)+' / '+S.length;tube.firstChild.style.width=(S.length>1?i/(S.length-1)*100:100)+'%';
    history.replaceState(null,'',location.pathname+location.search+'#'+(i+1));
    function swap(){a&&a.classList.remove('on');b.classList.add('on');fitS(b);}
    if(STILL||!a){swap();STILL||enter(b,150);return;}
    busy=true;
    if(fwd&&b.classList.contains('section')){iris.classList.add('on');
      iris.animate([{width:'2400px',height:'2400px'},{width:'0px',height:'0px'}],{duration:480,easing:'cubic-bezier(.6,0,.75,.25)',fill:'both'});
      setTimeout(function(){swap();iris.animate([{width:'0px',height:'0px'},{width:'2400px',height:'2400px'}],{duration:760,delay:110,easing:EASE,fill:'both'});enter(b,170);},490);
      setTimeout(function(){iris.classList.remove('on');iris.getAnimations().forEach(function(x){x.cancel();});busy=false;},1380);
    }else{b.classList.add('on');fitS(b);
      var x=b.animate([{opacity:0,transform:'translateX('+(fwd?70:-70)+'px)'},{opacity:1,transform:'none'}],{duration:460,easing:EASE,fill:'both'}),
          y=a.animate([{opacity:1},{opacity:0}],{duration:240,fill:'both'});
      setTimeout(function(){a.classList.remove('on');x.cancel();y.cancel();busy=false;},470);back||enter(b,140);}}
  function next(){if(busy)return;var r=S[i].querySelector('.r:not(.in)');if(r)reveal(r);else if(i<S.length-1)show(i+1);}
  function prev(){if(busy)return;var rs=S[i].querySelectorAll('.r.in');if(rs.length)rs[rs.length-1].classList.remove('in');else if(i>0)show(i-1,true);}
  addEventListener('keydown',function(e){if(['ArrowRight','ArrowDown',' ','PageDown','Enter'].indexOf(e.key)>=0){e.preventDefault();next();}
    else if(['ArrowLeft','ArrowUp','PageUp','Backspace'].indexOf(e.key)>=0){e.preventDefault();prev();}
    else if(e.key==='f'||e.key==='F'){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();}
    else if(e.key==='Home'&&!busy)show(0);else if(e.key==='End'&&!busy)show(S.length-1,true);});
  addEventListener('click',function(e){if(e.target.closest('a'))return;e.clientX<innerWidth*.3?prev():next();});
  addEventListener('resize',fit);addEventListener('load',function(){i>=0&&fitS(S[i]);});
  function hash(){busy||show((parseInt(location.hash.slice(1),10)||1)-1,ALL);}
  addEventListener('hashchange',hash);fit();hash();
})();
