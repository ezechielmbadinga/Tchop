import Header from "../components/Header";
import FeatureCard from "../components/FeatureCard";
import "./Home.css";

function Home() {
  return (
    <>
      <Header />

      <section className="hero">
        <div className="hero-content">
          <h1>Order delivery near you</h1>

          <div className="search-box">
            <input type="text" placeholder="Enter delivery address" />
            <button>Search</button>
          </div>
        </div>
      </section>

      <section className="features">
        <FeatureCard
          title="Feed your employees"
          text="Create a business account"
          image="https://images.unsplash.com/photo-1528715471579-d1bcf0ba5e83"
        />

        <FeatureCard
          title="Your restaurant, delivered"
          text="Add your restaurant"
          image="https://images.unsplash.com/photo-1551218808-94e220e084d2"
        />

        <FeatureCard
          title="Deliver with Uber Eats"
          text="Sign up to deliver"
          image="https://images.unsplash.com/photo-1600880292203-757bb62b4baf"
        />
      </section>
    </>
  );
}

export default Home;
