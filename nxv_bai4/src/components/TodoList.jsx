import { useState } from "react";
import "./TodoList.css";

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [dangSua, setDangSua] = useState(null); // id đang được sửa
  const [inputSua, setInputSua] = useState("");

  const themCongViec = () => {
    if (!input.trim()) return;
    setTodos([
      ...todos,
      { id: Date.now(), ten: input, hoanThanh: false },
    ]);
    setInput("");
  };

  const xoaCongViec = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const toggleHoanThanh = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, hoanThanh: !t.hoanThanh } : t
      )
    );
  };

  const batDauSua = (todo) => {
    setDangSua(todo.id);
    setInputSua(todo.ten);
  };

  const luuSua = (id) => {
    if (!inputSua.trim()) return;
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, ten: inputSua } : t))
    );
    setDangSua(null);
    setInputSua("");
  };

  const huySua = () => {
    setDangSua(null);
    setInputSua("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") themCongViec();
  };

  return (
    <div className="todo-container">
      <h1 className="todo-title">Danh sách công việc</h1>

      <div className="todo-input-row">
        <label>Thêm công việc:</label>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Nhập tên công việc..."
        />
        <button className="btn btn-add" onClick={themCongViec}>
          Thêm công việc
        </button>
      </div>

      <table className="todo-table">
        <thead>
          <tr>
            <th>Mã</th>
            <th>Tên công việc</th>
            <th>Hoàn thành</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {todos.length === 0 ? (
            <tr>
              <td colSpan={4} className="todo-empty">
                Chưa có công việc nào
              </td>
            </tr>
          ) : (
            todos.map((todo, index) => (
              <tr key={todo.id} className={todo.hoanThanh ? "row-done" : ""}>
                <td>{index + 1}</td>
                <td>
                  {dangSua === todo.id ? (
                    <input
                      type="text"
                      value={inputSua}
                      onChange={(e) => setInputSua(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && luuSua(todo.id)}
                      autoFocus
                    />
                  ) : (
                    <span className={todo.hoanThanh ? "text-done" : ""}>
                      {todo.ten}
                    </span>
                  )}
                </td>
                <td>
                  <input
                    type="checkbox"
                    checked={todo.hoanThanh}
                    onChange={() => toggleHoanThanh(todo.id)}
                  />
                </td>
                <td className="todo-actions">
                  {dangSua === todo.id ? (
                    <>
                      <button className="btn btn-save" onClick={() => luuSua(todo.id)}>
                        Lưu
                      </button>
                      <button className="btn btn-cancel" onClick={huySua}>
                        Hủy
                      </button>
                    </>
                  ) : (
                    <>
                      <button className="btn btn-edit" onClick={() => batDauSua(todo)}>
                        Sửa
                      </button>
                      <button className="btn btn-delete" onClick={() => xoaCongViec(todo.id)}>
                        Xóa
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {todos.length > 0 && (
        <p className="todo-summary">
          Tổng: {todos.length} công việc · Đã hoàn thành:{" "}
          {todos.filter((t) => t.hoanThanh).length}
        </p>
      )}
    </div>
  );
}

export default TodoList;