import "../App.css";

function MapSection() {
  return (
    <section className="map-section">

      <div className="map-heading">
        <h2>Visit Our Office</h2>
        <p>
          SRS Builders Pvt. Ltd. <br />
          Tronica City, Ghaziabad, Uttar Pradesh
        </p>
      </div>

      <div className="map-container">
        <iframe
          title="SRS Builders Location"
          src="https://www.google.com/maps/embed?pb=!3m2!1sen!2sin!4v1784411032567!5m2!1sen!2sin!6m8!1m7!1sostvOuqv8kF3lYDdTpQZjA!2m2!1d28.77884638324395!2d77.25386313265072!3f211.36264!4f0!5f0.7820865974627469"
          width="100%"
          height="500"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        ></iframe>
      </div>

    </section>
  );
}

export default MapSection;