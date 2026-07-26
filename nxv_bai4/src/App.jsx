import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import ListTodo from './components/ListTodo'

function App() {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState('average')
  const [category, setCategory] = useState('study')

  const [todos, setTodos] = useState(() => {
    const data = JSON.parse(localStorage.getItem('todos'))
    if (data) return data
    return [
      { id: 1, text: 'Đăng ký học phần react', priority: 'average', category: 'study', done: false },
    ]
  })

  // Đồng bộ todos xuống localStorage mỗi khi todos thay đổi
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  // Cập nhật tiêu đề tab theo số công việc chưa hoàn thành
  useEffect(() => {
    const soChuaXong = todos.filter((t) => !t.done).length
    document.title = soChuaXong > 0 ? `(${soChuaXong}) Việc cần làm` : 'Việc cần làm'
  }, [todos])

  const addTodo = () => {
    // Nếu chưa nhập công việc thì thoát hàm
    if (!text.trim()) return

    // Nếu nhập công việc thì thêm mới
    let id
    if (todos.length === 0) id = 1
    else id = Math.max(...todos.map((t) => t.id)) + 1

    setTodos([...todos, { id, text, priority, category, done: false }])
    setText('')
    setPriority('average')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') addTodo()
  }

  return (
    <BrowserRouter>
      <div className="todo-container">
        <h1 className="todo-title">Danh sách công việc</h1>

        <div className="todo-input-row">
          <label>Thêm công việc:</label>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Nhập tên công việc..."
          />
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="high">Cao</option>
            <option value="average">Trung bình</option>
            <option value="low">Thấp</option>
          </select>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="study">Học tập</option>
            <option value="work">Công việc</option>
            <option value="personal">Cá nhân</option>
          </select>
          <button className="btn btn-add" onClick={addTodo}>
            Thêm công việc
          </button>
        </div>

        <Routes>
          <Route path="/" element={<ListTodo todos={todos} setTodos={setTodos} />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App