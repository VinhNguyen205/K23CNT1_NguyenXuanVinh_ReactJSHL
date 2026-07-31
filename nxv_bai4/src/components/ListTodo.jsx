import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import './TodoList.css'

function ListTodo() {
  const { todos, setTodos } = useOutletContext()

  const [tuKhoa, setTuKhoa] = useState('')
  const [filterPriority, setFilterPriority] = useState('all')
  const [editId, setEditId] = useState(null)
  const [editText, setEditText] = useState('')

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id))
  }

  const toggleDone = (id) => {
    setTodos(todos.map(t => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  const startEdit = (todo) => {
    setEditId(todo.id)
    setEditText(todo.text)
  }

  const saveEdit = (id) => {
    if (!editText.trim()) return
    setTodos(todos.map(t => (t.id === id ? { ...t, text: editText } : t)))
    setEditId(null)
    setEditText('')
  }

  const cancelEdit = () => {
    setEditId(null)
    setEditText('')
  }

  const changePriority = (id, newPriority) => {
    setTodos(todos.map(t => (t.id === id ? { ...t, priority: newPriority } : t)))
  }

  // Lọc theo từ khóa tìm kiếm trước, rồi lọc tiếp theo priority
  let todosHienThi = todos.filter(t =>
    t.text.toLowerCase().includes(tuKhoa.toLowerCase())
  )
  if (filterPriority !== 'all') {
    todosHienThi = todosHienThi.filter(t => t.priority === filterPriority)
  }

  return (
    <>
    <div className="stats-row">
  <div className="stat-card stat-total">
    <span className="stat-number">{todos.length}</span>
    <span className="stat-label">Tổng công việc</span>
  </div>
  <div className="stat-card stat-done">
    <span className="stat-number">{todos.filter(t => t.done).length}</span>
    <span className="stat-label">Đã hoàn thành</span>
  </div>
  <div className="stat-card stat-pending">
    <span className="stat-number">{todos.filter(t => !t.done).length}</span>
    <span className="stat-label">Còn lại</span>
  </div>
</div>
      <div className="todo-input-row">
        <label>Tìm công việc:</label>
        <input
          type="text"
          value={tuKhoa}
          onChange={(e) => setTuKhoa(e.target.value)}
          placeholder="Nhập tên công việc cần tìm..."
        />
      </div>

      <div className="todo-filter-row">
        <label>Lọc theo mức độ ưu tiên:</label>
        <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}>
          <option value="all">Tất cả</option>
          <option value="high">Cao</option>
          <option value="average">Trung bình</option>
          <option value="low">Thấp</option>
        </select>
      </div>

      <table className="todo-table">
        <thead>
          <tr>
            <th>Mã</th>
            <th>Tên công việc</th>
            <th>Ưu tiên</th>
            <th>Danh mục</th>
            <th>Hạn</th>
            <th>Hoàn thành</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {todosHienThi.length === 0 ? (
            <tr>
              <td colSpan={6} className="todo-empty">Không tìm thấy công việc nào</td>
            </tr>
          ) : (
            todosHienThi.map((todo, index) => (
              <tr key={todo.id} className={todo.done ? 'row-done' : ''}>
                <td>{index + 1}</td>
                <td>
                  {editId === todo.id ? (
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && saveEdit(todo.id)}
                      autoFocus
                    />
                  ) : (
                    <span className={todo.done ? 'text-done' : ''}>{todo.text}</span>
                  )}
                </td>
                <td>
                  <select
                    value={todo.priority}
                    onChange={(e) => changePriority(todo.id, e.target.value)}
                  >
                    <option value="high">Cao</option>
                    <option value="average">Trung bình</option>
                    <option value="low">Thấp</option>
                  </select>
                </td>
                <td>{todo.category}</td>
                <td>{todo.dueDate || '—'}</td>
                <td>
                  <input
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => toggleDone(todo.id)}
                  />
                </td>
                <td className="todo-actions">
                  {editId === todo.id ? (
                    <>
                      <button className="btn btn-save" onClick={() => saveEdit(todo.id)}>Lưu</button>
                      <button className="btn btn-cancel" onClick={cancelEdit}>Hủy</button>
                    </>
                  ) : (
                    <>
                      <button className="btn btn-edit" onClick={() => startEdit(todo)}>Sửa</button>
                      <button className="btn btn-delete" onClick={() => deleteTodo(todo.id)}>Xóa</button>
                    </>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <p className="todo-summary">
        Tổng: {todos.length} · Hoàn thành: {todos.filter(t => t.done).length} · Đang hiển thị: {todosHienThi.length}
      </p>
    </>
  )
}

export default ListTodo