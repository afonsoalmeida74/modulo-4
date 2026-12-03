import React from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

function ProductCard({ name, price, category, image, variant = 'normal' }) {
  return <article className="card">
    <img src={image} alt={name} style={{width:'100%', height:140, objectFit:'cover', borderRadius:8}} />
    <h2>{name}</h2><p>Categoria: {category}</p>
    <strong>{price.toFixed(2)} €</strong>
    <p>Variante: {variant}</p>
  </article>
}
function App() {
  const products = [
    {id:1, name:'Portátil', price:799.99, category:'Informática', image:'https://placehold.co/400x250?text=Portatil', variant:'destaque'},
    {id:2, name:'Auscultadores', price:49.90, category:'Áudio', image:'https://placehold.co/400x250?text=Auscultadores', variant:'normal'},
    {id:3, name:'Teclado', price:29.50, category:'Acessórios', image:'https://placehold.co/400x250?text=Teclado', variant:'compacto'}
  ]
  return <><header><h1>Produtos</h1></header><main className="grid">
    {products.map(p => <ProductCard key={p.id} {...p} />)}
  </main></>
}
createRoot(document.getElementById('root')).render(<App />)
