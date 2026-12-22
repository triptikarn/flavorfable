import "./BlogDetail.css";
import { Calendar, MapPin, ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { blogs } from "../data/blogs";

function BlogDetail() {
  const { id } = useParams();
  const blog = blogs.find((item) => item.id === id);

  if (!blog) {
    return <p className="blog-detail-empty">Story not found.</p>;
  }

  return (
    <section className="blog-detail">
      <Link to="/blog" className="blog-detail-back">
        <ArrowLeft size={17} /> Back to Blog
      </Link>

      <img src={blog.image} alt={blog.title} className="blog-detail-image" />

      <div className="blog-detail-meta">
        <span>
          <Calendar size={17} /> {blog.season}
        </span>
        <span>
          <MapPin size={17} /> {blog.place}
        </span>
      </div>

      <h2>{blog.title}</h2>

      <p className="blog-detail-text">{blog.description}</p>
    </section>
  );
}

export default BlogDetail;