import logo from "../assets/logo.png";
import "./Navbar.css"
import { Link } from "react-router-dom";
import { User } from "lucide-react";
function Navbar(){
    return(
        <nav className = "navbar">
            <img src={logo} alt="FlavorFable" className="logo"/>
            
                <div className="nav-links">
  <Link to="/">Home</Link>
  <Link to="/recipes">Recipes</Link>
  <Link to="/categories">Categories</Link>
  <Link to="/blog">Blog</Link>
</div>

<div className="nav-buttons">
  <Link to="/login" className="login-btn">Login</Link>
  <Link to="/signup" className="signup-btn">Sign Up</Link>
  <Link to="/account" className="navbar-account">
  <User size={20} />
</Link>
</div>

               
        </nav>
    );
}

export default Navbar ; 