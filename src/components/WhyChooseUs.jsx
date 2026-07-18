import "../App.css";

function WhyChooseUs() {
  const features = [
    {
      title: "Trusted Company",
      desc: "15+ years of experience in industrial real estate."
    },
    {
      title: "Verified Properties",
      desc: "All industrial plots and factories are verified."
    },
    {
      title: "Best Location",
      desc: "Premium properties in Tronica City & NCR."
    },
    {
      title: "Complete Support",
      desc: "From site visit to registry, we assist you."
    }
  ];

  return (
    <section className="why-section">
      <h2>Why Choose SRS Builders?</h2>

      <div className="why-grid">
        {features.map((item, index) => (
          <div className="why-card" key={index}>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;