const playBtn = document.getElementById('playBtn');
const audio = document.getElementById('audio');
const progressContainer = document.querySelector('.progress-container');
const progress = document.getElementById('progress');

let isPlaying = false;

playBtn.addEventListener('click', () => {
  if (isPlaying) {
    audio.pause();
    playBtn.textContent = '▶';
  } else {
    audio.play();
    playBtn.textContent = '⏸';
  }
});

audio.addEventListener('play', () => { isPlaying = true; });
audio.addEventListener('pause', () => { isPlaying = false; });

audio.addEventListener('timeupdate', () => {
  const { currentTime, duration } = audio;
  const percent = (currentTime / duration) * 100;
  progress.style.width = `${percent}%`;
});

progressContainer.addEventListener('click', (e) => {
  const width = progressContainer.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
});
