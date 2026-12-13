import { useState } from 'react'
import { initialProducts } from './products'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Catalog from './components/Catalog'
import Reviews from './components/Reviews'
import AddProduct from './components/AddProduct'
import Cart from './components/Cart'

export default function App() {
  const [products, setProducts] = useState(initialProducts)
  const [cart, setCart] = useState([])

  function addProduct(product) {
    setProducts(previous => [
      { ...product, id: previous.length + 1, reviews: 0 },
      ...previous
    ])
  }

  function addToCart(product) {
    setCart(previous => {
      const existing = previous.find(item => item.id === product.id)
      if (!existing) {
        return [...previous, { ...product, quantity: 1 }]
      }

      return previous.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      )
    })
  }

  function changeQuantity(id, quantity) {
    if (quantity === 0) {
      setCart(previous => previous.filter(item => item.id !== id))
    } else {
      setCart(previous => previous.map(item =>
        item.id === id ? { ...item, quantity } : item
      ))
    }
  }

  const count = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <>
      <Navbar count={count} />
      <main>
        <Hero />
        <Catalog products={products} onAdd={addToCart} />
        <Reviews />
      </main>
      <AddProduct onPublish={addProduct} />
      <Cart items={cart} onChange={changeQuantity} />
    </>
  )
}
