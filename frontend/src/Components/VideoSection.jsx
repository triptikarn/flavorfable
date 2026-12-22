import "./VideoSection.css";

function VideoSection() {
  return (
    <section className="video-section">
      <video autoPlay muted loop playsInline>
        <source src="/food-video.mp4" type="video/mp4" />
      </video>

      <div className="video-text">
        <h2>Fresh, Hot and Full of Flavour</h2>
        <p>Har dish ke peeche ek kahani hai, aur har kahani me swaad hai.</p>
      </div>
    </section>
  );
}

export default VideoSection;