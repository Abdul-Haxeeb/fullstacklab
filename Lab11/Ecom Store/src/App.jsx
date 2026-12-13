import { useEffect, useState } from 'react'
import { api } from './api'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Catalog from './components/Catalog'
import Reviews from './components/Reviews'
import AddProduct from './components/AddProduct'
import Cart from './components/Cart'

export default function App() {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState({ items: [], total: 0 })
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [savingCart, setSavingCart] = useState(false)
  const [cartError, setCartError] = useState('')

  useEffect(() => {
    async function loadStore() {
      try {
        const [catalog, basket] = await Promise.all([api('/products'), api('/cart')])
        setProducts(catalog)
        setCart(basket)
      } catch (error) {
        setLoadError(error.message)
      } finally {
        setLoading(false)
      }
    }
    loadStore()
  }, [])

  async function addProduct(product) {
    const result = await api('/products', 'POST', product)
    setProducts(previous => [result.product, ...previous])
  }

  async function saveCart(path, method, data) {
    setSavingCart(true)
    setCartError('')
    try {
      await api(path, method, data)
      setCart(await api('/cart'))
    } catch (error) {
      setCartError(error.message)
    } finally {
      setSavingCart(false)
    }
  }

  function addToCart(product) {
    saveCart('/cart', 'POST', { productName: product.name, quantity: 1 })
  }

  function changeQuantity(id, quantity) {
    if (quantity === 0) {
      saveCart('/cart/' + id, 'DELETE')
    } else {
      saveCart('/cart/' + id, 'PATCH', { quantity })
    }
  }

  const count = cart.items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <>
      <Navbar count={count} />
      <main>
        <Hero />
        {loading && <p className="text-center my-5" role="status">Loading the store…</p>}
        {loadError && (
          <div className="container alert alert-danger my-4" role="alert">
            {loadError} <button className="btn btn-link" onClick={() => location.reload()}>Retry</button>
          </div>
        )}
        {!loading && !loadError && (
          <Catalog products={products} onAdd={addToCart} savingCart={savingCart} />
        )}
        <Reviews />
      </main>
      <AddProduct onPublish={addProduct} disabled={loading || Boolean(loadError)} />
      <Cart items={cart.items} total={cart.total} onChange={changeQuantity}
        busy={loading || savingCart} error={loadError || cartError} />
    </>
  )
}
