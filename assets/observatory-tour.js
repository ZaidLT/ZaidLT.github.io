const tourPlayer = document.querySelector('.observatory-player');
if (tourPlayer) {
  const film = tourPlayer.querySelector('video');
  const playButton = tourPlayer.querySelector('button');
  film.controls = false;
  playButton.hidden = false;

  playButton.addEventListener('click', () => {
    playButton.hidden = true;
    film.controls = true;
    film.focus({ preventScroll: true });
    // If playback is restricted, the native controls remain available for a retry.
    film.play().catch(() => {});
  });
}
