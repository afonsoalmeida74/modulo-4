import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

function App() {
  const [count, setCount] = useState(0)
  const [tasks, setTasks] = useState(['Estudar React'])
  const [newTask, setNewTask] = useState('')

  function addTask(e) {
    e.preventDefault()
    const value = newTask.trim()
    if (!value) return
    setTasks(current => [...current, value])
    setNewTask('')
  }
  function removeTask(index) {
    setTasks(current => current.filter((_, i) => i !== index))
  }

  return <><header><h1>Estado com useState</h1></header><main>
    <section className="card">
      <h2>Contador: {count}</h2>
      <button onClick={() => setCount(c => c - 1)}>Diminuir</button>
      <button onClick={() => setCount(c => c + 1)}>Aumentar</button>
      <button onClick={() => setCount(0)}>Repor</button>
    </section>
    <section className="card" style={{marginTop:18}}>
      <h2>Lista de tarefas</h2>
      <form onSubmit={addTask}>
        <input value={newTask} onChange={e => setNewTask(e.target.value)} placeholder="Nova tarefa" />
        <button type="submit">Adicionar</button>
      </form>
      <ul>{tasks.map((task, index) => <li key={index}>{task}
        <button onClick={() => removeTask(index)}>Remover</button></li>)}</ul>
    </section>
  </main></>
}
createRoot(document.getElementById('root')).render(<App />)
