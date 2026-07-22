import { useState, useEffect } from "react";

function PostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lanTai, setLanTai] = useState(0);

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data.slice(0, 10));
        setLoading(false);
      })
      .catch((err) => {
        setError("Lỗi tải dữ liệu: " + err.message);
        setLoading(false);
      });
  }, [lanTai]);

  return (
    <div>
      <h2>Danh sách bài viết</h2>
      <button onClick={() => setLanTai(lanTai + 1)}>Tải lại</button>

      {loading && <p>⏳ Đang tải...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading &&
        !error &&
        posts.map((post) => (
          <div key={post.id} style={{ border: "1px solid #ccc", margin: 8, padding: 8 }}>
            <span style={{ background: "#eee", padding: "2px 6px" }}>
              User {post.userId}
            </span>
            <h4>{post.title}</h4>
            <p>{post.body}</p>
          </div>
        ))}
    </div>
  );
}

export default PostList;