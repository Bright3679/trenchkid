import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useCart } from '../context/CartContext'
import './Shop.css'

const Shop = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [selectedSize, setSelectedSize] = useState('')
  const { addToCart } = useCart()

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('in_stock', true)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching products:', error)
    } else {
      setProducts(data)
    }
    setLoading(false)
  }

  const handleAddToCart = (product) => {
    setSelectedProduct(product)
    setSelectedSize('')
  }

  const confirmAddToCart = () => {
    if (selectedSize && selectedProduct) {
      addToCart(selectedProduct, selectedSize)
      setSelectedProduct(null)
      setSelectedSize('')
    }
  }

  if (loading) {
    return (
      <section className="shop-section">
        <div className="loading">Loading products...</div>
      </section>
    )
  }

  return (
    <section className="shop-section">
      <div className="shop-header">
        <h2>Shop Collection</h2>
        <p>Curated pieces for the modern wardrobe</p>
      </div>

      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img src={product.image_url} alt={product.name} />
              <button
                className="quick-add"
                onClick={() => handleAddToCart(product)}
              >
                Add to Cart
              </button>
            </div>
            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="product-category">{product.category}</p>
              <p className="product-price">${product.price}</p>
            </div>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div className="size-modal" onClick={() => setSelectedProduct(null)}>
          <div className="size-modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setSelectedProduct(null)}>×</button>
            <h3>Select Size</h3>
            <p className="modal-product-name">{selectedProduct.name}</p>
            <div className="size-options">
              {selectedProduct.sizes.map(size => (
                <button
                  key={size}
                  className={`size-btn ${selectedSize === size ? 'selected' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
            <button
              className="confirm-add"
              onClick={confirmAddToCart}
              disabled={!selectedSize}
            >
              Add to Cart
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

export default Shop
