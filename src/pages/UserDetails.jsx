import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getUserDetails, getUserBlogs, getUserComments } from "../api/api";

export default function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [comments, setComments] = useState([]);

  useEffect(() => {
    getUserDetails(id).then(res => setUser(res.data));
    getUserBlogs(id).then(res => setBlogs(res.data));
    getUserComments(id).then(res => setComments(res.data));
  }, []);

  if (!user) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: 20 }}>
      <h2>{user.name}</h2>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Phone:</b> {user.phone}</p>
      <p><b>Website:</b> {user.website}</p>

      <h3>User Blogs</h3>
      {blogs.map(b => (
        <p key={b.id}>{b.title}</p>
      ))}

      <h3>User Comments</h3>
      {comments.map(c => (
        <p key={c.id}>{c.body}</p>
      ))}
    </div>
  );
}
