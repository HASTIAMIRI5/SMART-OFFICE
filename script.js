const officeModes = {
  live: {
    chartLabel: 'Occupancy',
    bars: [35, 44, 58, 72, 88, 80, 76, 64],
    metrics: {
      desks: 142,
      rooms: 9,
      energy: '18.4',
      air: 92,
    },
  },
  comfort: {
    chartLabel: 'Comfort index',
    bars: [40, 50, 62, 68, 78, 84, 72, 66],
    metrics: {
      desks: 136,
      rooms: 11,
      energy: '21.1',
      air: 96,
    },
  },
  energy: {
    chartLabel: 'Energy savings',
    bars: [28, 35, 41, 50, 58, 64, 70, 76],
    metrics: {
      desks: 129,
      rooms: 8,
      energy: '24.9',
      air: 89,
    },
  },
};

const metricFields = ['desks', 'rooms', 'energy', 'air'];
const bars = [...document.querySelectorAll('.bar')];
const modeButtons = [...document.querySelectorAll('.mode-btn')];
const clock = document.getElementById('clock');
const chartLabel = document.getElementById('chartLabel');

function animateValue(element, endValue, suffix = '') {
  const startValue = Number(element.dataset.current || 0);
  const duration = 550;
  const start = performance.now();

  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    const value = startValue + (endValue - startValue) * progress;
    const formatted = Number.isInteger(endValue) ? Math.round(value) : value.toFixed(1);
    element.textContent = `${formatted}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.dataset.current = String(endValue);
    }
  }

  requestAnimationFrame(update);
}

function setMode(mode) {
  const { chartLabel: nextLabel, bars: nextBars, metrics } = officeModes[mode];

  chartLabel.textContent = nextLabel;

  nextBars.forEach((value, index) => {
    const bar = bars[index];
    if (!bar) return;
    bar.style.setProperty('--bar-height', `${value}%`);
  });

  metricFields.forEach((field) => {
    const target = metrics[field];
    const element = document.querySelector(`[data-metric="${field}"]`);
    if (!element) return;

    const numericTarget = typeof target === 'string' ? Number.parseFloat(target) : Number(target);
    const suffix = typeof target === 'string' ? '' : field === 'energy' ? '' : '';
    animateValue(element, numericTarget, suffix);
  });

  modeButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.mode === mode);
  });
}

function updateClock() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  clock.textContent = `${hours}:${minutes}`;
}

modeButtons.forEach((button) => {
  button.addEventListener('click', () => setMode(button.dataset.mode));
});

updateClock();
setInterval(updateClock, 30000);
setMode('live');
