import "./Categories.css";
import {
  UtensilsCrossed,
  Pizza,
  Fish,
  Soup,
  CakeSlice,
  Sparkles,
} from "lucide-react";

const categories = [
  {
    name: "Indian",
    text: "Biryani, curry and royal flavours",
    icon: <UtensilsCrossed size={24} />,
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Italian",
    text: "Pasta, pizza and creamy sauces",
    icon: <Pizza size={24} />,
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Japanese",
    text: "Sushi and fresh, light dishes",
    icon: <Fish size={24} />,
    image:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Ramen",
    text: "Warm noodle bowls for every mood",
    icon: <Soup size={24} />,
    image:
      "https://images.unsplash.com/photo-1557872943-16a5ac26437e?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Desserts",
    text: "Sweet endings to every meal",
    icon: <CakeSlice size={24} />,
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=900&auto=format&fit=crop",
  },
];

function Categories() {
  return (
    <section className="categories">
      <p className="categories-small">
        <Sparkles size={16} /> Choose your craving
      </p>
      <h2 className="categories-heading">
        Explore <span>Categories</span>
      </h2>
      <p className="categories-text">
        Pick a cuisine and discover recipes made for your taste.
      </p>

      <div className="category-grid">
        {categories.map((category) => (
          <article className="category-card" key={category.name}>
            <img src={category.image} alt={category.name} />
            <div className="category-icon">{category.icon}</div>
            <h3>{category.name}</h3>
            <p>{category.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Categories;