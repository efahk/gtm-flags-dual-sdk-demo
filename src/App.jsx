import { useEffect, useState } from 'react'
import { initGTM, trackEvent } from './gtm'
import { initMixpanel, mixpanelFlags } from './mixpanel'
import TodoList from './components/TodoList'

export default function App() {
  const [username, setUsername] = useState('')

  useEffect(() => {
    initGTM()
    initMixpanel()
    trackEvent('page_view')
  }, [])

  function handleLogin() {
    if (!username) return
    // This depends on how identify is currently being handled with the customer's GTM instance. If there is already an identify() tag configured, this wouldn't be necessary. 
    window.mixpanel?.identify(username)

    // Trigger identify on the second SDK to sync flags for the new user ID
    mixpanelFlags.identify(username)
  }

  return (
    <div style={{ maxWidth: 600, margin: '40px auto', padding: '0 16px', fontFamily: 'sans-serif' }}>
      <h1 style={{ marginBottom: 24 }}>Todo List</h1>
      <div style={{ marginBottom: 24, display: 'flex', gap: 8 }}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          style={{ padding: '6px 10px', fontSize: 14 }}
        />
        <button onClick={handleLogin} style={{ padding: '6px 12px', fontSize: 14 }}>
          Login
        </button>
      </div>
      <TodoList />
    </div>
  )
}
