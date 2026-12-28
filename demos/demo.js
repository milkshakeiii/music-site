(function(){
  // starfield, same look as the front page
  var stars=document.getElementById('stars'),s=[];
  for(var i=0;i<120;i++){
    s.push((Math.random()*100).toFixed(2)+'vw '+(Math.random()*100).toFixed(2)+'vh 0 '+
      (Math.random()+.3).toFixed(1)+'px rgba(202,213,241,'+(Math.random()*.5+.15).toFixed(2)+')');
  }
  var dot=document.createElement('div');
  dot.style.cssText='position:absolute;top:0;left:0;width:1px;height:1px;border-radius:50%;box-shadow:'+s.join(',');
  stars.appendChild(dot);

  var tracks=[].slice.call(document.querySelectorAll('.track'));
  var audio=new Audio();audio.preload='none';
  var cur=-1,dragging=false;

  function fmt(t){
    if(!isFinite(t))return'–:––';
    var m=Math.floor(t/60),x=Math.floor(t%60);
    return m+':'+(x<10?'0':'')+x;
  }
  function len(i){return i===cur&&isFinite(audio.duration)?audio.duration:+tracks[i].dataset.dur;}
  function part(i,q){return tracks[i].querySelector(q);}
  function show(){
    if(cur<0)return;
    var d=len(cur),t=dragging?+part(cur,'.seek').value:audio.currentTime;
    part(cur,'.time').textContent=fmt(t)+' / '+fmt(d);
    var bar=part(cur,'.seek');
    bar.max=Math.floor(d);
    if(!dragging)bar.value=Math.floor(t);
    bar.setAttribute('aria-valuetext',fmt(t)+' of '+fmt(d));
  }
  function state(on){
    if(cur<0)return;
    tracks[cur].classList.toggle('playing',on);
    part(cur,'.row').setAttribute('aria-label',(on?'Pause ':'Play ')+tracks[cur].dataset.title);
    if('mediaSession' in navigator)navigator.mediaSession.playbackState=on?'playing':'paused';
  }
  function start(){
    var i=cur;
    part(i,'.err').textContent='';
    tracks[i].classList.add('loading');
    var p=audio.play();
    if(p&&p.catch)p.catch(function(e){
      tracks[i].classList.remove('loading');
      if(e.name!=='AbortError')part(i,'.err').textContent='This track didn’t load. Tap to try again.';
    });
  }
  function select(i){
    if(cur>=0){
      state(false);
      tracks[cur].classList.remove('active','loading');
      part(cur,'.time').textContent=fmt(+tracks[cur].dataset.dur);
    }
    cur=i;dragging=false;
    tracks[i].classList.add('active');
    audio.src=tracks[i].dataset.src;
    show();
    if('mediaSession' in navigator&&window.MediaMetadata){
      navigator.mediaSession.metadata=new MediaMetadata({title:tracks[i].dataset.title,artist:'Henry Solberg'});
    }
    start();
  }

  tracks.forEach(function(t,i){
    part(i,'.row').addEventListener('click',function(){
      if(i!==cur)select(i);
      else if(audio.paused)start();
      else audio.pause();
    });
    var bar=part(i,'.seek');
    bar.addEventListener('input',function(){dragging=true;show();});
    bar.addEventListener('change',function(){audio.currentTime=+bar.value;dragging=false;show();});
  });

  audio.addEventListener('playing',function(){tracks[cur].classList.remove('loading');state(true);});
  audio.addEventListener('waiting',function(){tracks[cur].classList.add('loading');});
  audio.addEventListener('pause',function(){tracks[cur].classList.remove('loading');state(false);});
  audio.addEventListener('loadedmetadata',show);
  audio.addEventListener('timeupdate',show);
  audio.addEventListener('ended',function(){if(cur<tracks.length-1)select(cur+1);});

  if('mediaSession' in navigator){
    [['play',function(){if(cur<0)select(0);else start();}],
     ['pause',function(){audio.pause();}],
     ['nexttrack',function(){if(cur<tracks.length-1)select(cur+1);}],
     ['previoustrack',function(){if(cur>0)select(cur-1);}]
    ].forEach(function(h){try{navigator.mediaSession.setActionHandler(h[0],h[1]);}catch(e){}});
  }

  document.getElementById('yr').textContent=new Date().getFullYear();
})();
