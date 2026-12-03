'use strict';

const motionButton = document.getElementById('motion');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
let paused = motionPreference.matches;
try {
  paused = paused || sessionStorage.getItem('imo-motion') === 'off';
} catch {
  // Some browsing contexts disable session storage.
}
function updateMotion() {
  document.documentElement.classList.toggle('is-still', paused);
  motionButton.setAttribute('aria-pressed', String(!paused));
  motionButton.firstElementChild.textContent = paused ? '▷' : 'Ⅱ';
}
motionButton.hidden = false;
motionButton.addEventListener('click', () => {
  paused = !paused;
  updateMotion();
  try {
    sessionStorage.setItem('imo-motion', paused ? 'off' : 'on');
  } catch {}
});
motionPreference.addEventListener('change', event => {
  paused = event.matches;
  updateMotion();
});
updateMotion();
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: .04 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
  document.documentElement.classList.add('motion-ready');
}

const questions = [
  {
    title: 'Что хочется попробовать?',
    answers: [['Понять, что происходит с природой', 'science'], ['Придумать приложение или сайт', 'digital'], ['Собрать людей вокруг своей идеи', 'team']]
  },
  {
    title: 'Что тебе ближе в работе?',
    answers: [['Наблюдать и сравнивать данные', 'science'], ['Делать и проверять, как работает', 'digital'], ['Обсуждать идеи и договариваться', 'team']]
  },
  {
    title: 'Какой результат радует больше?',
    answers: [['Карта, которая объясняет наблюдения', 'science'], ['Инструмент, которым пользуются люди', 'digital'], ['Событие, которое команда сделала вместе', 'team']]
  }
];
const routes = {
  science: { title: 'Твой маршрут — исследовать', body: 'Начни с «Полевого дневника» и «Следа свинца». Посмотри, как наблюдения становятся данными и помогают задать следующий вопрос.', anchor: 'field', label: 'К научным проектам' },
  digital: { title: 'Твой маршрут — создавать', body: 'Посмотри квиз ИМО или «Полевой дневник». Подумай, какой сайт, прибор или приложение пригодится для твоей задачи.', anchor: 'quiz', label: 'К цифровым проектам' },
  team: { title: 'Твой маршрут — объединять', body: 'Узнай, что делает студсовет. Мероприятия, медиа и научное общение помогают найти команду.', anchor: 'council', label: 'К студенческим инициативам' }
};
let step = 0;
const answers = [];
const quiz = document.getElementById('quiz-content');
const back = document.getElementById('quiz-back');
const stepLabel = document.getElementById('step-label');
const stepBar = document.getElementById('step-bar');

function renderQuiz(focus = false) {
  const question = questions[step];
  stepLabel.textContent = question ? 'ВОПРОС ' + (step + 1) + ' ИЗ ' + questions.length : 'ТВОЙ МАРШРУТ';
  stepBar.style.width = Math.min((step + 1) / questions.length * 100, 100) + '%';
  back.hidden = step === 0;
  if (question) {
    quiz.innerHTML = '<h3 tabindex="-1">' + question.title + '</h3>' + question.answers.map(([label, route]) =>
      '<button class="answer-button" type="button" data-route="' + route + '">' + label + '</button>'
    ).join('');
  } else {
    const scores = { science: 0, digital: 0, team: 0 };
    for (const answer of answers) scores[answer]++;
    const best = answers.reduce((current, answer) => scores[answer] > scores[current] ? answer : current);
    const route = routes[best];
    quiz.innerHTML = '<div class="quiz-result"><h3 tabindex="-1">' + route.title + '</h3><p>' + route.body +
      '</p><div class="result-links"><a class="button button-primary" href="#' + route.anchor + '">' + route.label +
      '</a></div><button class="quiz-back" type="button" id="restart">Попробовать другой маршрут</button></div>';
  }
  if (focus) quiz.querySelector('h3').focus({ preventScroll: true });
}
if (quiz && back && stepLabel && stepBar) {
quiz.addEventListener('click', event => {
  const choice = event.target.closest('[data-route]');
  if (choice) {
    answers.push(choice.dataset.route);
    step++;
    renderQuiz(true);
  } else if (event.target.closest('#restart')) {
    answers.length = 0;
    step = 0;
    renderQuiz(true);
  }
});
back.addEventListener('click', () => {
  if (step === 0) return;
  answers.pop();
  step--;
  renderQuiz(true);
});
renderQuiz();
}
