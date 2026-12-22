import "./RecipeDetail.css";
import { Clock, Users, ChefHat, ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { recipes } from "../data/recipes";

function RecipeDetail() {
  const { id } = useParams();
  const recipe = recipes.find((item) => item.id === id);

  if (!recipe) {
    return <p>Recipe nahi mili.</p>;
  }

  return (
    <section className="recipe-detail">
      <Link to="/recipes" className="back-link">
        <ArrowLeft size={18} /> Back to Recipes
      </Link>

      <div className="detail-top">
        <img src={recipe.image} alt={recipe.name} />

        <div>
          <span className="detail-category">{recipe.category}</span>
          <h1>{recipe.name}</h1>

          <div className="detail-meta">
            <span>
              <Clock size={18} /> {recipe.time}
            </span>
            <span>
              <Users size={18} /> {recipe.servings}
            </span>
            <span>
              <ChefHat size={18} /> {recipe.level}
            </span>
          </div>

          <h2>Ingredients</h2>
          <ul>
            {recipe.ingredients.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <h2 className="steps-heading">Kaise Banaye</h2>
      <ol className="steps">
        {recipe.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </section>
  );
}

export default RecipeDetail;