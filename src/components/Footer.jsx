import "../App.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-box">
          <h2>SRS Builders Pvt. Ltd.</h2>
          <p>
            Trusted Industrial Property Consultant for
            Industrial Plots & Factories in Tronica City,
            Ghaziabad and NCR.
          </p>
        </div>

        <div className="footer-box">
          <h3>Quick Links</h3>
          <a href="#">Home</a>
          <a href="#">Industrial Plots</a>
          <a href="#">Factories</a>
          <a href="#">Projects</a>
          <a href="#">Contact</a>
        </div>

        <div className="footer-box">
          <h3>Contact</h3>
          <p>📞 +91 8010435435</p>
          <p>📍 Tronica City, Ghaziabad</p>
          <p>✉ info@srsbuilders.in</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 SRS Builders Pvt. Ltd. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;