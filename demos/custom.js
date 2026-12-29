// Fills in /demo/ from the link: ?for=Name&tracks=bottom,relay,beta
(function(){
  var q=new URLSearchParams(location.search),picked=[];
  (q.get('tracks')||'').toLowerCase().split(/[\s,]+/).forEach(function(id){
    var t=DEMO.tracks.filter(function(x){return x.id===id;})[0];
    if(t&&picked.indexOf(t)<0)picked.push(t);
  });
  if(!picked.length)picked=DEMO.tracks;

  var name=DEMO.cleanName(q.get('for'));
  if(name){
    document.querySelector('h1').textContent='Demo for '+name;
    document.title='Demo for '+name+': Henry Solberg';
  }

  var list=document.querySelector('.tracks'),row=document.getElementById('row').content;
  picked.forEach(function(t){
    var li=row.cloneNode(true).querySelector('.track');
    li.dataset.src=t.src;li.dataset.dur=t.dur;li.dataset.title=t.title;
    li.querySelector('.row').setAttribute('aria-label','Play '+t.title);
    li.querySelector('.title').textContent=t.title;
    li.querySelector('.time').textContent=DEMO.time(t.dur);
    var s=li.querySelector('.seek');s.max=t.dur;s.setAttribute('aria-label','Position in '+t.title);
    list.appendChild(li);
  });
})();
