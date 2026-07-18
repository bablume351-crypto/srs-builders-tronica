import "../App.css";

const properties = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=800",
    title: "Industrial Factory",
    location: "Sector A, Tronica City",
    area: "12,000 Sq.ft",
    price: "₹4.5 Cr"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800",
    title: "Industrial Plot",
    location: "Sector B, Tronica City",
    area: "800 Sq.Yards",
    price: "₹2.1 Cr"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800",
    title: "Corner Factory",
    location: "Sector C, Tronica City",
    area: "15,000 Sq.ft",
    price: "₹6.8 Cr"
  }
];

function FeaturedProperties() {
  return (
    <section className="featured">

      <h2>Featured Properties</h2>

      <div className="property-grid">

        {properties.map((item) => (

          <div className="property-card" key={item.id}>

            <img src={item.image} alt={item.title} />

            <div className="property-info">

              <h3>{item.title}</h3>

              <p>📍 {item.location}</p>

              <p>{item.area}</p>

              <h4>{item.price}</h4>

              <button>View Details</button>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default FeaturedProperties;