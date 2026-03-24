import { useState } from 'react'
import { trackEvent } from '../gtm'

export default function TodoList() {
  const [todos, setTodos] = useState([])
  const [inputText, setInputText] = useState('')

  function addTodo() {
    const text = inputText.trim()
    if (!text) return
    setTodos(prev => [...prev, { id: Date.now(), text, completed: false }])
    trackEvent('todo_added', { todo_text: text })
    setInputText('')
  }

  function toggleTodo(id) {
    setTodos(prev =>
      prev.map(todo => {
        if (todo.id !== id) return todo
        const updated = { ...todo, completed: !todo.completed }
        trackEvent('todo_completed', { todo_text: updated.text, completed: updated.completed })
        return updated
      })
    )
  }

  function deleteTodo(id) {
    const todo = todos.find(t => t.id === id)
    setTodos(prev => prev.filter(t => t.id !== id))
    trackEvent('todo_deleted', { todo_text: todo.text })
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') addTodo()
  }

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
        <input
          type="text"
          value={inputText}
          onChange={e => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add a new todo..."
          style={{
            flex: 1,
            padding: '8px 12px',
            fontSize: 16,
            border: '1px solid #ccc',
            borderRadius: 4,
          }}
        />
        <button
          onClick={addTodo}
          style={{
            padding: '8px 16px',
            fontSize: 16,
            background: '#0070f3',
            color: '#fff',
            border: 'none',
            borderRadius: 4,
            cursor: 'pointer',
          }}
        >
          Add
        </button>
      </div>

      {todos.length === 0 && (
        <p style={{ color: '#888' }}>No todos yet. Add one above.</p>
      )}

      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {todos.map(todo => (
          <li
            key={todo.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '10px 0',
              borderBottom: '1px solid #eee',
            }}
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
              style={{ width: 18, height: 18, cursor: 'pointer' }}
            />
            <span
              style={{
                flex: 1,
                fontSize: 16,
                textDecoration: todo.completed ? 'line-through' : 'none',
                color: todo.completed ? '#999' : '#000',
              }}
            >
              {todo.text}
            </span>
            <button
              onClick={() => deleteTodo(todo.id)}
              style={{
                padding: '4px 10px',
                fontSize: 14,
                background: 'transparent',
                color: '#c00',
                border: '1px solid #c00',
                borderRadius: 4,
                cursor: 'pointer',
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
