/* TRIS 발표 틀 동작: 방향키 · 스페이스 · 화면 좌우 클릭으로 넘긴다. .r 은 한 번에 하나씩 나타난다. F 는 전체 화면 */
(function(){
  var stage=document.getElementById('stage'),S=[].slice.call(document.querySelectorAll('.s')),i=0;
  var no=document.createElement('div');no.id='no';stage.appendChild(no);
  var tube=document.createElement('div');tube.id='tube';tube.innerHTML='<i></i>';stage.appendChild(tube);
  function fit(){var k=Math.min(innerWidth/1920,innerHeight/1080);stage.style.transform='scale('+k+') translate(-50%,-50%)';}
  function show(n,back){i=Math.max(0,Math.min(S.length-1,n));S.forEach(function(s,k){s.classList.toggle('on',k===i)});
    [].forEach.call(S[i].querySelectorAll('.r'),function(e){e.classList.toggle('in',!!back)});
    no.textContent=(i+1)+' / '+S.length;tube.firstChild.style.width=(S.length>1?i/(S.length-1)*100:100)+'%';history.replaceState(null,'','#'+(i+1));}
  function next(){var r=S[i].querySelector('.r:not(.in)');if(r)r.classList.add('in');else if(i<S.length-1)show(i+1);}
  function prev(){var rs=S[i].querySelectorAll('.r.in');if(rs.length)rs[rs.length-1].classList.remove('in');else if(i>0)show(i-1,true);}
  addEventListener('keydown',function(e){if(['ArrowRight','ArrowDown',' ','PageDown','Enter'].indexOf(e.key)>=0){e.preventDefault();next();}
    else if(['ArrowLeft','ArrowUp','PageUp','Backspace'].indexOf(e.key)>=0){e.preventDefault();prev();}
    else if(e.key==='f'||e.key==='F'){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();}
    else if(e.key==='Home')show(0);else if(e.key==='End')show(S.length-1,true);});
  addEventListener('click',function(e){if(e.target.closest('a'))return;e.clientX<innerWidth*.3?prev():next();});
  addEventListener('resize',fit);fit();show((parseInt(location.hash.slice(1),10)||1)-1);
})();
