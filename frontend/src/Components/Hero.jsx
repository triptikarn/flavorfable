import "./Hero.css";
import {
  Sparkles,
  Search,
  UtensilsCrossed,
  Pizza,
  Fish,
  Soup,
  CakeSlice,
  Crown,
} from "lucide-react";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <p className="hero-small">
          <Sparkles size={16} /> Taste the world, one recipe at a time
        </p>

        <h1 className="hero-heading">
          Every Dish Has
          <span> a Delicious Story</span>
        </h1>

        <p className="hero-text">
          Discover royal recipes from India, Italy, Japan and beyond —
          search your favourite dish and learn how to make it at home.
        </p>

        <div className="hero-search">
          <input type="text" placeholder="Search ramen, pasta, biryani..." />
          <button>
            <Search size={18} /> Search
          </button>
        </div>

        <div className="hero-categories">
          <button><UtensilsCrossed size={18} /> Indian</button>
          <button><Pizza size={18} /> Italian</button>
          <button><Fish size={18} /> Japanese</button>
          <button><Soup size={18} /> Ramen</button>
          <button><CakeSlice size={18} /> Desserts</button>
        </div>
      </div>

      <div className="hero-right">
        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=1200&auto=format&fit=crop"
          alt="Delicious ramen bowl"
        />
        <div className="hero-badge">
          <Crown size={18} /> Indian • Italian • Japanese
        </div>
      </div>
    </section>
  );
}

export default Hero;