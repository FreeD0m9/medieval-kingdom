const state={wood:120,stone:80,gold:150,people:8,guards:2,day:1,enemy:100,built:0};
const $=id=>document.getElementById(id);
function render(){['wood','stone','gold','people','guards'].forEach(k=>$(k).textContent=state[k]);$('day').textContent='День '+state.day;$('enemy').style.opacity=state.enemy>0?1:0}
function toast(s){const t=$('toast');t.textContent=s;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1700)}
document.querySelectorAll('[data-action]').forEach(b=>b.onclick=()=>{let a=b.dataset.action;if(a==='wood'){state.wood+=15;toast('+15 дерева')}if(a==='stone'){state.stone+=12;toast('+12 камня')}if(a==='gold'){state.gold+=20;toast('+20 золота')}if(a==='train'){if(state.gold>=35){state.gold-=35;state.guards++;toast('Новый страж нанят')}else toast('Недостаточно золота')}render();save()});
const costs={house:[40,20,0,'🏠','Дом'],farm:[50,10,0,'🌾','Ферма'],tower:[60,50,0,'🗼','Башня'],wall:[20,30,0,'🧱','Стена']};
document.querySelectorAll('[data-build]').forEach(b=>b.onclick=()=>{let c=costs[b.dataset.build];if(state.wood<c[0]||state.stone<c[1])return toast('Недостаточно ресурсов');state.wood-=c[0];state.stone-=c[1];state.built++;let el=document.createElement('div');el.className='built-item';el.style.left=(8+(state.built*17)%78)+'%';el.style.top=(10+(state.built*23)%70)+'%';el.innerHTML=c[3]+'<small>'+c[4]+'</small>';$('built').append(el);if(b.dataset.build==='house')state.people++;toast(c[4]+' построен!');render();save()});
$('attack').onclick=()=>{if(state.guards<1)return toast('Нужны стражники');state.enemy=Math.max(0,state.enemy-state.guards*18);state.guards=Math.max(0,state.guards-1);if(state.enemy===0){state.gold+=100;state.day++;toast('Победа! +100 золота')}else toast('Враг получил урон');render();save()};
$('questBtn').onclick=()=>toast('Задание: постройте ферму и наймите стража');
$('mapBtn').onclick=()=>toast('Новые земли откроются после победы над врагом');
$('armyBtn').onclick=()=>toast('Стражников: '+state.guards+' · Нанимайте их за золото');
$('settingsBtn').onclick=()=>toast('Прогресс сохраняется автоматически');
function save(){try{localStorage.setItem('mk-save',JSON.stringify(state))}catch(e){}}
try{let s=JSON.parse(localStorage.getItem('mk-save'));if(s)Object.assign(state,s)}catch(e){}
render();setInterval(()=>{state.day++;state.gold+=5;render();save()},60000);
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));