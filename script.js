var COURSES=[
{id:'html',title:'HTML Foundations',cat:'Web Development',desc:'Build the structure of web pages with semantic tags.',lessons:['Tags and elements','Links and images','Forms and inputs','Semantic layout']},
{id:'css',title:'CSS Styling Basics',cat:'Web Development',desc:'Colors, spacing, flexbox and responsive design.',lessons:['Selectors','Box model','Flexbox','Media queries']},
{id:'js',title:'JavaScript Essentials',cat:'Programming',desc:'Variables, functions, DOM and events.',lessons:['Variables and types','Functions','Arrays and objects','DOM events']},
{id:'py',title:'Python for Beginners',cat:'Programming',desc:'First steps in Python with small programs.',lessons:['Print and input','Loops','Functions','Lists and dicts']},
{id:'math',title:'Maths Revision',cat:'School',desc:'Algebra, geometry and trigonometry refreshers.',lessons:['Linear equations','Triangles','Trigonometry basics','Word problems']},
{id:'eng',title:'English Communication',cat:'School',desc:'Speaking and writing with confidence.',lessons:['Daily vocabulary','Sentence structure','Email writing','Presentation skills']}];
var KEY='learning_homepage_v1',state;
try{state=JSON.parse(localStorage.getItem(KEY))||null}catch(e){state=null}
if(!state||!state.done)state={done:{},streak:0,lastDay:'',todayCount:0,todayDate:''};
function todayStr(){return new Date().toDateString()}
function save(){localStorage.setItem(KEY,JSON.stringify(state))}
function checkDay(){var t=todayStr();
if(state.todayDate!==t){state.todayDate=t;state.todayCount=0;}
var yesterday=new Date(Date.now()-86400000).toDateString();
if(state.lastDay&&state.lastDay!==t&&state.lastDay!==yesterday)state.streak=0;}
function totals(){var total=0,done=0;COURSES.forEach(function(c){c.lessons.forEach(function(l,i){total++;if(state.done[c.id+':'+i])done++;})});return{total:total,done:done}}
function renderStats(){checkDay();var t=totals(),pct=t.total?Math.round(t.done/t.total*100):0;
document.getElementById('overall').textContent=pct+'%';
document.getElementById('overallBar').style.width=pct+'%';
document.getElementById('overallText').textContent=t.done+' of '+t.total+' lessons complete';
document.getElementById('streak').textContent=state.streak+(state.streak===1?' day':' days');
document.getElementById('goalText').textContent=Math.min(state.todayCount,3)+' / 3 lessons';
document.getElementById('goalBar').style.width=Math.min(100,state.todayCount/3*100)+'%';}
function render(){var q=document.getElementById('search').value.trim().toLowerCase(),cat=document.getElementById('filter').value;
var grid=document.getElementById('grid');grid.innerHTML='';var shown=0;
COURSES.forEach(function(c){if(cat&&c.cat!==cat)return;
var hay=(c.title+' '+c.cat+' '+c.desc+' '+c.lessons.join(' ')).toLowerCase();
if(q&&hay.indexOf(q)<0)return;shown++;
var doneCount=c.lessons.filter(function(l,i){return state.done[c.id+':'+i]}).length;
var pct=Math.round(doneCount/c.lessons.length*100);
var card=document.createElement('article');card.className='card';
card.innerHTML='<span class="cat">'+c.cat+'</span><h3>'+c.title+'</h3><p>'+c.desc+'</p><div class="bar"><i style="width:'+pct+'%"></i></div><p class="pct">'+pct+'% complete ('+doneCount+'/'+c.lessons.length+')</p>';
c.lessons.forEach(function(l,i){var key=c.id+':'+i;var row=document.createElement('label');row.className='lesson';
var cb=document.createElement('input');cb.type='checkbox';cb.checked=!!state.done[key];
var span=document.createElement('span');span.textContent=l;if(cb.checked)span.className='done';
cb.onchange=function(){checkDay();
if(cb.checked){state.done[key]=true;state.todayCount++;
if(state.lastDay!==todayStr()){var y=new Date(Date.now()-86400000).toDateString();
state.streak=(state.lastDay===y)?state.streak+1:1;state.lastDay=todayStr();}}
else{delete state.done[key];state.todayCount=Math.max(0,state.todayCount-1);}
save();render();renderStats();};
row.appendChild(cb);row.appendChild(span);card.appendChild(row);});
grid.appendChild(card);});
document.getElementById('empty').textContent=shown?'':'No courses match your search. Try a different word or category.';}
var cats=[];COURSES.forEach(function(c){if(cats.indexOf(c.cat)<0)cats.push(c.cat)});
cats.forEach(function(c){var o=document.createElement('option');o.value=c;o.textContent=c;document.getElementById('filter').appendChild(o);});
document.getElementById('search').addEventListener('input',render);
document.getElementById('filter').addEventListener('change',render);
document.getElementById('resetBtn').onclick=function(){if(confirm('Reset all learning progress?')){state={done:{},streak:0,lastDay:'',todayCount:0,todayDate:todayStr()};save();render();renderStats();}};
checkDay();save();render();renderStats();
