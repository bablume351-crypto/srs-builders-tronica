import "../App.css";

function Hero() {
  return (
    <section
      className="hero"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80')",
      }}
    >
      <div className="hero-overlay">
        <div className="hero-content">

          <h1 className="company-title">
               SRS Builders Pvt. Ltd.
              </h1>
<p className="company-subtitle">
    Your Trusted Partner for Industrial Real Estate
    <br />
    Industrial  •  Plots • Factories 
    <br />
    Tronica City, Ghaziabad
</p>

          <div className="search-card">

            <div className="field">
              <label>Location</label>
              <select>
                <option>Tronica City</option>
                <option>Ghaziabad</option>
                <option>Noida</option>
              </select>
            </div>

            <div className="field">
              <label>Property</label>
              <select>
                <option>Industrial Plot</option>
                <option>Factory</option>
              </select>
            </div>

            <div className="field">
              <label>Budget</label>
              <select>
                <option>Any Budget</option>
                <option>₹50L - ₹1Cr</option>
                <option>₹1Cr - ₹5Cr</option>
                <option>Above ₹5Cr</option>
              </select>
            </div>

            <button className="search-btn">
              Search Property
            </button>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;