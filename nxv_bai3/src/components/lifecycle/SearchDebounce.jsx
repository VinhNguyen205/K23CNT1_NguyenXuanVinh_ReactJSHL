import { useState, useEffect } from "react";

function SearchDebounce() {
  const [keyword, setKeyword] = useState("");
  const [allUsers, setAllUsers] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  // Lấy toàn bộ user 1 lần khi mount
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setAllUsers(data));
  }, []);

  // Debounce khi keyword đổi
  useEffect(() => {
    if (!keyword.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    const timer = setTimeout(() => {
      const found = allUsers.filter((u) =>
        u.name.toLowerCase().includes(keyword.toLowerCase())
      );
      setResults(found);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [keyword, allUsers]);

  return (
    <div>
      <h2>Tìm kiếm Debounce</h2>
      <input
        placeholder="Nhập tên user..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      {loading && <p>⏳ Đang tìm...</p>}

      <ul>
        {results.map((u) => (
          <li key={u.id}>
            {u.name} - {u.email} - {u.company.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SearchDebounce;