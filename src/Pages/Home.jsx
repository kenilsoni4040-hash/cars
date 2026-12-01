function Home() {
  return (
    <div className="home">
      <div className="hero">
        <h1>Welcome to Car World</h1>

        <p>
          Discover your dream car with us.
          Explore luxury, sports and modern cars.
        </p>

        <button>Explore Cars</button>
      </div>

      <section className="cars">
        <h2>Our Popular Cars</h2>

        <div className="car-container">
          <div className="car-card">
            <img
              src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600"
              alt="Luxury car"
            />
            <h3>Luxury Car</h3>
            <p>Experience comfort and style.</p>
          </div>

          <div className="car-card">
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600"
              alt="Sports car"
            />
            <h3>Sports Car</h3>
            <p>Power, speed and performance.</p>
          </div>

          <div className="car-card">
            <img
              src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600"
              alt="Modern car"
            />
            <h3>Modern Car</h3>
            <p>Drive into the future.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;