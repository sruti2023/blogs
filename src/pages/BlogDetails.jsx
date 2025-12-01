import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getBlogComments, getAllBlogs } from "../api/api";

export default function BlogDetails() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [comments, setComments] = useState([]);

  useEffect(() => {
    getAllBlogs().then(res =>
      setBlog(res.data.find(b => b.id == id))
    );

    getBlogComments(id).then(res =>
      setComments(res.data)
    );
  }, []);

  if (!blog) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: 20 }}>
      <h2>{blog.title}</h2>
      <p>{blog.body}</p>

      <h3>Comments</h3>
      {comments.map(c => (
        <p key={c.id} style={{ borderBottom: "1px solid #ccc", padding: 10 }}>
          <strong>{c.email}</strong>: {c.body}
        </p>
      ))}
    </div>
  );
}
