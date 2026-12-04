'use strict';
const key='study-lab-20-v1';
const clean=()=>({version:1,day:1,subject:0,date:'2026-12-24',done:{},wrong:{},notes:{},attempted:0,correct:0});
function sanitize(x){
  const y=clean();if(!x||x.version!==1)throw Error('not study backup');
  y.day=Math.max(1,Math.min(20,Number.parseInt(x.day)||1));y.subject=Math.max(0,Math.min(2,Number.parseInt(x.subject)||0));
  if(typeof x.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x.date)&&Number.isFinite(new Date(x.date).getTime()))y.date=x.date;
  for(const name of ['done','notes'])for(const [k,v] of Object.entries(x[name]||{}))if(/^(?:[1-9]|1\d|20)-[0-2]$/.test(k)){if(name==='done'&&v===true)y.done[k]=true;if(name==='notes'&&typeof v==='string')y.notes[k]=v.slice(0,1200);}
  for(const [k,v] of Object.entries(x.wrong||{}))if(/^\d+$/.test(k)&&Number(k)<quiz.length&&v===true)y.wrong[k]=true;
  y.attempted=Math.max(0,Number.parseInt(x.attempted)||0);y.correct=Math.min(y.attempted,Math.max(0,Number.parseInt(x.correct)||0));return y;
}
let state=clean();try{const x=localStorage.getItem(key);if(x)state=sanitize(JSON.parse(x));}catch{}
const $=id=>document.getElementById(id), view=$('view');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const save=()=>{try{localStorage.setItem(key,JSON.stringify(state));}catch{toast('此浏览器未能保存，请使用进度备份。');}};
let toastTimer;
function toast(msg){$('toast').textContent=msg;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,3200);}
const tabs=['plan','learn','quiz','resources'];
const tab=()=>tabs.includes(location.hash.slice(1))?location.hash.slice(1):'plan';
let mode='all', questionIndex=0, answered=null, sessionIds=null, sessionHits=0, mockResults=false;
let tLeft=25*60,tEnd=null, timerPreset=25;
function showTimer(){
 const sec=tEnd?Math.max(0,Math.ceil((tEnd-Date.now())/1000)):tLeft;
 if(tEnd&&sec===0){tEnd=null;tLeft=0;toast('计时结束，先合上书回忆一遍。');}
 const node=$('time');if(node)node.textContent=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');
 const start=$('timer-start');if(start)start.textContent=tEnd?'暂停':sec?'开始／继续':'重新开始';
}
setInterval(showTimer,500);
function setDate(){
  $('exam-date').value=state.date;
  const z=Date.now()+8*3600000, t=new Date(z).toISOString().slice(0,10);
  $('remaining').textContent=Math.max(0,Math.round((new Date(state.date)-new Date(t))/86400000));
}
const courseBar=()=>'<div class="coursebar" role="group" aria-label="选科目">'+courses.map((c,i)=>'<button type="button" data-course="'+i+'" aria-pressed="'+(i===state.subject)+'" style="--accent:'+c.color+'">'+c.name+'</button>').join('')+'</div>';
const navigation=()=>'<div class="tools"><button type="button" data-day="'+(state.day-1)+'" '+(state.day===1?'disabled':'')+'>上一天</button><button type="button" data-day="'+(state.day+1)+'" '+(state.day===20?'disabled':'')+'>下一天</button></div>';
const link=(label,url)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(label)+'</a>';
const dateLabel=d=>{
 const dt=new Date(state.date+'T12:00:00Z');dt.setUTCDate(dt.getUTCDate()-(21-d));return Number.isNaN(+dt)?'':' · '+(dt.getUTCMonth()+1)+' 月 '+dt.getUTCDate()+' 日';
};
function currentLesson(){
 const c=state.subject, d=state.day;
 if(d<=15)return lessons[c][d-1];
 const pattern=drillPatterns[d===16?0:d===17||d===19?1:d===18?2:3];
 return [pattern[0],pattern[c+1],'闭卷回忆 → 做题 → 打开答案 → 记录错因。','外校真题只挑已学主题，不把它当你的老师划的范围。'];
}
function renderPlan(){
 const done=Object.values(state.done).filter(Boolean).length, d=state.day, day=schedule[d-1];
 return '<div class="split"><aside class="sidebar"><section class="panel"><div class="section-label">进度面板</div><h2>'+done+' <small class="muted">/ 60 项</small></h2><progress value="'+done+'" max="60" aria-label="完成科目任务"></progress><div class="days" aria-label="选择复习天数">'+schedule.map((_,i)=>'<button type="button" data-day="'+(i+1)+'" class="day '+(i+1===d?'active':'')+' '+(courses.every((_,c)=>state.done[(i+1)+'-'+c])?'done':'')+'" aria-label="第 '+(i+1)+' 天" aria-pressed="'+(i+1===d)+'">'+String(i+1).padStart(2,'0')+'</button>').join('')+'</div><p class="small muted">D1–6 打底 · D7–14 主干 · D15–20 真题与错因</p></section><section class="panel"><div class="section-label">专注钟</div><span id="time" class="time">25:00</span><div class="tools"><button id="timer-start" type="button">开始</button><button id="timer-reset" type="button">重置</button></div><label for="timer-length">时长</label> <select id="timer-length"><option value="25" '+(timerPreset===25?'selected':'')+'>25 分</option><option value="45" '+(timerPreset===45?'selected':'')+'>45 分</option><option value="60" '+(timerPreset===60?'selected':'')+'>60 分</option></select></section></aside><section class="panel"><div class="subhead"><span class="section-label">DAY '+String(d).padStart(2,'0')+dateLabel(d)+'</span><span class="pill">基础安排 · 可按考纲增补</span></div><h2>'+day[0]+'</h2><div class="flow"><div><strong>每科 15 分</strong>读本日分节讲解，标出不懂处</div><div><strong>每科 10 分</strong>合上书，复述或画图</div><div><strong>每科 20 分</strong>做题并核对公式条件</div></div><p class="muted small">最后留 20 分钟整理错题。时间少时，每科先做 20 分钟，再补最先考的一科。</p>'+courses.map((c,i)=>'<article class="task" style="--accent:'+c.color+'"><div><span class="small muted">'+c.name+'</span><h3>'+day[i+1]+'</h3></div><button type="button" data-lesson="'+i+'">进入本日课程</button><label><input type="checkbox" data-done="'+i+'" '+(state.done[d+'-'+i]?'checked':'')+'>完成</label></article>').join('')+navigation()+'</section></div>';
}
function intensiveMarkup(c,d){
 if(d!==1)return '<p class="coverage-note"><strong>本站深度：</strong>本日保留现有讲解，不等于这部分教材已逐页核对。</p>';
 return '<section class="deep-list"><h3>第一天 · 5 节入门课</h3><p class="small muted">先读懂每一节，再做一次闭卷自测。这是原创教学，不是课本原文。</p>'+intensive[c].map(([t,i,f,e,q,a],k)=>'<article class="mini"><h4><span>'+String(k+1).padStart(2,'0')+'</span> '+esc(t)+'</h4><p>'+esc(i)+'</p><p class="mini-formula"><strong>公式／条件</strong> '+esc(f)+'</p><p><strong>例题：</strong>'+esc(e)+'</p><details><summary>闭卷自测：'+esc(q)+'</summary><p><strong>参考答案：</strong>'+esc(a)+'</p></details></article>').join('')+'</section>';
}
function coverageGrid(){
 const refs=['§1.1 起页 1、§1.2 起页 4、§6.1.3 起页 158；仅核目录。','目录与试读入口已找到；未核对连续原页。','指定中文第 2 版书目已核；英文原版不代替中文版页码。'];
 return '<section class="panel coverage"><span class="section-label">覆盖记录</span><h2>版本、目录和原页分开核对</h2><p>三科第一天各有 5 节原创详讲，其他天保留现有内容；尚未取得三本指定版全文。</p><div class="shelf">'+courses.map((c,j)=>'<article class="panel cardtop" style="--accent:'+c.color+'"><h3>'+esc(c.name)+'</h3><p>'+esc(refs[j])+'</p><p class="pill">原页精读：待取得教材</p></article>').join('')+'</div></section>';
}
function renderLearn(){
 const c=courses[state.subject], d=state.day, lesson=currentLesson(), note=state.notes[d+'-'+state.subject]||'';
 return '<section class="panel"><div class="subhead"><span class="section-label">DAY '+d+dateLabel(d)+' · 从零听课</span><span class="pill">按教材目录编写的原创讲解</span></div>'+courseBar()+navigation()+'<h2>'+schedule[d-1][state.subject+1]+'</h2><p class="small muted">'+esc(c.book)+' · '+esc(c.ref)+'</p><article class="callout"><h3>'+esc(lesson[0])+'</h3><p>'+esc(lesson[1])+'</p><p class="formula">'+esc(lesson[2])+'</p></article>'+deepMarkup(state.subject,d)+intensiveMarkup(state.subject,d)+bookFigure()+'<details><summary>我来闭卷说一遍</summary><p>先用一句话解释它，再说公式什么时候能用、什么时候不能用。接着看下面的提醒。</p><p><strong>常见坑：</strong>'+esc(lesson[3])+'</p></details><label for="note">我的复述或卡点（自动保存）</label><textarea id="note" rows="3" maxlength="1200" placeholder="先不看书，用自己的话写两三句。">'+esc(note)+'</textarea><div class="tools"><button class="primary" type="button" data-practice>做这门课的题</button><button type="button" data-ask>带着这个知识点去提问</button></div></section>';
}
function ids(){return sessionIds||quiz.flatMap((q,i)=>mode==='wrong'&&!state.wrong[i]||courses.some(c=>c.id===mode)&&q[0]!==mode?[]:[i]);}
function resetQuiz(m){mode=m;questionIndex=0;answered=null;sessionIds=null;sessionHits=0;mockResults=false;}
function renderQuiz(){
 const all=ids(), ws=Object.keys(state.wrong).length, id=all[Math.min(questionIndex,Math.max(0,all.length-1))], q=quiz[id];
 let body;
 if(mockResults){
  body='<h2>小测结束</h2><p>答对 <strong>'+sessionHits+' / '+sessionIds.length+'</strong>。已自动保留错题。</p><button class="primary" type="button" data-filter="wrong">去重做错题</button>';
 } else if(!q){
  body='<h2>暂时没有这一组题</h2><p>答错的题会自动加入错题本。</p>';
 } else {
  const c=courses.find(c=>c.id===q[0]);const permutation=id%3===0?[2,0,1]:id%3===1?[1,2,0]:[0,1,2];
  body='<div class="subhead"><span class="pill">'+c.name+' · 原创练习</span><span>'+String(questionIndex+1)+' / '+all.length+'</span></div><h2>'+esc(q[1])+'</h2><div class="choices">'+permutation.map((x,j)=>'<button type="button" data-answer="'+x+'" '+(answered!==null?'disabled':'')+' class="'+(answered===null?'':x===q[3]?'right':x===answered?'wrong':'')+'">'+['A','B','C'][j]+'. '+esc(q[2][x])+'</button>').join('')+'</div>'+(answered!==null?'<div class="callout"><strong class="'+(q[3]===answered?'good':'bad')+'">'+(q[3]===answered?'答对了':'再看一步')+'</strong><p>'+esc(q[4])+'</p></div>':'')+'<div class="tools"><button type="button" data-next '+(answered===null?'disabled':'')+' class="primary">'+(questionIndex+1>=all.length?(sessionIds?'交卷':'回到第一题'):'下一题')+'</button><button type="button" data-ask>问这道题</button></div>';
 }
 return '<section class="panel"><div class="subhead"><span class="section-label">做题与错题</span><span class="pill">累计 '+state.correct+'/'+state.attempted+' 正确 · 错题 '+ws+' 道</span></div><div class="tools">'+[['all','全部'],['s','半导体'],['c','通信'],['a','模拟 IC'],['wrong','错题本']].map(([k,l])=>'<button type="button" data-filter="'+k+'" aria-pressed="'+(!sessionIds&&k===mode)+'">'+l+'</button>').join('')+'<button type="button" data-mock>三科混合小测 · 9 题</button></div>'+body+'</section>';
}
function renderResources(){
 return coverageGrid()+'<section class="panel"><span class="section-label">原始来源与版本</span><h2>先分清教材、公开真题和原创题</h2><p>已核对三个 ISBN。未取得指定版本全文，本版没有逐页覆盖教材。外校公开试题不代表你本校的考题和范围，题库标签也不等于真题。</p><div class="shelf">'+courses.map(c=>'<article class="panel cardtop" style="--accent:'+c.color+'"><h3>'+c.name+'</h3><p>'+link(c.book,c.url)+'</p><p class="small muted">ISBN '+c.isbn+' · '+esc(c.ref)+'</p>'+c.papers.map(([n,u,t])=>'<div class="resource" style="--accent:'+c.color+'"><p>'+link(n,u)+'</p><p class="small muted">'+esc(t)+'</p></div>').join('')+'</article>').join('')+'<article class="panel"><h3>怎么练才不浪费真题</h3><p>先选学过的一类题，45 分钟闭卷做；计时结束再对照卷源或参考答案。写下三类错因：不会模型、不会算、审题失误。</p><p>拿到本校卷、合法教材或老师范围后，用对话发过来，我可以按页和题型继续补。</p></article></div></section>';
}
function render(){
 const t=tab();
 for(const link of document.querySelectorAll('[data-tab]')){if(link.dataset.tab===t)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');}
 view.innerHTML=({plan:renderPlan,learn:renderLearn,quiz:renderQuiz,resources:renderResources}[t])();setDate();showTimer();
}
function move(t){if(tab()===t)render();else location.hash=t;}
let context='';
let localPic='', localPicKey='';
function clearPicture(){if(localPic)URL.revokeObjectURL(localPic);localPic='';localPicKey='';}
function currentKey(){return state.day+'-'+state.subject;}
function bookFigure(){
 const pagePointer=state.subject===0?({
  1:'第 4 页起：§1.2.1 原子的能级和晶体的能带；第 10 页起：§1.2.3 导体、半导体、绝缘体的能带。',
  6:'第 158 页起：§6.1.3 PN 结能带图。'
 })[state.day]:null;
 const pointer=pagePointer?'<p class="small"><strong>刘恩科《半导体物理学》第 8 版：</strong>'+pagePointer+' 这是小节起页，具体图号请以课本为准。 '+link('核对教材目录','https://www.aijiaocai.com/textbook/details?textbook_id=4928703')+'</p>':'';
 return '<details'+(localPic&&localPicKey===currentKey()?' open':'')+'><summary>本机对照课本图</summary>'+pointer+'<p class="small muted">选你手上的课本图片，对着上面的讲解读图。只在当前标签页显示，不上传，也不会放到公开网页上。关闭页面后不会保留。</p><label for="book-image">从本机选择 JPG、PNG 或 WebP</label><input id="book-image" type="file" accept="image/jpeg,image/png,image/webp"><div id="book-preview">'+(localPic&&localPicKey===currentKey()?'<img class="book-photo" alt="我选的课本图，仅本机可见" src="'+localPic+'"><button type="button" data-remove-pic>移除本机图片</button>':'')+'</div></details>';
}

function ask(q=''){
 const c=courses[state.subject],d=state.day,note=state.notes[d+'-'+state.subject]||'';
 const qid=ids()[questionIndex];
 const asked=tab()==='quiz'&&quiz[qid]?quiz[qid]:null;
 context='我在用「三科冲刺」复习。第 '+d+' 天｜'+(asked?courses.find(x=>x.id===asked[0]).name:c.name)+'｜'+(asked?asked[1]:schedule[d-1][state.subject+1])+'。'+(note?'我的理解：'+note+'。':'');
 $('question').value=q;$('copy-result').textContent='';if(!$('ask-dialog').open)$('ask-dialog').showModal();
}
$('open-ask').onclick=()=>ask();
$('ask-dialog').addEventListener('click',e=>{if(e.target.closest('[data-close]'))$('ask-dialog').close();});
$('copy-ask').onclick=async()=>{const q=$('question'),v=q.value.trim();if(!v){$('copy-result').textContent='先写下你卡在哪一步。';q.focus();return;}const msg=context+' 我的问题：'+v+'。请用通俗的比喻和一道例题解释。';try{await navigator.clipboard.writeText(msg);$('copy-result').textContent='已复制。打开对话后粘贴发送。';}catch{q.value=msg;q.focus();q.select();$('copy-result').textContent='浏览器不允许自动复制，请长按手动复制。';}};
view.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;let follow=null;
 if(d.day){state.day=Number(d.day);save();render();follow='[data-day="'+state.day+'"][aria-pressed=true]';}
 if(d.course){state.subject=Number(d.course);save();render();follow='[data-course="'+state.subject+'"]';}
 if(d.lesson){state.subject=Number(d.lesson);save();move('learn');}
 if('practice'in d){resetQuiz(courses[state.subject].id);move('quiz');}
 if('ask'in d)ask();
 if('removePic'in d){clearPicture();render();}
 if(d.filter){resetQuiz(d.filter);render();follow='[data-filter="'+d.filter+'"]';}
 if('mock'in d){resetQuiz('all');sessionIds=[0,3,5,9,12,14,18,21,22];render();}
 if(d.answer!==undefined&&answered===null){const idx=ids()[questionIndex];const q=quiz[idx];answered=Number(d.answer);state.attempted++;if(answered===q[3]){state.correct++;if(sessionIds)sessionHits++;if(mode!=='wrong')delete state.wrong[idx];}else state.wrong[idx]=true;save();render();if(mode==='wrong'&&answered===q[3]){const bar=view.querySelector('.callout');const btn=document.createElement('button');btn.type='button';btn.textContent='已掌握，移出错题';btn.dataset.mastered=String(idx);bar.append(btn);}}
 if(d.mastered!==undefined){delete state.wrong[d.mastered];questionIndex=Math.min(questionIndex,Math.max(0,ids().length-1));answered=null;save();render();toast('已移出错题本');}
 if('next'in d){if(sessionIds&&questionIndex>=sessionIds.length-1)mockResults=true;else questionIndex=(questionIndex+1)%ids().length;answered=null;render();view.querySelector('h2')?.scrollIntoView({block:'nearest'});}
 if(b.id==='timer-start'){if(tEnd){tLeft=Math.max(0,Math.ceil((tEnd-Date.now())/1000));tEnd=null;}else{if(!tLeft)tLeft=timerPreset*60;tEnd=Date.now()+tLeft*1000;}showTimer();}
 if(b.id==='timer-reset'){tLeft=timerPreset*60;tEnd=null;showTimer();}
 if(follow)view.querySelector(follow)?.focus({preventScroll:true});
});
view.addEventListener('change',e=>{const x=e.target;if(x.id==='book-image'){const f=x.files[0];if(!f)return;if(!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>16*1024*1024){toast('请选择 16 MB 以内的 JPG、PNG 或 WebP。');x.value='';return;}clearPicture();localPic=URL.createObjectURL(f);localPicKey=currentKey();render();return;}if(x.dataset.done!==undefined){const k=state.day+'-'+x.dataset.done;if(x.checked)state.done[k]=true;else delete state.done[k];save();render();view.querySelector('[data-done="'+x.dataset.done+'"]')?.focus({preventScroll:true});}
 if(x.id==='timer-length'){timerPreset=Number(x.value);tLeft=timerPreset*60;tEnd=null;showTimer();}});
view.addEventListener('input',e=>{if(e.target.id==='note'){state.notes[state.day+'-'+state.subject]=e.target.value;save();}});
$('exam-date').onchange=e=>{if(e.target.value){state.date=e.target.value;save();render();}};
$('backup').onclick=()=>{const b=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}), u=URL.createObjectURL(b), a=document.createElement('a');a.href=u;a.download='三科冲刺-复习进度.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);toast('已生成进度备份');};
$('restore').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{if(f.size>150000)throw Error();const candidate=sanitize(JSON.parse(await f.text()));if(!confirm('导入将替换这个浏览器里的复习进度，确认吗？'))return;state=candidate;resetQuiz('all');save();render();toast('已导入进度');}catch{toast('无法导入，请选择本复习站导出的 JSON。');}finally{e.target.value='';}};
window.addEventListener('hashchange',render);render();
