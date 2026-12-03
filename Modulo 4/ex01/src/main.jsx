import React from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

function Header() { return <header><h1>A minha aplicação React</h1></header> }
function Navigation() {
  return <nav><a href="#inicio">Início</a><a href="#sobre">Sobre</a><a href="#contactos">Contactos</a></nav>
}
function Main() { return <main id="inicio"><h2>Bem-vindo</h2><p>Esta aplicação está organizada em componentes React.</p></main> }
function Footer() { return <footer>Trabalho de Programação WEB</footer> }
function App() { return <><Header /><Navigation /><Main /><Footer /></> }

createRoot(document.getElementById('root')).render(<App />)
