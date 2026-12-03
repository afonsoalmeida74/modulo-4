import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link, useParams } from 'react-router-dom'
import './style.css'

const products = [
  {id:1, name:'Portátil', description:'Computador portátil para trabalho e estudo.'},
  {id:2, name:'Rato', description:'Rato sem fios.'},
  {id:3, name:'Monitor', description:'Monitor para computador.'}
]
function Layout({children}) {
  return <><header><h1>Minha loja</h1><nav>
    <Link to="/">Início</Link><Link to="/products">Produtos</Link>
    <Link to="/contact">Contacto</Link><Link to="/about">Sobre</Link>
  </nav></header><main>{children}</main><footer>Exercício React Router</footer></>
}
function Home() { return <h2>Página inicial</h2> }
function Products() {
  return <><h2>Produtos</h2><ul>{products.map(p => <li key={p.id}><Link to={`/products/${p.id}`}>{p.name}</Link></li>)}</ul></>
}
function ProductDetails() {
  const {id} = useParams()
  const product = products.find(p => p.id === Number(id))
  return product ? <><h2>{product.name}</h2><p>{product.description}</p></> : <h2>Produto não encontrado</h2>
}
function Contact() { return <><h2>Contacto</h2><p>contacto@minhaloja.pt</p></> }
function About() { return <><h2>Sobre</h2><p>Esta é uma loja de demonstração.</p></> }
function NotFound() { return <><h2>404</h2><p>Página não encontrada.</p><Link to="/">Voltar ao início</Link></> }
function App() {
  return <BrowserRouter><Routes>
    <Route path="/" element={<Layout><Home /></Layout>} />
    <Route path="/products" element={<Layout><Products /></Layout>} />
    <Route path="/products/:id" element={<Layout><ProductDetails /></Layout>} />
    <Route path="/contact" element={<Layout><Contact /></Layout>} />
    <Route path="/about" element={<Layout><About /></Layout>} />
    <Route path="*" element={<Layout><NotFound /></Layout>} />
  </Routes></BrowserRouter>
}
createRoot(document.getElementById('root')).render(<App />)
