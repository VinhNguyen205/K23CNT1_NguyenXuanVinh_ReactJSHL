import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Layout from './components/Layout'
import ListTodo from './components/ListTodo'
import AddTodo from './components/AddTodo'

function App() {
  const [todos, setTodos] = useState(() => {
    const data = JSON.parse(localStorage.getItem('todos'))
    if (data) return data
    return [
      { id: 1, text: 'Đăng ký học phần react', priority: 'average', category: 'study', done: false },
    ]
  })

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  useEffect(() => {
    const soChuaXong = todos.filter((t) => !t.done).length
    document.title = soChuaXong > 0 ? `(${soChuaXong}) Việc cần làm` : 'Việc cần làm'
  }, [todos])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout todos={todos} setTodos={setTodos} />}>
          <Route index element={<ListTodo />} />
          <Route path="add" element={<AddTodo />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App