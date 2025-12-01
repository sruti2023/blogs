import { useEffect, useState } from "react";
import { getAllBlogs } from "../api/api";
import { Link } from "react-router-dom";

export default function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("asc");

  useEffect(() => {
    getAllBlogs().then(res => setBlogs(res.data));
  }, []);

  const filtered = blogs
    .filter(b => b.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => sort === "asc"
      ? a.title.localeCompare(b.title)
      : b.title.localeCompare(a.title)
    );

  return (
    <div style={{ padding: 20 }}>
      <h2>Blogs</h2>

      <input
        type="text"
        placeholder="Search title..."
        onChange={e => setSearch(e.target.value)}
      />

      <select onChange={e => setSort(e.target.value)}>
        <option value="asc">Sort A-Z</option>
        <option value="desc">Sort Z-A</option>
      </select>

      <ul>
        {filtered.map(blog => (
          <li key={blog.id}>
            <Link to={`/blogs/${blog.id}`}>
              {blog.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
