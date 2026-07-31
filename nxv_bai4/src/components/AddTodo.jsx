import { useState } from 'react'
import { useNavigate, useOutletContext } from 'react-router-dom'

function AddTodo() {
  const { todos, setTodos } = useOutletContext()
  const navigate = useNavigate()

  const [text, setText] = useState('')
  const [priority, setPriority] = useState('average')
  const [category, setCategory] = useState('study')
  const [description, setDescription] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [loi, setLoi] = useState('')

  const addTodo = () => {
    if (!text.trim()) {
      setLoi('Vui lòng nhập tên công việc')
      return
    }

    let id
    if (todos.length === 0) id = 1
    else id = Math.max(...todos.map(t => t.id)) + 1

    setTodos([
      ...todos,
      {
        id,
        text: text.trim(),
        priority,
        category,
        description: description.trim(),
        dueDate,
        done: false,
      },
    ])

    navigate('/')
  }

  return (
    <div className="add-todo-form">
      <h2>Thêm công việc mới</h2>

      <div className="form-group">
        <label>Tên công việc <span className="required">*</span></label>
        <input
          type="text"
          value={text}
          onChange={(e) => {
            setText(e.target.value)
            if (loi) setLoi('')
          }}
          placeholder="VD: Hoàn thành đồ án tốt nghiệp"
          autoFocus
        />
        {loi && <p className="form-error">{loi}</p>}
      </div>

      <div className="form-group">
        <label>Mô tả chi tiết</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Ghi chú thêm về công việc này (không bắt buộc)..."
          rows={3}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Mức độ ưu tiên</label>
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="high">🔴 Cao</option>
            <option value="average">🟡 Trung bình</option>
            <option value="low">🟢 Thấp</option>
          </select>
        </div>

        <div className="form-group">
          <label>Danh mục</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="study">📚 Học tập</option>
            <option value="work">💼 Công việc</option>
            <option value="personal">🏡 Cá nhân</option>
            <option value="other">📌 Khác</option>
          </select>
        </div>

        <div className="form-group">
          <label>Hạn hoàn thành</label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>
      </div>

      <div className="form-actions">
        <button className="btn btn-add" onClick={addTodo}>Lưu công việc</button>
        <button className="btn btn-cancel" onClick={() => navigate('/')}>Hủy</button>
      </div>
    </div>
  )
}

export default AddTodo