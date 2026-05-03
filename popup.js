const DEFAULTS = { dimLevel: 80, blurLevel: 0.7 };

const dim = document.getElementById('dim');
const blur = document.getElementById('blur');
const dimValue = document.getElementById('dim-value');
const blurValue = document.getElementById('blur-value');

const formatBlur = (v) => Number(v).toFixed(1);

chrome.storage.local.get(DEFAULTS, (s) => {
  dim.value = s.dimLevel;
  dimValue.textContent = s.dimLevel;
  blur.value = s.blurLevel;
  blurValue.textContent = formatBlur(s.blurLevel);
});

let writeTimer;
const scheduleWrite = (data) => {
  clearTimeout(writeTimer);
  writeTimer = setTimeout(() => chrome.storage.local.set(data), 80);
};

dim.addEventListener('input', () => {
  const v = Number(dim.value);
  dimValue.textContent = v;
  scheduleWrite({ dimLevel: v });
});

blur.addEventListener('input', () => {
  const v = Number(blur.value);
  blurValue.textContent = formatBlur(v);
  scheduleWrite({ blurLevel: v });
});
