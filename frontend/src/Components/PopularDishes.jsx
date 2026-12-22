import "./PopularDishes.css";
import { Clock, Flame, Star, Crown } from "lucide-react";
import { recipes } from "../data/recipes";

function PopularDishes() {
  const popular = recipes.slice(0, 8);

  return (
    <section className="popular">
      <p className="popular-small">
        <Crown size={16} /> Most loved
      </p>

      <h2 className="popular-heading">
        Popular <span>Dishes</span>
      </h2>

      <p className="popular-text">
        The dishes people love the most, from royal biryani to a warm bowl of ramen.
      </p>

      <div className="popular-grid">
        {popular.map((recipe) => (
          <article className="popular-card" key={recipe.id}>
            <div className="popular-image-wrap">
              <img src={recipe.image} alt={recipe.name} />
              <span className="popular-badge">
                <Crown size={14} /> Chef's Choice
              </span>
            </div>

            <div className="popular-body">
              <div className="popular-stars">
                <Star size={16} fill="#d4af37" color="#d4af37" />
                <Star size={16} fill="#d4af37" color="#d4af37" />
                <Star size={16} fill="#d4af37" color="#d4af37" />
                <Star size={16} fill="#d4af37" color="#d4af37" />
                <Star size={16} fill="#d4af37" color="#d4af37" />
                <span>4.9</span>
              </div>

              <h3>{recipe.name}</h3>
              <p className="popular-category">{recipe.category}</p>

              <div className="popular-meta">
                <span>
                  <Clock size={16} /> {recipe.time}
                </span>
                <span>
                  <Flame size={16} /> {recipe.level}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default PopularDishes;