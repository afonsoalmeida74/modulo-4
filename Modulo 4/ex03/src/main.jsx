import React from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

function Header() { return <header><h1>Loja online</h1><p>Os nossos produtos</p></header> }
function ProductCard({ product }) {
  return <article className="card">
    <img src={product.image} alt={product.name} style={{width:'100%',height:130,objectFit:'cover'}} />
    <h3>{product.name}</h3><p>{product.description}</p><strong>{product.price.toFixed(2)} €</strong>
  </article>
}
function ProductList({ products }) {
  return <section className="grid">{products.map(product =>
    <ProductCard key={product.id} product={product} />
  )}</section>
}
function Footer() { return <footer>© 2026 Loja online</footer> }
function App() {
  const products = [
    {id:1,name:'Rato',description:'Rato sem fios',price:19.99,image:'https://placehold.co/400x250?text=Rato'},
    {id:2,name:'Monitor',description:'Monitor 24 polegadas',price:149.90,image:'https://placehold.co/400x250?text=Monitor'},
    {id:3,name:'Webcam',description:'Câmara HD',price:39.90,image:'https://placehold.co/400x250?text=Webcam'}
  ]
  return <><Header /><main><ProductList products={products} /></main><Footer /></>
}
createRoot(document.getElementById('root')).render(<App />)
