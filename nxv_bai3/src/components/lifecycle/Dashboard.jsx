import { useState, useEffect } from "react";

function Dashboard() {
  const [user, setUser] = useState(null);
  const [online, setOnline] = useState(navigator.onLine);
  const [countdown, setCountdown] = useState(600); // 10:00
  const [history, setHistory] = useState([]);

  // Effect 1: Fetch user khi mount
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users/1")
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setHistory((h) => [...h, "Đã tải thông tin user"]);
      });
  }, []);

  // Effect 2: Theo dõi trạng thái mạng
  useEffect(() => {
    const handleOnline = () => {
      setOnline(true);
      setHistory((h) => [...h, "Mạng: đã kết nối lại"]);
    };
    const handleOffline = () => {
      setOnline(false);
      setHistory((h) => [...h, "Mạng: mất kết nối"]);
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Effect 3: Đếm ngược phiên làm việc
  useEffect(() => {
    if (countdown <= 0) return;

    const interval = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [countdown]);

  const phut = Math.floor(countdown / 60);
  const giay = countdown % 60;

  return (
    <div>
      <h2>Dashboard đa nguồn</h2>

      <h3>👤 User</h3>
      {user ? <p>{user.name} - {user.email}</p> : <p>Đang tải...</p>}

      <h3>🌐 Trạng thái mạng</h3>
      <p>{online ? "✅ Online" : "❌ Offline"}</p>

      <h3>⏱ Phiên làm việc còn lại</h3>
      <p>
        {String(phut).padStart(2, "0")}:{String(giay).padStart(2, "0")}
      </p>

      <h3>📋 Lịch sử hoạt động</h3>
      <ul>
        {history.map((h, i) => (
          <li key={i}>{h}</li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;