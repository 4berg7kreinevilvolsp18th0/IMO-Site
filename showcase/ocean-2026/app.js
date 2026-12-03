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


function setupContactLighthouse() {
  const shell = document.querySelector('.contact > .section-shell');
  const beam = shell?.querySelector('.contact-beam');
  const lamp = shell?.querySelector('.contact-lamp');
  if (!beam || !lamp) return;

  let hoveredLink = null;
  let focusedLink = null;
  let litLink = null;
  let angle = 150;

  function pointBeam() {
    const target = hoveredLink || focusedLink;
    if (target !== litLink) {
      litLink?.removeAttribute('data-beam-active');
      target?.setAttribute('data-beam-active', '');
      litLink = target;
    }
    shell.toggleAttribute('data-lighthouse-active', Boolean(target));
    if (!target) return;

    const shellBox = shell.getBoundingClientRect();
    const lampBox = lamp.getBoundingClientRect();
    const linkBox = target.getBoundingClientRect();
    const x = lampBox.left + lampBox.width / 2;
    const y = lampBox.top + lampBox.height / 2;
    const dx = linkBox.left + linkBox.width / 2 - x;
    const dy = linkBox.top + linkBox.height / 2 - y;
    const nextAngle = Math.atan2(dy, dx) * 180 / Math.PI;
    angle += ((nextAngle - angle + 180) % 360 + 360) % 360 - 180;

    beam.style.setProperty('--beam-x', (x - shellBox.left) + 'px');
    beam.style.setProperty('--beam-y', (y - shellBox.top) + 'px');
    beam.style.setProperty('--beam-angle', angle + 'deg');
    beam.style.setProperty('--beam-length', String(Math.hypot(dx, dy) + 16));
  }

  function contactLink(node) {
    const link = node instanceof Element ? node.closest('a[href]') : null;
    return shell.contains(link) ? link : null;
  }

  shell.addEventListener('pointerover', event => {
    if (event.pointerType === 'touch') return;
    hoveredLink = contactLink(event.target);
    pointBeam();
  });
  shell.addEventListener('pointerout', event => {
    if (event.pointerType === 'touch') return;
    hoveredLink = contactLink(event.relatedTarget);
    pointBeam();
  });
  shell.addEventListener('focusin', event => {
    focusedLink = contactLink(event.target);
    pointBeam();
  });
  shell.addEventListener('focusout', event => {
    focusedLink = contactLink(event.relatedTarget);
    pointBeam();
  });
  if ('ResizeObserver' in window) new ResizeObserver(pointBeam).observe(shell);
  else window.addEventListener('resize', pointBeam);
}

setupContactLighthouse();
