/* TRIS 발표 틀 동작: 방향키 · 스페이스 · 화면 좌우 클릭으로 넘긴다. .r 은 한 번에 하나씩 나타난다. F 는 전체 화면.
   움직임은 구성 이름을 보고 자동으로 붙는다(제목 낱말 · 숫자 세기 · 사진 가림막 · 관 속 흐름 · 판 뒤집기 · 마디 전환). 주소 끝에 ?still 을 붙이면 움직임 없이 다 보인다.
   3D 에셋(금속 튜브 · 튜브 묶음 · 코일)도 여기서 그린다: <i class="t3d" data-t="tube | bundle | coil"></i> */
(function(){
  var stage=document.getElementById('stage'),S=[].slice.call(document.querySelectorAll('.s')),i=-1,busy=false,live=[],gen=0,uid=0;
  var ALL=/[?&]still/.test(location.search),STILL=ALL||!stage.animate||matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EASE='cubic-bezier(.16,1,.3,1)',POP='cubic-bezier(.34,1.56,.64,1)',UP=[{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}],P3='perspective(1400px) ';
  function $(e,q){return [].slice.call(e.querySelectorAll(q));}
  function add(id,html){var e=document.createElement('div');e.id=id;e.innerHTML=html||'';stage.appendChild(e);return e;}
  var no=add('no'),tube=add('tube','<i></i>'),iris=add('iris');

  /* 금속 채움. 장 안에 직접 그리는 SVG 에서도 fill="url(#t-pipe)" 처럼 쓴다
     t-pipe 가로로 누운 관 · t-pipe-h 세로로 선 관 · t-face 잘린 면 · t-red 빨간 띠 · t-bore 관 속 · t-blur 그림자 흐림 */
  function st(a){return a.map(function(x){return '<stop offset="'+x[0]+'" stop-color="'+x[1]+'"'+(x[2]==null?'':' stop-opacity="'+x[2]+'"')+'/>';}).join('');}
  var PIPE=[[0,'#8E9097'],[.13,'#F7F8F9'],[.3,'#C9CBD0'],[.6,'#7B7D85'],[.82,'#5D5F67'],[.94,'#A9ABB2'],[1,'#6C6E76']];
  add('t-defs','<svg width="0" height="0" aria-hidden="true"><defs>'+
    '<linearGradient id="t-pipe" x2="0" y2="1">'+st(PIPE)+'</linearGradient><linearGradient id="t-pipe-h">'+st(PIPE)+'</linearGradient>'+
    '<linearGradient id="t-face" x2="1" y2="1">'+st([[0,'#FFFFFF'],[.28,'#B9BBC1'],[.5,'#F4F5F7'],[.76,'#85878E'],[1,'#D5D6DA']])+'</linearGradient>'+
    '<linearGradient id="t-red" x2="0" y2="1">'+st([[0,'#FF8A8E'],[.4,'#ED1B24'],[1,'#9E0C13']])+'</linearGradient>'+
    '<linearGradient id="t-bore" x2="0" y2="1">'+st([[0,'#050506'],[.55,'#1E1F23'],[1,'#74767E']])+'</linearGradient>'+
    '<linearGradient id="t-shine">'+st([[0,'#fff',0],[.5,'#fff',.85],[1,'#fff',0]])+'</linearGradient>'+
    '<filter id="t-blur" x="-30%" y="-300%" width="160%" height="700%"><feGaussianBlur stdDeviation="12"/></filter></defs></svg>');
  /* 튜브 하나: 잘린 면의 가운데가 (0,0), 몸통은 왼쪽으로 L 만큼. k 는 면이 얼마나 정면을 보는지(1 이면 동그라미) */
  function body(L,r,k){var e=r*k;return '<path d="M'+(-L)+' '+(-r)+'H0A'+e+' '+r+' 0 0 1 0 '+r+'H'+(-L)+'A'+e+' '+r+' 0 0 1 '+(-L)+' '+(-r)+'Z" fill="url(#t-pipe)"/>';}
  function face(r,k,red,open){var e=r*k;return '<ellipse rx="'+e+'" ry="'+r+'" fill="url(#t-face)" stroke="#fff" stroke-opacity=".6" stroke-width="'+r*.02+'"/>'+
    (red?'<ellipse rx="'+e*.88+'" ry="'+r*.88+'" fill="url(#t-red)"/>':'')+
    (open?'':'<ellipse rx="'+e*.78+'" ry="'+r*.78+'" fill="url(#t-bore)"/><ellipse cx="'+(-e*.24)+'" rx="'+e*.42+'" ry="'+r*.46+'" fill="#020203" opacity=".85"/>');}
  var ART={
    tube:function(){var L=1500,r=62,k=.4,id='tc'+(uid++);
      return '<svg viewBox="-1560 -84 1640 196"><ellipse class="shd" cx="-760" cy="86" rx="760" ry="12" fill="#000" opacity=".3" filter="url(#t-blur)"/><g class="body"><clipPath id="'+id+'">'+body(L,r,k)+'</clipPath>'+body(L,r,k)+
        '<text x="-640" y="14" font-size="26" font-weight="700" letter-spacing="6" fill="#26272B" opacity=".5">TRIS · SEAMLESS BA · 316L</text>'+
        '<g clip-path="url(#'+id+')"><g class="sh" data-x="1900"><rect x="-1800" y="-70" width="220" height="140" fill="url(#t-shine)" transform="skewX(-24)"/></g></g>'+face(r,k,1)+'</g></svg>';},
    bundle:function(){var r=70,L=250,k=.9,b='',f='';
      [[0,0],[140,0],[280,0],[70,-121],[210,-121],[140,-242]].forEach(function(p,n){var T='<g transform="translate('+p[0]+' '+p[1]+') rotate(22)"><g class="tb">';
        b+=T+body(L,r,k)+'</g></g>';f+=T+face(r,k,n===4)+'</g></g>';});
      return '<svg viewBox="-330 -430 700 530"><ellipse cx="120" cy="76" rx="300" ry="14" fill="#000" opacity=".3" filter="url(#t-blur)"/>'+b+f+'</svg>';},
    coil:function(){var s='',j;for(j=6;j>=0;j--)s+='<g class="lp"><ellipse cy="'+j*42+'" rx="170" ry="54" fill="none" stroke="url(#t-pipe-h)" stroke-width="32"/><ellipse cy="'+(j*42-9)+'" rx="170" ry="54" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="5"/></g>';
      return '<svg viewBox="-210 -90 420 450"><ellipse cy="332" rx="190" ry="16" fill="#000" opacity=".3" filter="url(#t-blur)"/>'+s+'</svg>';}
  };
  /* 표지의 큰 튜브: 구멍 속에 사진이 보인다 */
  function cover(e){var m=/url\(["']?([^"')]+)/.exec(e.getAttribute('style')||''),r=390,k=.95,q=r*.78,id='tc'+(uid++),T='scale(-1 1) rotate(24)',H='<ellipse rx="'+q*k+'" ry="'+q+'" transform="'+T+'"';
    e.innerHTML='<svg viewBox="-390 -390 780 780"><ellipse cy="404" rx="330" ry="26" fill="#000" opacity=".35" filter="url(#t-blur)"/><g transform="'+T+'">'+body(1300,r,k)+face(r,k,1,m)+'</g>'+
      (m?'<clipPath id="'+id+'">'+H+'/></clipPath><g clip-path="url(#'+id+')"><image class="ph" href="'+m[1]+'" x="'+(-q)+'" y="'+(-q)+'" width="'+2*q+'" height="'+2*q+'" preserveAspectRatio="xMidYMid slice"/>'+H+' fill="none" stroke="#000" stroke-opacity=".55" stroke-width="46" filter="url(#t-blur)"/></g>':'')+'</svg>';
    if(m)(new Image()).src=m[1];}
  function put(q,t){$(stage,q).forEach(function(s){if(s.querySelector('.t3d'))return;var e=document.createElement('i');e.className='t3d';e.setAttribute('data-t',t);s.insertBefore(e,s.firstChild);});}
  put('.s.section','tube');put('.s.say:not(.has-bg)','bundle');put('.s.end:not(.has-bg)','coil');
  $(stage,'.t3d').forEach(function(e){var f=ART[e.getAttribute('data-t')];if(f)e.innerHTML=f();});
  $(stage,'.rings').forEach(cover);

  function fit(){var k=Math.min(innerWidth/1920,innerHeight/1080);stage.style.transform='scale('+k+') translate(-50%,-50%)';}
  /* 글이 넘치는 장은 그 장만 줄인다 */
  function fitS(s){s.style.zoom='';s.classList.add('fit');for(var z=1;z>.62&&s.scrollHeight>s.clientHeight+4;z-=.04)s.style.zoom=z;s.classList.remove('fit');}
  /* 제목을 낱말로 나눈다 */
  function words(n){[].slice.call(n.childNodes).forEach(function(c){
    if(c.nodeType===3){var f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(t){if(!t)return;
      if(/^\s+$/.test(t)){f.appendChild(document.createTextNode(' '));return;}
      var w=document.createElement('span'),v=document.createElement('span');w.className='w';v.textContent=t;w.appendChild(v);f.appendChild(w);});
      n.replaceChild(f,c);}
    else if(c.nodeType===1&&c.tagName!=='BR')words(c);});}
  $(stage,'.s h1,.s h2').forEach(words);
  /* 배경 사진은 미리 받아 둔다(그 장에 가서야 받으면 늦게 뜬다) */
  $(stage,'.bg').forEach(function(e){var m=/url\(["']?([^"')]+)/.exec(e.getAttribute('style')||'');if(m)(new Image()).src=m[1];});
  /* 숫자를 p(0~1)만큼만 보여 준다. 쉼표와 소수 자리는 원래 모양을 따른다 */
  function count(el,p){var t=el.firstChild;if(!t||t.nodeType!==3)return;var src=el._t||(el._t=t.textContent);
    t.textContent=p>=1?src:src.replace(/\d[\d,]*(\.\d+)?/g,function(m,d){var v=(parseFloat(m.replace(/,/g,''))*p).toFixed(d?d.length-1:0);
      return m.indexOf(',')>0?v.replace(/\B(?=(\d{3})+(?!\d))/g,','):v;});}
  function countUp(el,delay){var g=gen,t0=performance.now()+delay;count(el,0);
    (function f(){if(g!==gen)return;var p=Math.max(0,Math.min(1,(performance.now()-t0)/1100));count(el,1-Math.pow(1-p,3));if(p<1)requestAnimationFrame(f);})();}
  /* 움직임 하나. 끝나면 스스로 지워져 원래 모습으로 돌아간다. 키프레임이 하나면 그 모습에서 원래 모습으로 온다 */
  function an(el,kf,dur,delay,o){o=o||{};o.duration=dur;o.delay=delay;o.fill='both';o.easing=o.easing||EASE;if(kf.length===1)kf[0].offset=0;
    try{var a=el.animate(kf,o);a.onfinish=function(){a.cancel();};live.push(a);}catch(e){}}
  function loop(el,kf,dur,delay,o){o=o||{};o.iterations=Infinity;o.easing=o.easing||'ease-in-out';an(el,kf,dur,delay,o);}
  function float(e,d,h){loop(e,[{translate:'0 0'},{translate:'0 '+(h||-12)+'px'}],2600,d,{direction:'alternate'});}
  function hidden(e,root){var h=e.closest('.r:not(.in)');return h&&h!==root;}
  /* 3D 에셋의 등장: 튜브는 길이 방향으로 뽑혀 나오고, 묶음은 하나씩 쌓이고, 코일은 위에서 감겨 내려온다. 그 뒤로 빛이 훑고 천천히 떠 있다 */
  function art(e,d){var t=e.getAttribute('data-t');
    if(t==='tube'){$(e,'.body').forEach(function(g){an(g,[{transform:'translateX(-1750px)'}],1400,d,{easing:'cubic-bezier(.2,.9,.2,1)'});});$(e,'.shd').forEach(function(g){an(g,[{opacity:0}],900,d+600);});}
    else if(t==='bundle')$(e,'.tb').forEach(function(g,n){an(g,[{opacity:0,transform:'translateX(-330px)'}],850,d+(n%6)*120);});
    else if(t==='coil')$(e,'.lp').forEach(function(g,n){an(g,[{opacity:0,transform:'translateY(-300px)'}],700,d+n*95,{easing:POP});});
    $(e,'.sh').forEach(function(g){var x='translateX('+g.getAttribute('data-x')+'px)';
      loop(g,[{opacity:0,transform:'translateX(0)'},{opacity:1,offset:.04},{opacity:1,transform:x,offset:.3},{opacity:0,transform:x,offset:.34},{opacity:0,transform:x}],4600,d+1500,{easing:'linear'});});
    float(e,d+1200);}
  /* 덩어리 하나의 등장: 구성에 따라 다르게 */
  function fx(e,d){var c,m=function(q){return e.matches(q);};
    if(m('.row>div')){c=e.querySelector('.ring');c&&an(c,[{opacity:0,transform:'perspective(600px) rotateY(-180deg) scale(.3)'},{opacity:1,transform:'perspective(600px) rotateY(0deg) scale(1)'}],760,d,{easing:POP});
      $(e,'h3,p').forEach(function(x,n){an(x,UP,520,d+180+n*90);});}
    else if(m('.nums>div')){an(e,[{transform:'scaleX(0)'},{transform:'none'}],800,d,{pseudoElement:'::before'});
      c=e.querySelector('.n');if(c){an(c,[{opacity:0,transform:'translateY(50px) scale(.6)'},{opacity:1,transform:'none'}],760,d+60,{easing:POP});countUp(c,d+160);}
      $(e,'p').forEach(function(x){an(x,UP,520,d+420);});}
    else if(m('.cols>div')){an(e,[{opacity:0,transform:P3+'rotateY('+(e.previousElementSibling?-78:78)+'deg) translateZ(-260px)'}],950,d);
      $(e,'h3,p').forEach(function(x,n){an(x,UP,520,d+420+n*110);});
      if(m('.hot')){an(e,[{filter:'brightness(1)'},{filter:'brightness(1.9)',offset:.3},{filter:'brightness(1)'}],900,d+800,{easing:'ease-out'});float(e,d+1500,-10);}}
    else if(m('.rows>div')){an(e,[{opacity:0,transform:'translateX(-40px)'},{opacity:1,transform:'none'}],520,d);
      c=e.querySelector('.ring');c&&an(c,[{transform:'scale(0) rotate(-180deg)'},{transform:'none'}],620,d+90,{easing:POP});}
    else if(m('img,figure')){c=m('img')?e:e.querySelector('img');if(!c)return an(e,UP,560,d);
      var sp=c.closest('.split'),lf=c.nextElementSibling,from=!sp?'inset(0 0 100% 0)':lf?'inset(0 100% 0 0)':'inset(0 0 0 100%)',tilt=!sp?'rotateX(-20deg)':'rotateY('+(lf?22:-22)+'deg)';
      an(c,[{clipPath:from,transform:P3+tilt+' scale(1.12)'},{clipPath:'inset(0 0 0 0)',transform:P3+tilt.replace(/-?\d+/,'0')+' scale(1)'}],1050,d);
      $(e,'figcaption').forEach(function(x){an(x,UP,520,d+320);});}
    else if(m('.section .ring'))an(e,[{opacity:0,transform:'perspective(1200px) rotateY(-150deg) scale(2)'},{opacity:1,transform:'perspective(1200px) rotateY(0deg) scale(1)'}],1100,d);
    else an(e,UP,m('tr')?420:560,d);}
  /* 장에 들어올 때 */
  function enter(s,d){var k=0;
    $(s,'.bg').forEach(function(e){an(e,[{transform:'scale(1.14)'},{transform:'none'}],2800,d,{easing:'cubic-bezier(.2,.6,.2,1)'});});
    $(s,'.rings').forEach(function(e){an(e,[{opacity:0,transform:'translate(560px,-240px)'},{opacity:1,transform:'none'}],1500,d);
      $(e,'.ph').forEach(function(x){an(x,[{opacity:0,transform:'scale(1.3)'},{opacity:1,transform:'none'}],1700,d+500);});float(e,d+1500,-14);});
    $(s,'.t3d').forEach(function(e){hidden(e)||art(e,d+150);});
    $(s,'.tag').forEach(function(e){hidden(e)||an(e,[{opacity:0,transform:'translateX(-28px)'},{opacity:1,transform:'none'}],520,d);});
    $(s,'.w>span').forEach(function(e,n){hidden(e)||an(e,[{transform:'translateY(112%) rotate(6deg)'},{transform:'none'}],760,d+120+n*50);});
    $(s,'.say em,.end em').forEach(function(e){an(e,[{backgroundSize:'0% 8px'},{backgroundSize:'100% 8px'}],800,d+760);});
    $(s,'.draw>*').forEach(function(e,n){hidden(e)||e.matches('.r')||an(e,[{opacity:0}],700,d+450+n*130);});
    /* 순서: 관이 뻗고, 그 속으로 빨간 빛이 계속 흐른다 */
    $(s,'.steps .row').forEach(function(e){an(e,[{transform:'scaleX(0)'},{transform:'none'}],900,d+300,{pseudoElement:'::before'});
      var x='translateX('+(e.offsetWidth-316)+'px)';
      loop(e,[{opacity:0,transform:'translateX(0)'},{opacity:1,offset:.08},{opacity:1,offset:.5},{opacity:0,transform:x,offset:.58},{opacity:0,transform:x}],3400,d+1300,{pseudoElement:'::after',easing:'linear'});});
    $(s,'.section .ring,.row>div,.nums>div,.cols>div,.rows>div,.shots figure,img,tr,p').forEach(function(e){
      if(hidden(e)||e.closest('.row>div,.nums>div,.cols>div,.rows>div,figure')!==null&&!e.matches('.row>div,.nums>div,.cols>div,.rows>div,figure'))return;
      fx(e,d+(e.matches('.section .ring')?0:360+(k++)*140));});}
  /* 장을 떠날 때 움직임을 끝 모습으로 정리한다 */
  function done(){gen++;var L=live;live=[];L.forEach(function(a){try{a.cancel();}catch(e){}});
    if(i>=0)$(S[i],'.n').forEach(function(e){if(!hidden(e))count(e,1);});}
  function reveal(r){r.classList.add('in');if(STILL)return;
    if(r.matches('.row>div,.nums>div,.cols>div,.rows>div,figure,img'))fx(r,0);else if(r.matches('.t3d'))art(r,0);else an(r,UP,560,0);}
  function show(n,back){n=Math.max(0,Math.min(S.length-1,n));if(n===i)return;
    var a=S[i],b=S[n],fwd=n>i;done();i=n;
    $(b,'.r').forEach(function(e){e.classList.toggle('in',!!back||ALL);});$(b,'.n').forEach(function(e){count(e,1);});
    stage.classList.toggle('dark',b.matches('.has-bg,.photo'));no.textContent=(i+1)+' / '+S.length;tube.firstChild.style.width=(S.length>1?i/(S.length-1)*100:100)+'%';
    history.replaceState(null,'',location.pathname+location.search+'#'+(i+1));
    function swap(){a&&a.classList.remove('on');b.classList.add('on');fitS(b);}
    if(STILL||!a){swap();STILL||enter(b,150);return;}
    busy=true;
    if(fwd&&b.classList.contains('section')){iris.classList.add('on');   /* 마디 전환: 튜브 속으로 들어갔다 나온다 */
      iris.animate([{width:'2400px',height:'2400px'},{width:'0px',height:'0px'}],{duration:480,easing:'cubic-bezier(.6,0,.75,.25)',fill:'both'});
      setTimeout(function(){swap();iris.animate([{width:'0px',height:'0px'},{width:'2400px',height:'2400px'}],{duration:760,delay:110,easing:EASE,fill:'both'});enter(b,170);},490);
      setTimeout(function(){iris.classList.remove('on');iris.getAnimations().forEach(function(x){x.cancel();});busy=false;},1380);
    }else if(fwd&&b.matches('.photo,.has-bg')){b.classList.add('on');fitS(b);   /* 사진 장: 튜브 단면처럼 동그랗게 열린다 */
      var c=b.animate([{clipPath:'circle(0% at 74% 50%)'},{clipPath:'circle(140% at 74% 50%)'}],{duration:950,easing:'cubic-bezier(.7,0,.2,1)',fill:'both'});
      setTimeout(function(){a.classList.remove('on');c.cancel();busy=false;},960);enter(b,380);
    }else{b.classList.add('on');fitS(b);
      var x=b.animate([{opacity:0,transform:'translateX('+(fwd?90:-90)+'px)'},{opacity:1,transform:'none'}],{duration:480,easing:EASE,fill:'both'}),
          y=a.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateX('+(fwd?-60:60)+'px) scale(.97)'}],{duration:260,fill:'both'});
      setTimeout(function(){a.classList.remove('on');x.cancel();y.cancel();busy=false;},490);back||enter(b,140);}}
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
