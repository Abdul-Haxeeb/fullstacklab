import { Modal } from 'bootstrap'
import { useState } from 'react'

const emptyProduct = {
  name: '',
  price: '',
  category: 'Chains',
  image: '',
  description: ''
}

export default function AddProduct({ onPublish, disabled }) {
  const [form, setForm] = useState(emptyProduct)

  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setError('')
    try {
      await onPublish({
        ...form,
        name: form.name.trim(),
        price: Number(form.price),
        description: form.description.trim()
      })
      setForm(emptyProduct)
      const modal = document.getElementById('addProductModal')
      modal.addEventListener('hidden.bs.modal', () => {
        document.getElementById('newProduct')?.scrollIntoView({
          behavior: 'instant', block: 'center', inline: 'start'
        })
      }, { once: true })
      Modal.getInstance(modal).hide()
    } catch (error) {
      setError(error.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="modal fade" id="addProductModal" tabIndex="-1" aria-labelledby="addTitle">
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content border-0 shadow-lg rounded-4">
          <div className="modal-header p-4">
            <h2 id="addTitle" className="modal-title fs-4 fw-bold">Add New Product</h2>
            <button className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
          </div>
          <form className="modal-body p-4" onSubmit={handleSubmit}>
            {error && <div role="alert" className="alert alert-danger">{error}</div>}
            <fieldset className="row g-3" disabled={disabled || saving}>
              <label className="col-md-6">
                Product Name
                <input className="form-control" name="name" required pattern=".*\S.*"
                  maxLength="80" value={form.name} onChange={handleChange} />
              </label>
              <label className="col-md-6">
                Price (PKR)
                <input className="form-control" name="price" type="number" required
                  min="0" step="0.01" max="99999999.99" value={form.price} onChange={handleChange} />
              </label>
              <label className="col-md-6">
                Category
                <select className="form-select" name="category" value={form.category} onChange={handleChange}>
                  <option>Chains</option>
                  <option>Hand Chains</option>
                  <option>Rings</option>
                  <option>Bracelets</option>
                  <option>Grooming</option>
                </select>
              </label>
              <label className="col-md-6">
                Image URL
                <input className="form-control" name="image" type="url" required
                  placeholder="https://..." pattern="https?://.+" value={form.image} onChange={handleChange} />
              </label>
              <label className="col-12">
                Description
                <textarea className="form-control" name="description" rows="3"
                  value={form.description} onChange={handleChange} />
              </label>
              <div className="col-12 mt-4 d-flex gap-2">
                <button type="button" className="btn btn-outline-secondary w-50 py-2 fw-bold"
                  data-bs-dismiss="modal" onClick={() => { setForm(emptyProduct); setError('') }}>Cancel</button>
                <button className="btn btn-brand-dark w-50 py-2 fw-bold">Publish Product</button>
              </div>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  )
}
