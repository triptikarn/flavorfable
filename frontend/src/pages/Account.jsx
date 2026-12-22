import "./Account.css";
import { User, Mail, Heart, BookOpen, LogOut, Crown } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { recipes } from "../data/recipes";
import logo from "../assets/logo.png";
function Account() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [photo, setPhoto] = useState(
    localStorage.getItem("profilePhoto") || "/logo.png"
  );

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setPhoto(reader.result);
      localStorage.setItem("profilePhoto", reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const favouriteIds = JSON.parse(localStorage.getItem("favourites") || "[]");
  const favouriteRecipes = recipes.filter((recipe) =>
    favouriteIds.includes(recipe.id)
  );

  return (
    <section className="account">
      <div className="account-card">
        {/* <img src="/logo.png" alt="FlavorFable Logo" className="account-logo" /> */}
 <img src={logo} alt="FlavorFable" className="logo"/>
        <p className="account-small">
          <Crown size={15} /> My Account
        </p>

        <h2>Welcome, {user.name || "Tripti"}</h2>

        <label className="account-photo-label">
          <img src={photo} alt="Profile" className="account-dp" />
          <span>Change Photo</span>
          <input type="file" accept="image/*" onChange={handlePhoto} hidden />
        </label>

        <p className="account-text">
          This is your FlavorFable account. Your favourite recipes are saved here.
        </p>

        <div className="account-info">
          <p>
            <User size={18} /> {user.name || "Tripti Karn"}
          </p>
          <p>
            <Mail size={18} /> {user.email || "your-email@example.com"}
          </p>
        </div>

        <h3 className="account-favourite-heading">
          <Heart size={20} fill="#8e1523" color="#8e1523" /> Favourite Recipes
        </h3>

        {favouriteRecipes.length === 0 ? (
          <p className="account-empty">
            No favourite recipes yet. Go to Recipes and tap the heart on any dish.
          </p>
        ) : (
          <div className="account-favourites">
            {favouriteRecipes.map((recipe) => (
              <Link
                to={`/recipes/${recipe.id}`}
                className="account-favourite-card"
                key={recipe.id}
              >
                <img src={recipe.image} alt={recipe.name} />
                <span>{recipe.name}</span>
              </Link>
            ))}
          </div>
        )}

        <div className="account-boxes">
          <Link to="/recipes" className="account-box">
            <Heart size={24} />
            <strong>All Recipes</strong>
            <span>Tap heart to save</span>
          </Link>

          <Link to="/blog" className="account-box">
            <BookOpen size={24} />
            <strong>Food Stories</strong>
            <span>Season and place stories</span>
          </Link>
        </div>

        <button className="account-logout" onClick={handleLogout}>
          <LogOut size={18} /> Logout
        </button>
      </div>
    </section>
  );
}

export default Account;