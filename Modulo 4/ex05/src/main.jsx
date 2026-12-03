import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

function FormField({ label, type = 'text', value, onChange, error }) {
  return <label>{label}
    <input type={type} value={value} onChange={onChange} />
    {error && <small className="error">{error}</small>}
  </label>
}
function App() {
  const [form, setForm] = useState({name:'', email:'', password:''})
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState('')
  function update(field) {
    return e => setForm(current => ({...current, [field]:e.target.value}))
  }
  function handleSubmit(e) {
    e.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'O nome é obrigatório.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Introduz um email válido.'
    if (form.password.length < 6) next.password = 'A palavra-passe deve ter pelo menos 6 caracteres.'
    setErrors(next)
    setSuccess('')
    if (Object.keys(next).length === 0) setSuccess('Registo efetuado com sucesso!')
  }
  return <><header><h1>Registo</h1></header><main className="card">
    <form onSubmit={handleSubmit} noValidate>
      <FormField label="Nome" value={form.name} onChange={update('name')} error={errors.name} />
      <FormField label="Email" type="email" value={form.email} onChange={update('email')} error={errors.email} />
      <FormField label="Palavra-passe" type="password" value={form.password} onChange={update('password')} error={errors.password} />
      <button type="submit">Registar</button>
    </form>
    {success && <p>{success}</p>}
  </main></>
}
createRoot(document.getElementById('root')).render(<App />)
