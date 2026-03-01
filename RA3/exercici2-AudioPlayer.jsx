function AudioPlayer() {
  return (
    <audio controls>
      <source src="/audio/audio.mp3" type="audio/mpeg" />
      <source src="/audio/audio.ogg" type="audio/ogg" />
      El teu navegador no suporta l'àudio.
    </audio>
  );
}

export default AudioPlayer;