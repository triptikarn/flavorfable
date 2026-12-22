import "./Blog.css";
import { Calendar, MapPin, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { blogs } from "../data/blogs";

function Blog() {
  return (
    <section className="blog">
      <p className="blog-small">
        <Sparkles size={16} /> Food stories
      </p>

      <h2 className="blog-heading">
        Dish, <span>Season</span> and Place
      </h2>

      <p className="blog-text">
        Which dish tastes best in which season, and in which corner of your
        home — balcony, terrace, dining table or a cozy room.
      </p>

      <div className="blog-grid">
        {blogs.map((blog) => (
          <article className="blog-card" key={blog.id}>
            <Link to={`/blog/${blog.id}`}>
              <img src={blog.image} alt={blog.title} />
            </Link>

            <div className="blog-body">
              <div className="blog-meta">
                <span>
                  <Calendar size={16} /> {blog.season}
                </span>
                <span>
                  <MapPin size={16} /> {blog.place}
                </span>
              </div>

              <h3>{blog.title}</h3>
              <p>{blog.text}</p>

              <Link to={`/blog/${blog.id}`} className="blog-button">
                Description <ArrowRight size={17} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Blog;