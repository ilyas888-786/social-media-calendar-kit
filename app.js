const $=id=>document.getElementById(id);let P=JSON.parse(localStorage.getItem('sm-posts')||'[]');
function save(){localStorage.setItem('sm-posts',JSON.stringify(P));}
function render(){const f=$('filter').value;const rows=P.filter(p=>!f||p.plat===f).sort((a,b)=>a.date.localeCompare(b.date));
 $('list').innerHTML=rows.length?rows.map(p=>{const i=P.indexOf(p);return `<div class="item"><span class="tag">${p.plat}</span><span class="tag">${p.status}</span><b>${p.date}</b><br>${p.content}<br><button class="ghost" onclick="cycle(${i})">Next status</button><button class="ghost" onclick="P.splice(${i},1);save();render()">Remove</button></div>`;}).join(''):'<p>No posts planned yet.</p>';}
function cycle(i){const S=['Idea','Draft','Scheduled','Posted'];P[i].status=S[(S.indexOf(P[i].status)+1)%4];save();render();}
function addPost(){if(!$('date').value||!$('content').value.trim())return alert('Date and content required.');
 P.push({date:$('date').value,plat:$('plat').value,status:$('status').value,content:$('content').value.trim()});save();render();}
function exportJSON(){const a=document.createElement('a');a.href='data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(P,null,2));a.download='social-calendar.json';a.click();}
$('filter').addEventListener('input',render);render();
/* v0.2.0 7-day content ideas */
(function(){var m=document.querySelector('main');if(!m)return;var c=document.createElement('div');c.className='card';
c.innerHTML='<h3>7-day content idea generator</h3><label>Your niche / topic</label><input id="v2niche" placeholder="e.g. home baking, fitness, travel"><button id="v2gen">Generate 7 ideas</button><div id="v2out"></div><p><small>Posting-time guide: weekdays 11am–1pm and 7–9pm local time usually perform well; test your own audience and keep what works.</small></p>';
m.appendChild(c);
c.querySelector('#v2gen').onclick=function(){var n=(c.querySelector('#v2niche').value||'your niche').trim();
var ideas=['Monday — Quick tip: one '+n+' mistake beginners make (short video)','Tuesday — Behind the scenes: how you prepare / work on '+n,'Wednesday — Teach: a simple step-by-step '+n+' guide (carousel or thread)','Thursday — Story: a real customer / personal '+n+' result','Friday — Fun: myth vs fact about '+n+' (poll in comments)','Saturday — Community: ask your audience their biggest '+n+' question','Sunday — Recap: your best '+n+' tip of the week + what is coming next'];
c.querySelector('#v2out').innerHTML=ideas.map(function(x){return '<div class="item">'+x.replace(/</g,'&lt;')+'</div>';}).join('');};})();
