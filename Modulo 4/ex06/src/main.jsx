import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    async function loadUsers() {
      try {
        setLoading(true)
        setError('')
        const response = await fetch('https://jsonplaceholder.typicode.com/users', {signal: controller.signal})
        if (!response.ok) throw new Error('Não foi possível obter os dados.')
        const data = await response.json()
        setUsers(data)
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }
    loadUsers()
    return () => controller.abort()
  }, [])

  return <><header><h1>Utilizadores da API</h1></header><main>
    {loading && <p>A carregar...</p>}
    {error && <p className="error">{error}</p>}
    {!loading && !error && <div className="grid">{users.map(user =>
      <article className="card" key={user.id}><h2>{user.name}</h2><p>{user.email}</p><p>{user.website}</p></article>
    )}</div>}
  </main></>
}
createRoot(document.getElementById('root')).render(<App />)
