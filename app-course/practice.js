(() => {
const lesson = location.pathname.includes('02') ? 2 : 1;
const tasks = lesson === 1 ? [
 {type:'listen', phrase:'Με λένε Άννα.', display:'Με ___ Άννα.', answer:'λένε', choices:['λένε','σου','πολύ'], translation:'Меня зовут Анна.'},
 {type:'order', phrase:'Πώς σε λένε;', words:['λένε;','Πώς','σε'], translation:'Как тебя зовут?'},
 {type:'listen', phrase:'Γεια σου!', display:'Γεια ___!', answer:'σου', choices:['σου','λένε','καλά'], translation:'Привет!'},
 {type:'order', phrase:'Με λένε Άννα.', words:['Άννα.','Με','λένε'], translation:'Меня зовут Анна.'}
] : [
 {type:'listen', phrase:'Τι κάνετε;', display:'Τι ___;', answer:'κάνετε', choices:['κάνετε','λένε','σας'], translation:'Как ваши дела?'},
 {type:'order', phrase:'Πώς σας λένε;', words:['λένε;','σας','Πώς'], translation:'Как вас зовут?'},
 {type:'listen', phrase:'Καλά, ευχαριστώ.', display:'Καλά, ___.', answer:'ευχαριστώ', choices:['ευχαριστώ','καλημέρα','λένε'], translation:'Хорошо, спасибо.'},
 {type:'order', phrase:'Γεια σας!', words:['σας!','Γεια'], translation:'Здравствуйте!'}
];
const practice=document.querySelector('#practice'), main=document.querySelector('main'), dialog=document.querySelector('#end');
const style=document.createElement('style');style.textContent=`#practice{background:#fff;border:1px solid #dce8f1;border-radius:24px;padding:22px;margin-top:22px;box-shadow:0 12px 35px #174f7514}#practice h2{font-size:22px;line-height:1.3}#practice .p-label{color:#1768b5;font-size:13px;font-weight:700}#practice .prompt{font-size:23px;font-weight:700;line-height:1.5}#practice .muted{color:#71859a;line-height:1.5}#practice .choices{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0}#practice button{background:white;border:1px solid #cfe0ee;color:#1768b5;border-radius:12px;padding:11px 15px;font:inherit;font-weight:700;cursor:pointer}#practice button.primary{background:#1768b5;color:white;border-color:#1768b5}#practice .sentence{min-height:54px;padding:12px;border-bottom:2px solid #dce8f1;color:#17324e;font-size:20px}#practice .feedback{min-height:26px;font-weight:700;color:#277650}#practice .feedback.error{color:#b24b44}#practice .track{height:8px;background:#dfe9f1;border-radius:10px;margin:14px 0}#practice .track span{display:block;height:100%;background:#2379bf;border-radius:10px;transition:width .25s}`;document.head.append(style);
let step=0,selected=[],solved=false;
const sound=new Audio('../assets/olympus/sounds/nike-victory.wav');sound.volume=.35;
function speak(text){if(!('speechSynthesis' in window)){alert('Озвучка недоступна в этом браузере');return}speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(text);u.lang='el-GR';u.rate=.85;speechSynthesis.speak(u)}
let answerHint;
function success(){solved=true;answerHint.clear();document.querySelector('#feedback').textContent='Верно! Отлично получается ✨';document.querySelector('#feedback').className='feedback';document.querySelector('#continue').hidden=false;sound.currentTime=0;sound.play().catch(()=>{});}
function show(){if(step>=tasks.length){practice.innerHTML=`<div class="p-label">УРОК ЗАВЕРШЁН</div><h2>Отличная работа! 🎉</h2><p class="muted">Ты познакомилась с фразами и попробовала использовать их.</p><button class="primary" id="again">Повторить упражнения</button> <a class="next-lesson" href="${lesson===1?'lesson-02.html':'lesson-03.html'}">${lesson===1?'Урок 2 →':'Урок 3 →'}</a>`;practice.querySelector('#again').onclick=()=>{step=0;show()};return}
selected=[];solved=false;const t=tasks[step];practice.innerHTML=`<div class="p-label">ПРАКТИКА · ${step+1} / ${tasks.length}</div><div class="track"><span style="width:${step/tasks.length*100}%"></span></div><h2>${t.type==='listen'?'Послушай и вставь слово':'Составь предложение'}</h2><p class="muted">${t.type==='listen'?'Прослушай фразу и выбери пропущенное слово.':'Нажми на слова в правильном порядке.'}</p><button id="p-listen">🔊 Слушать фразу</button><p class="muted">${t.translation}</p><div class="prompt" lang="el">${t.type==='listen'?t.display:''}</div><div class="sentence" ${t.type==='listen'?'hidden':''} lang="el"></div><div class="choices"></div><p id="feedback" class="feedback" aria-live="polite"></p><button id="check" class="primary" ${t.type==='listen'?'hidden':''}>Проверить</button> <button id="continue" class="primary" hidden>Дальше →</button>`;
answerHint = createAnswerHint(practice.querySelector('#feedback'), speak);
practice.querySelector('#p-listen').onclick=()=>speak(t.phrase);const choices=practice.querySelector('.choices');(t.choices||t.words).forEach((word,index)=>{const b=document.createElement('button');b.textContent=word;b.lang='el';b.onclick=()=>{if(solved)return;if(t.type==='listen'){if(word===t.answer){practice.querySelector('.prompt').textContent=t.phrase;success()}else{answerHint.wrong(t.answer)}}else{selected.push({word,index});b.disabled=true;practice.querySelector('.sentence').textContent=selected.map(x=>x.word).join(' ')}};choices.append(b)});
practice.querySelector('#check').onclick=()=>{if(solved)return;if(selected.map(x=>x.word).join(' ')===t.phrase){success()}else{if(selected.length)answerHint.wrong(t.phrase);selected=[];practice.querySelector('.sentence').textContent='';choices.querySelectorAll('button').forEach(b=>b.disabled=false)}};
practice.querySelector('#continue').onclick=()=>{step++;show()};}
document.querySelector('#start-practice').onclick=()=>{dialog.close();practice.hidden=false;step=0;show();practice.scrollIntoView({behavior:'smooth',block:'start'})};
})();
