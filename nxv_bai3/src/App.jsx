import { useState } from "react";

import TrafficLight from "./components/state/TrafficLight";
import Calculator from "./components/state/Calculator";
import StudentManager from "./components/state/StudentManager";
import ProductFilter from "./components/state/ProductFilter";
import ShoppingCart from "./components/state/ShoppingCart";

import DigitalClock from "./components/lifecycle/DigitalClock";
import TitleChanger from "./components/lifecycle/TitleChanger";
import PostList from "./components/lifecycle/PostList";
import MouseTracker from "./components/lifecycle/MouseTracker";
import SearchDebounce from "./components/lifecycle/SearchDebounce";
import Dashboard from "./components/lifecycle/Dashboard";

const baiTaps = [
  { id: "s1", ten: "State - BT1: Đèn giao thông", Component: TrafficLight },
  { id: "s2", ten: "State - BT2: Máy tính", Component: Calculator },
  { id: "s3", ten: "State - BT3: Quản lý sinh viên", Component: StudentManager },
  { id: "s4", ten: "State - BT4: Bộ lọc sản phẩm", Component: ProductFilter },
  { id: "s5", ten: "State - BT5: Giỏ hàng hoàn chỉnh", Component: ShoppingCart },
  { id: "l1", ten: "Lifecycle - BT1: Đồng hồ số", Component: DigitalClock },
  { id: "l2", ten: "Lifecycle - BT2: Đổi tiêu đề trang", Component: TitleChanger },
  { id: "l3", ten: "Lifecycle - BT3: Fetch bài viết", Component: PostList },
  { id: "l4", ten: "Lifecycle - BT4: Theo dõi chuột", Component: MouseTracker },
  { id: "l5", ten: "Lifecycle - BT5: Tìm kiếm Debounce", Component: SearchDebounce },
  { id: "l6", ten: "Lifecycle - BT6: Dashboard đa nguồn", Component: Dashboard },
];

function App() {
  const [current, setCurrent] = useState(baiTaps[0].id);
  const baiDangChon = baiTaps.find((b) => b.id === current);
  const ComponentDangChon = baiDangChon.Component;

  return (
    <div style={{ display: "flex" }}>
      <div style={{ width: 250, borderRight: "1px solid #ccc", padding: 10 }}>
        <h3>Danh sách bài tập</h3>
        {baiTaps.map((b) => (
          <div key={b.id} style={{ marginBottom: 6 }}>
            <button
  onClick={() => setCurrent(b.id)}
  style={{
    width: "100%",
    textAlign: "left",
    fontWeight: current === b.id ? "bold" : "normal",
    background: current === b.id ? "#eee" : "white",
    color: "black",
    padding: "6px 10px",
    border: "1px solid #ccc",
    cursor: "pointer",
  }}
>
  {b.ten}
</button>
          </div>
        ))}
      </div>

      <div style={{ flex: 1, padding: 20 }}>
        <ComponentDangChon />
      </div>
    </div>
  );
}

export default App;