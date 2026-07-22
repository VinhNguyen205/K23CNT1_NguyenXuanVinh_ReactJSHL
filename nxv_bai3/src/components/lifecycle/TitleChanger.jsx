import { useState, useEffect } from "react";

function TitleChanger() {
  const [tenTrang, setTenTrang] = useState("");

  useEffect(() => {
    if (tenTrang.trim()) {
      document.title = tenTrang;
    }

    return () => {
      document.title = "React App";
    };
  }, [tenTrang]);

  return (
    <div>
      <h2>Đổi tiêu đề trang</h2>
      <input
        placeholder="Nhập tên trang..."
        value={tenTrang}
        onChange={(e) => setTenTrang(e.target.value)}
      />
      <p>Preview tab: "{tenTrang || "React App"}"</p>
    </div>
  );
}

export default TitleChanger;