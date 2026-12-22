import "./Recipes.css";
import { Clock, ChefHat, Heart, Crown } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { recipes } from "../data/recipes";

function Recipes() {
  const [favourites, setFavourites] = useState(() => {
    return JSON.parse(localStorage.getItem("favourites") || "[]");
  });

  const toggleFavourite = (id) => {
    const updated = favourites.includes(id)
      ? favourites.filter((item) => item !== id)
      : [...favourites, id];

    setFavourites(updated);
    localStorage.setItem("favourites", JSON.stringify(updated));
  };

  return (
    <section className="recipes">
      <p className="recipes-small">
        <Crown size={16} /> Taste the world
      </p>

      <h2 className="recipes-heading">
        All <span>Recipes</span>
      </h2>

      <p className="recipes-text">
        Tap the heart on any dish to save it in your favourite recipes.
      </p>

      <div className="recipes-grid">
        {recipes.map((recipe) => {
          const isFavourite = favourites.includes(recipe.id);

          return (
            <article className="recipe-card" key={recipe.id}>
              <img src={recipe.image} alt={recipe.name} />

              <div className="recipe-body">
                <p className="recipe-category">{recipe.category}</p>
                <h3>{recipe.name}</h3>

                <div className="recipe-meta">
                  <span>
                    <Clock size={16} /> {recipe.time}
                  </span>
                  <span>
                    <ChefHat size={16} /> {recipe.level}
                  </span>
                </div>

                <div className="recipe-actions">
                  <Link to={`/recipes/${recipe.id}`} className="recipe-button">
                    View Recipe →
                  </Link>

                  <button
                    className={
                      isFavourite ? "recipe-heart active" : "recipe-heart"
                    }
                    onClick={() => toggleFavourite(recipe.id)}
                    aria-label="Favourite"
                  >
                    <Heart
                      size={21}
                      fill={isFavourite ? "#8e1523" : "none"}
                      color="#8e1523"
                    />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Recipes;