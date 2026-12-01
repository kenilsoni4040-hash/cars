
import "./Home.css";

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <h1>Welcome to <span>Starbug</span></h1>

        <p>
          Explore creativity, technology and innovation.
          We build digital experiences for the future.
        </p>

        <button>Explore More</button>
      </section>

      <section className="features">
        <h2>What We Offer</h2>

        <div className="feature-container">
          <div className="feature-card">
            <h3>🚀 Innovation</h3>
            <p>Creative ideas and modern solutions.</p>
          </div>

          <div className="feature-card">
            <h3>💻 Technology</h3>
            <p>Smart digital experiences.</p>
          </div>

          <div className="feature-card">
            <h3>⭐ Creativity</h3>
            <p>Unique designs and powerful ideas.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
