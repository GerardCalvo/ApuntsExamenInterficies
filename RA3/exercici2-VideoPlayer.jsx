function VideoPlayer() {
  return (
    <video controls width="600" loading="lazy">
      <source src="/video/video.mp4" type="video/mp4" />
      <source src="/video/video.webm" type="video/webm" />
      El teu navegador no suporta el vídeo.
    </video>
  );
}

export default VideoPlayer;