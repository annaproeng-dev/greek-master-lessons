const n=Number(document.body.dataset.lesson),animals=[['🐶','ο σκύλος','собака'],['🐱','η γάτα','кошка'],['🐷','το γουρουνάκι','свинка'],['🦜','ο παπαγάλος','попугай'],['🐭','το ποντικάκι','мышка']];
const lessons={3:{title:'Знакомимся с животными',subtitle:'Пять новых слов: слушай, запоминай и играй.',cards:animals, tasks:[{kind:'picture',q:'Послушай и выбери животное',answer:0},{kind:'picture',q:'Кто это? Послушай и выбери картинку',answer:3},{kind:'match',q:'Соедини картинки и слова',ids:[0,1,2]},{kind:'number',q:'Подбери номер к животному',ids:[2,3,4]}]},4:{title:'У меня есть питомец',subtitle:'Учимся говорить о себе и спрашивать собеседника.',cards:[['🙋','Έχω έναν σκύλο.','У меня есть собака.'],['🐱','Έχω μια γάτα.','У меня есть кошка.'],['💬','Έχεις έναν παπαγάλο;','У тебя есть попугай?'],['🐭','Έχω ένα ποντικάκι.','У меня есть мышка.'],['💡','έχω / έχεις','у меня есть / у тебя есть']],tasks:[{kind:'missing',q:'Послушай и вставь слово',phrase:'Έχω μια γάτα.',display:'Έχω ___ γάτα.',answer:'μια',choices:['μια','έχεις','έχει']},{kind:'order',q:'Составь предложение: «У меня есть собака»',answer:['Έχω','έναν','σκύλο.'],choices:['σκύλο.','Έχω','έναν'],audio:'Έχω έναν σκύλο.'},{kind:'picture',q:'Послушай и выбери животное',answer:1},{kind:'sort',q:'Распредели по группам',groups:['У меня есть','У тебя есть'],items:[['Έχω μια γάτα.',0],['Έχεις έναν σκύλο;',1],['Έχω έναν παπαγάλο.',0],['Έχεις ένα ποντικάκι;',1]]}]},5:{title:'У него и у неё есть',subtitle:'Говорим о других и соединяем знакомые фразы.',cards:[['👨','Αυτός έχει έναν σκύλο.','У него есть собака.'],['👩','Αυτή έχει μια γάτα.','У неё есть кошка.'],['🐷','Αυτός έχει ένα γουρουνάκι.','У него есть свинка.'],['🦜','Αυτή έχει έναν παπαγάλο.','У неё есть попугай.'],['💡','αυτός / αυτή έχει','у него есть / у неё есть']],tasks:[{kind:'missing',q:'Послушай и вставь слово',phrase:'Αυτή έχει μια γάτα.',display:'Αυτή ___ μια γάτα.',answer:'έχει',choices:['έχει','έχω','έχεις']},{kind:'order',q:'Составь предложение: «У него есть собака»',answer:['Αυτός','έχει','έναν','σκύλο.'],choices:['έναν','σκύλο.','Αυτός','έχει'],audio:'Αυτός έχει έναν σκύλο.'},{kind:'sort',q:'Кто это говорит? Распредели фразы',groups:['У него есть','У неё есть'],items:[['Αυτός έχει έναν σκύλο.',0],['Αυτή έχει μια γάτα.',1],['Αυτός έχει ένα ποντικάκι.',0],['Αυτή έχει έναν παπαγάλο.',1]]},{kind:'match',q:'Соедини картинки и слова',ids:[0,3,4]}]}};
const nextPage = n===5?'review-01.html':n===10?'review-02.html':n===105?'lesson-06.html':n===110?'index.html':'lesson-'+String(n+1).padStart(2,'0')+'.html';
const data=lessons[n] ?? window.courseModules[n],root=document.querySelector('#app');let stage='card',card=0,task=0,selected=[],picked=null,matched=[],solved=false;
const win=new Audio('../assets/olympus/sounds/nike-victory.wav');win.volume=.3;function play(t){if(!('speechSynthesis'in window)){alert('Озвучка недоступна в этом браузере');return}speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(t);u.lang='el-GR';u.rate=.8;speechSynthesis.speak(u)}function button(label,fn,cls=''){let b=document.createElement('button');b.textContent=label;if(/[\u0370-\u03ff]/u.test(label))b.lang='el';b.className=cls;b.onclick=fn;return b}function good(){solved=true;answerHint.clear();document.querySelector('#feedback').textContent='Верно! Отлично получается ✨';win.currentTime=0;win.play().catch(()=>{})}let answerHint;function layout(body){root.innerHTML=`<header><a href="index.html">← Все темы</a><span>${n>100?'ПОВТОРЕНИЕ':'УРОК '+n}</span></header><div class="tag">ГРЕЧЕСКИЙ С НУЛЯ</div><h1>${data.title}</h1><p class="sub">${data.subtitle}</p>${body}`}
const professionPortraits = {
  'Είμαι γιατρός.':[29,34], 'Είμαι δάσκαλος.':[438,34], 'Είμαι δασκάλα.':[842,34],
  'Είμαι μηχανικός.':[27,438], 'Είμαι μάγειρας.':[436,438], 'Είμαι οδηγός.':[842,438],
  'Είμαι γραμματέας.':[26,843], 'Είμαι πωλητής.':[435,843], 'Είμαι πωλήτρια.':[842,843]
};
function professionPicture(phrase) {
  const offset = professionPortraits[phrase];
  if (!offset) return "";
  const [x,y] = offset.map(value => -value * .22);
  return `<span aria-hidden="true" style="display:inline-block;width:82px;height:82px;border-radius:16px;background:url('art/professions.jpg') ${x}px ${y}px / 274.12px 277.86px no-repeat"></span>`;
}
function showCard(){stage='card';const c=data.cards[card];layout(`<div class="progress"><span style="width:${(card+1)/data.cards.length*100}%"></span></div><div class="count">Карточка ${card+1} из ${data.cards.length}</div><div class="card"><button id="listen" class="listen">🔊 Слушать</button><div class="pic">${c[0]}</div><div class="greek" lang="el">${c[1]}</div><button id="flip" class="link">Показать перевод</button><div id="tr" class="translation" hidden>${c[2]}</div></div><div class="actions"><button id="back">← Назад</button><button id="next" class="primary">${card===data.cards.length-1?'К упражнениям →':'Далее →'}</button></div><div class="tip">${c[3] ?? (n===3?'Сначала послушай слово, затем открой перевод.':'Греческие слова меняются в предложении: пока просто запоминай фразу целиком.')}</div>`);document.querySelector('#listen').onclick=()=>play(c[1]);document.querySelector('#flip').onclick=()=>{let tr=document.querySelector('#tr');tr.hidden=!tr.hidden;document.querySelector('#flip').textContent=tr.hidden?'Показать перевод':'Скрыть перевод'};document.querySelector('#back').disabled=card===0;document.querySelector('#back').onclick=()=>{card--;showCard()};document.querySelector('#next').onclick=()=>{if(card<data.cards.length-1){card++;showCard()}else{task=0;showTask()}}}
function showTask(){stage='task';selected=[];picked=null;matched=[];solved=false;if(task>=data.tasks.length){layout(`<div class="box"><div class="pic">🏆</div><h2>Урок пройден!</h2><p>Ты познакомилась с новыми словами и потренировалась.</p><div class="actions"><button id="repeat">Повторить урок</button><a class="primary alink" href="${nextPage}">${n===110?'Все модули →':n===5||n===10?'К повторению →':n===105?'К модулю 2 →':'Следующий урок →'}</a></div></div>`);document.querySelector('#repeat').onclick=()=>{card=0;task=0;startLesson()};return}let t=data.tasks[task];layout(`<div class="box"><div class="count">ПРАКТИКА · ${task+1} / ${data.tasks.length}</div><div class="progress"><span style="width:${task/data.tasks.length*100}%"></span></div><h2>${t.q}</h2><div id="content"></div><p id="feedback" class="feedback" aria-live="polite"></p><div class="actions"><button id="prevTask">← Назад</button><button id="nextTask" class="primary">Дальше →</button></div></div>`);let content=document.querySelector('#content');
answerHint = createAnswerHint(document.querySelector('#feedback'), play);
const error = () => {
  const answer = t.kind==='sort' ? t.items[picked][0]
    : t.kind==='pairs' ? t.pairs[picked][1]
    : ['picture','number','match'].includes(t.kind) ? animals[t.kind==='picture'?t.answer:picked][1]
    : t.kind==='order' ? t.audio
    : t.answer instanceof Array ? t.answer.join(' ')
    : t.kind==='visual' ? t.phrase : t.answer;
  answerHint.wrong(answer);
};
document.querySelector('#nextTask').onclick=()=>{if('speechSynthesis' in window) speechSynthesis.cancel();task++;showTask()};
const previous = document.querySelector('#prevTask');
previous.disabled = task===0 && data.cards.length===0;
previous.onclick = () => {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  if (task>0) {
    task--;
    showTask();
  } else {
    card=data.cards.length-1;
    showCard();
  }
};

if(t.kind==='write'){
  const prompt=document.createElement('p');
  prompt.lang='el';
  prompt.textContent=t.display;
  const form=document.createElement('form');
  const input=document.createElement('input');
  input.lang='el';
  input.placeholder='Цвет по-гречески';
  input.setAttribute('aria-label','Цвет по-гречески');
  input.autocomplete='off';
  input.spellcheck=false;
  input.style.cssText='max-width:100%;padding:12px;font:inherit;border:1px solid #cfe0ee;border-radius:12px';
  const check=button('Проверить',null,'primary');
  check.type='submit';
  form.className='choices';
  form.append(input,check);
  form.onsubmit=(event)=>{
    event.preventDefault();
    if(solved)return;
    const normalize=(text)=>text.trim().toLowerCase().normalize('NFD').replace(/\p{M}/gu,'');
    if(normalize(input.value)!==normalize(t.answer)){
      if(input.value.trim())error();
      input.focus();
      return;
    }
    prompt.textContent=t.display.replace('___',t.answer);
    input.value=t.answer;
    input.disabled=true;
    check.disabled=true;
    good();
  };
  content.append(prompt,form);
}
if(t.kind==='visual'){
  content.append(button('🔊 Слушать',()=>play(t.phrase)));
  const grid=document.createElement('div');
  grid.className='choices';
  t.choices.forEach((label,i)=>{
    const choice=button(label,()=>{
      if(solved)return;
      if(i!==t.answer){error();return}
      choice.classList.add('correct');
      good();
    });
    grid.append(choice);
  });
  content.append(grid);
}
if(t.kind==='say'){
  const sample=document.createElement('p');
  sample.lang='el';
  sample.hidden=true;
  sample.textContent=t.phrase;
  const audio=button('🔊 Слушать образец',()=>play(t.phrase));
  audio.hidden=true;
  const reveal=button('Показать образец',()=>{
    sample.hidden=false;
    audio.hidden=false;
    reveal.hidden=true;
    
  });
  content.append('Скажи фразу вслух, затем сравни с образцом.',sample,reveal,audio);
}
if(t.kind==='pairs'){
  const grid=document.createElement('div');
  grid.className='match';
  const left=document.createElement('div'),right=document.createElement('div');
  const sources=t.pairs.map(([label],i)=>button(label,()=>{
    picked=i;
    sources.forEach((source,j)=>source.classList.toggle('selected',j===i));
  }));
  if(t.portraits) sources.forEach((source,i)=>{
    const label=source.textContent;
    source.setAttribute('aria-label',label);
    source.innerHTML=professionPicture(t.pairs[i][1]);
    if(!source.firstChild)source.textContent=label;
  });
  left.append(...sources);
  [...t.pairs.keys()].reverse().forEach(i=>{
    const target=button(t.pairs[i][1],()=>{
      if(picked===null||solved)return;
      if(picked!==i){error();return}
      sources[i].disabled=true;
      target.disabled=true;
      picked=null;
      answerHint.clear();matched.push(i);
      if(matched.length===t.pairs.length)good();
      else document.querySelector('#feedback').textContent='Пара найдена!';
    });
    target.lang='el';
    right.append(target);
  });
  grid.append(left,right);
  content.append(grid);
}
if(t.kind==='picture'){content.append(button('🔊 Слушать',()=>play(animals[t.answer][1])));let grid=document.createElement('div');grid.className='grid';animals.forEach((a,i)=>grid.append(button(a[0],()=>{if(solved)return;if(i===t.answer){good();grid.querySelectorAll('button')[i].classList.add('correct')}else error()},'picture')));content.append(grid)}
if(t.kind==='missing'){content.append(button('🔊 Слушать',()=>play(t.phrase)));let p=document.createElement('p');p.className='greek';p.textContent=t.display;content.append(p);let grid=document.createElement('div');grid.className='choices';t.choices.forEach(x=>grid.append(button(x,()=>{if(solved)return;if(x===t.answer){p.textContent=t.phrase;good()}else error()})));content.append(grid)}
if(t.kind==='order'){content.append(button('🔊 Слушать фразу',()=>play(t.audio)));let line=document.createElement('p');line.className='sentence';content.append(line);let grid=document.createElement('div');grid.className='choices';t.choices.forEach(w=>{let b=button(w,()=>{if(solved)return;selected.push(w);b.disabled=true;line.textContent=selected.join(' ')});grid.append(b)});content.append(grid,button('Проверить',()=>{if(solved)return;if(selected.join(' ')===t.answer.join(' '))good();else{error();selected=[];line.textContent='';grid.querySelectorAll('button').forEach(b=>b.disabled=false)}},'primary'))}
if(t.kind==='match'||t.kind==='number'){let hint=document.createElement('p');hint.textContent=t.kind==='number'?'Выбери номер, затем подходящее слово.':'Выбери картинку, затем подходящее слово.';content.append(hint);let grid=document.createElement('div');grid.className='match';let left=document.createElement('div'),right=document.createElement('div');t.ids.forEach((id,k)=>{let b=button((t.kind==='number'?`${k+1} · `:'')+animals[id][0],()=>{if(solved||matched.includes(id))return;picked=id;left.querySelectorAll('button').forEach(el=>el.classList.remove('selected'));b.classList.add('selected')});b.dataset.id=id;left.append(b)});[...t.ids].reverse().forEach(id=>{let b=button(animals[id][1],()=>{if(solved||picked===null)return;if(picked===id){answerHint.clear();matched.push(id);b.disabled=true;left.querySelector(`[data-id="${id}"]`).disabled=true;picked=null;document.querySelector('#feedback').textContent='Пара найдена!';if(matched.length===t.ids.length)good()}else error()});right.append(b)});grid.append(left,right);content.append(grid)}
if(t.kind==='sort'){let hint=document.createElement('p');hint.textContent='Выбери фразу, затем подходящую группу.';content.append(hint);let items=document.createElement('div');items.className='choices';t.items.forEach(([text,index],i)=>{let b=button(text,()=>{if(solved||matched.includes(i))return;picked=i;items.querySelectorAll('button').forEach(el=>el.classList.remove('selected'));b.classList.add('selected')});b.dataset.id=i;items.append(b)});content.append(items);let groups=document.createElement('div');groups.className='choices';t.groups.forEach((g,index)=>groups.append(button(g,()=>{if(solved||picked===null)return;if(t.items[picked][1]===index){answerHint.clear();matched.push(picked);items.querySelector(`[data-id="${picked}"]`).disabled=true;picked=null;document.querySelector('#feedback').textContent='Правильно!';if(matched.length===t.items.length)good()}else error()})));content.append(groups)} }
function startLesson(){
  if(data.cards.length)showCard();
  else showTask();
}
startLesson();
