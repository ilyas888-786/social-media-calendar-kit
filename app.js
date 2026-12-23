const $=id=>document.getElementById(id);let P=JSON.parse(localStorage.getItem('sm-posts')||'[]');
function save(){localStorage.setItem('sm-posts',JSON.stringify(P));}
function render(){const f=$('filter').value;const rows=P.filter(p=>!f||p.plat===f).sort((a,b)=>a.date.localeCompare(b.date));
 $('list').innerHTML=rows.length?rows.map(p=>{const i=P.indexOf(p);return `<div class="item"><span class="tag">${p.plat}</span><span class="tag">${p.status}</span><b>${p.date}</b><br>${p.content}<br><button class="ghost" onclick="cycle(${i})">Next status</button><button class="ghost" onclick="P.splice(${i},1);save();render()">Remove</button></div>`;}).join(''):'<p>No posts planned yet.</p>';}
function cycle(i){const S=['Idea','Draft','Scheduled','Posted'];P[i].status=S[(S.indexOf(P[i].status)+1)%4];save();render();}
function addPost(){if(!$('date').value||!$('content').value.trim())return alert('Date and content required.');
 P.push({date:$('date').value,plat:$('plat').value,status:$('status').value,content:$('content').value.trim()});save();render();}
function exportJSON(){const a=document.createElement('a');a.href='data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(P,null,2));a.download='social-calendar.json';a.click();}
$('filter').addEventListener('input',render);render();
