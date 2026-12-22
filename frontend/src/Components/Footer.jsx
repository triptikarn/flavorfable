import "./Footer.css";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <h3>FlavorFable</h3>
          <p>
            Taste the world, one recipe at a time. Dishes from India, Italy,
            Japan and many more places, with stories of seasons and home.
          </p>
        </div>

        <div className="footer-links">
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/recipes">Recipes</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/blog">Blog</Link>
        </div>

        <div className="footer-links">
          <h4>Popular</h4>
          <Link to="/recipes/royal-chicken-biryani">Royal Chicken Biryani</Link>
          <Link to="/recipes/litti-chokha">Litti Chokha</Link>
          <Link to="/recipes/japanese-ramen-bowl">Japanese Ramen</Link>
          <Link to="/recipes/italian-tomato-pasta">Italian Pasta</Link>
        </div>

        <div className="footer-logo-box">
          {/* <img src="/logo.png" alt="FlavorFable Logo" className="footer-logo-img" /> */}
             <img src={logo} alt="FlavorFable" className="logo"/>
          {/* <h4>FlavorFable</h4> */}
          <p>Taste the World, One Recipe at a Time</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 FlavorFable. Made with love by Tripti Karn.</p>
      </div>
    </footer>
  );
}

export default Footer;