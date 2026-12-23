(() => {
  const storageKey = 'kidsapp-completed-lessons';
  const readProgress = () => {
    try {
      const value = JSON.parse(localStorage.getItem(storageKey) || '[]');
      return Array.isArray(value) ? [...new Set(value.filter(x => typeof x === 'string'))] : [];
    } catch { return []; }
  };
  let completed = readProgress();
  const score = document.querySelector('#star-count');
  const updateScore = () => { if (score) score.textContent = completed.length; };
  updateScore();

  const lesson = document.querySelector('[data-lesson]');
  if (!lesson) return;

  const alphabetPictures = ['🍎','⚽','🐱','🐶','🐘','🐟','🦒','🎩','🍦','🪼','🪁','🦁','🌙','🪺','🍊','🐧','👑','🌈','☀️','🌳','☂️','🎻','🐳','🎶','🟡','🦓'];
  const storyPictures = ['🌻','🌦️','🐰'];
  const category = lesson.dataset.category;
  const position = Number(lesson.dataset.position);
  const art = document.querySelector('#lesson-art');
  const question = document.querySelector('#challenge-question');
  const options = document.querySelector('#challenge-options');
  const feedback = document.querySelector('#feedback');
  const finish = document.querySelector('#complete-lesson');
  const read = document.querySelector('#read-aloud');
  const stories = {
    1: { question: 'What did Mia plant?', answer: 'A seed', choices: ['A seed', 'A cloud', 'A carrot'] },
    2: { question: 'What did the cloud give the garden?', answer: 'Rain', choices: ['Snow', 'Rain', 'Sand'] },
    3: { question: 'Who did Pip meet?', answer: 'A duck', choices: ['A duck', 'A lion', 'A bear'] }
  };
  let challenge;
  if (category === 'alphabet') {
    art.textContent = alphabetPictures[position - 1] || '🔤';
    const word = lesson.dataset.prompt.match(/is for (.+?)\.?$/)?.[1];
    if (word && position <= 26) {
      const letter = String.fromCharCode(64 + position);
      const letters = [letter, String.fromCharCode(65 + position % 26), String.fromCharCode(65 + (position + 1) % 26)];
      challenge = { question: 'Which letter begins ' + word + '?', answer: letter, choices: letters.sort() };
    }
  } else if (category === 'numbers') {
    art.textContent = '⭐'.repeat(Math.min(position, 10));
    art.classList.add('counting-art');
    const numbers = [...new Set([position, Math.max(1, position - 1), Math.min(10, position + 1)])];
    if (numbers.length < 3) numbers.push(position === 1 ? 3 : 8);
    challenge = { question: 'How many stars can you count?', answer: String(position), choices: numbers.sort((a, b) => a - b).map(String) };
  } else if (category === 'stories') {
    art.textContent = storyPictures[position - 1] || '📖';
    challenge = stories[position];
  }

  if (challenge) {
    question.textContent = challenge.question;
    const choices = [...challenge.choices];
    for (let i = choices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [choices[i], choices[j]] = [choices[j], choices[i]];
    }
    choices.forEach(choice => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'answer';
      button.textContent = choice;
      button.addEventListener('click', () => {
        if (choice === challenge.answer) {
          feedback.textContent = '🌟 Great job! You got it!';
          feedback.className = 'correct';
          button.classList.add('right');
          options.querySelectorAll('button').forEach(b => { b.disabled = true; });
        } else {
          feedback.textContent = 'Try again! You can do it. 💛';
          feedback.className = 'retry';
          button.classList.add('tried');
          button.disabled = true;
        }
      });
      options.append(button);
    });
  } else {
    document.querySelector('.challenge').hidden = true;
  }

  if ('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window) {
    read.addEventListener('click', () => {
      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        read.textContent = '🔊 Read aloud';
        return;
      }
      const speech = new SpeechSynthesisUtterance(
        [...lesson.querySelectorAll('h1, .prompt, .body')].map(el => el.textContent).join('. ')
      );
      speech.rate = 0.8;
      speech.lang = 'en-US';
      speech.onend = speech.onerror = () => { read.textContent = '🔊 Read aloud'; };
      read.textContent = '⏹ Stop reading';
      window.speechSynthesis.speak(speech);
    });
    window.addEventListener('pagehide', () => window.speechSynthesis.cancel());
  } else {
    read.hidden = true;
  }

  const updateFinish = () => {
    if (completed.includes(lesson.dataset.lesson)) {
      finish.textContent = '✓ Lesson finished';
      finish.disabled = true;
    }
  };
  updateFinish();
  finish.addEventListener('click', () => {
    if (!completed.includes(lesson.dataset.lesson)) completed.push(lesson.dataset.lesson);
    try { localStorage.setItem(storageKey, JSON.stringify(completed)); } catch { /* Storage may be unavailable. */ }
    updateScore();
    updateFinish();
    feedback.textContent = '⭐ You earned a star!';
    feedback.className = 'correct';
    lesson.classList.add('finished');
  });
})();
