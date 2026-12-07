window.createAnswerHint = (feedback, speak) => {
  let mistakes = 0;
  let answer = '';
  const controls = document.createElement('div');
  controls.className = 'choices';
  const audio = document.createElement('button');
  audio.type = 'button';
  audio.textContent = '🔊 Слушать подсказку';
  audio.onclick = () => speak(answer);
  const reveal = document.createElement('button');
  reveal.type = 'button';
  reveal.textContent = 'Показать ответ';
  reveal.hidden = true;
  reveal.onclick = () => {
    feedback.textContent = answer;
    feedback.lang = 'el';
  };
  controls.append(audio, reveal);
  feedback.after(controls);
  controls.style.display = 'none';
  return {
    wrong(text) {
      answer = text;
      feedback.removeAttribute('lang');
      feedback.textContent = 'Попробуй ещё раз';
      controls.style.display = 'flex';
      mistakes++;
      reveal.hidden = mistakes < 3;
      if (mistakes === 2) speak(answer);
    },
    clear() {
      mistakes = 0;
      controls.style.display = 'none';
      feedback.removeAttribute('lang');
    }
  };
};
