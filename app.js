'use strict';

const timeElement = document.getElementById('time');
const clockElement = document.getElementById('clock');
const statusElement = document.getElementById('status');
const toggleButton = document.getElementById('toggle-timer');
const resetButton = document.getElementById('reset-timer');
const durationButtons = [...document.querySelectorAll('[data-minutes]')];

let durationSeconds = 5 * 60;
let remainingSeconds = durationSeconds;
let finishTime = null;
let intervalId = null;

function renderTimer() {
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  timeElement.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  timeElement.setAttribute('aria-label', `남은 시간 ${minutes}분 ${seconds}초`);
  const elapsed = durationSeconds - remainingSeconds;
  clockElement.style.setProperty('--progress', `${elapsed / durationSeconds * 360}deg`);
  clockElement.setAttribute('aria-valuemax', String(durationSeconds));
  clockElement.setAttribute('aria-valuenow', String(elapsed));
  resetButton.disabled = finishTime === null && remainingSeconds === durationSeconds;
}

function stopInterval() {
  clearInterval(intervalId);
  intervalId = null;
  finishTime = null;
}

function syncTimer() {
  remainingSeconds = Math.max(0, Math.ceil((finishTime - Date.now()) / 1000));
  if (remainingSeconds === 0) {
    stopInterval();
    toggleButton.textContent = '한 번 더 쉬기';
    statusElement.textContent = '쉬는 시간을 마쳤어요. 준비되면 다시 시작해요.';
    document.getElementById('clock-caption').textContent = '잘 쉬었어요';
    document.title = '쉬는 시간을 마쳤어요 · SLOW';
  }
  renderTimer();
}

function selectDuration(minutes) {
  stopInterval();
  durationSeconds = minutes * 60;
  remainingSeconds = durationSeconds;
  durationButtons.forEach(button => {
    button.setAttribute('aria-pressed', String(Number(button.dataset.minutes) === minutes));
  });
  toggleButton.textContent = '쉬기 시작';
  statusElement.textContent = `${minutes}분 동안 쉬어볼까요?`;
  document.getElementById('clock-caption').textContent = '나에게 집중하는 시간';
  document.title = 'SLOW · 잠깐의 여유';
  renderTimer();
}

toggleButton.addEventListener('click', () => {
  if (finishTime !== null) {
    syncTimer();
    if (remainingSeconds === 0) return;
    stopInterval();
    toggleButton.textContent = '이어서 쉬기';
    statusElement.textContent = '잠시 멈췄어요. 준비되면 이어가요.';
    renderTimer();
    return;
  }
  if (remainingSeconds === 0) remainingSeconds = durationSeconds;
  finishTime = Date.now() + remainingSeconds * 1000;
  intervalId = setInterval(syncTimer, 250);
  toggleButton.textContent = '잠시 멈추기';
  statusElement.textContent = '지금은 쉬어가는 중이에요.';
  document.getElementById('clock-caption').textContent = '나에게 집중하는 시간';
  document.title = '쉬어가는 중 · SLOW';
  renderTimer();
});

resetButton.addEventListener('click', () => selectDuration(durationSeconds / 60));
durationButtons.forEach(button => button.addEventListener('click', () => selectDuration(Number(button.dataset.minutes))));
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && finishTime !== null) syncTimer();
});

const cupImage = document.getElementById('cup');
const assetError = document.getElementById('asset-error');
cupImage.addEventListener('error', () => {
  cupImage.hidden = true;
  assetError.hidden = false;
});
cupImage.addEventListener('load', () => {
  cupImage.hidden = false;
  assetError.hidden = true;
});
document.getElementById('retry-image').addEventListener('click', () => {
  cupImage.src = `assets/cup.png?retry=${Date.now()}`;
});
