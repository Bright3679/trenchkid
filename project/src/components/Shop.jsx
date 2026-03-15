import { useState, useEffect, useRef } from 'react'
import { supabase } from '../lib/supabase'
import { useCart } from '../context/CartContext'
import '../styles/Shop.css'

const Shop = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [selectedSize, setSelectedSize] = useState('')
  const [filter, setFilter] = useState('ALL')
  const [addedId, setAddedId] = useState(null)
  const { addToCart } = useCart()
  const gridRef = useRef(null)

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

  const categories = ['ALL', ...new Set(products.map(p => p.category?.toUpperCase()).filter(Boolean))]

  const filtered = filter === 'ALL'
    ? products
    : products.filter(p => p.category?.toUpperCase() === filter)

  const handleAddToCart = (product) => {
    setSelectedProduct(product)
    setSelectedSize('')
  }

  const confirmAddToCart = () => {
    if (selectedSize && selectedProduct) {
      addToCart(selectedProduct, selectedSize)
      setAddedId(selectedProduct.id)
      setTimeout(() => setAddedId(null), 1800)
      setSelectedProduct(null)
      setSelectedSize('')
    }
  }

  if (loading) {
    return (
      <section className="shop-section">
        <div className="shop-loader">
          <div className="loader-bar" />
          <span>Loading Collection</span>
        </div>
      </section>
    )
  }

  return (
    <section className="shop-section">

      {/* Header */}
      <div className="shop-header">
        <div className="shop-header-top">
          <span className="shop-eyebrow">SS 2025</span>
          <h2 className="shop-title">Collection</h2>
          <p className="shop-subtitle">Curated pieces for the modern wardrobe</p>
        </div>

        {/* Filter tabs */}
        <div className="shop-filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-tab ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
          <span className="filter-count">{filtered.length} pieces</span>
        </div>
      </div>

      {/* Products grid */}
      <div className="products-grid" ref={gridRef}>
        {filtered.map((product, i) => (
          <article
            key={product.id}
            className={`product-card ${addedId === product.id ? 'just-added' : ''}`}
            style={{ '--i': i }}
          >
            <div className="product-image-wrap">
              <img
                src={product.image_url}
                alt={product.name}
                className="product-img"
                loading="lazy"
              />
              <div className="product-overlay">
                <button
                  className="quick-add-btn"
                  onClick={() => handleAddToCart(product)}
                >
                  <span>Select Size</span>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </button>
              </div>
              {product.is_new && <span className="product-badge">New</span>}
            </div>

            <div className="product-info">
              <div className="product-meta">
                <span className="product-category">{product.category}</span>
              </div>
              <h3 className="product-name">{product.name}</h3>
              <div className="product-footer">
                <span className="product-price">${parseFloat(product.price).toFixed(2)}</span>
                <div className="product-sizes-preview">
                  {product.sizes?.slice(0, 3).map(s => (
                    <span key={s} className="size-dot">{s}</span>
                  ))}
                  {product.sizes?.length > 3 && <span className="size-dot muted">+{product.sizes.length - 3}</span>}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="shop-empty">
          <p>No pieces in this category yet.</p>
        </div>
      )}

      {/* Size selection modal */}
      {selectedProduct && (
        <div className="modal-backdrop" onClick={() => setSelectedProduct(null)}>
          <div className="size-modal" onClick={e => e.stopPropagation()}>

            <button className="modal-close" onClick={() => setSelectedProduct(null)}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>

            <div className="modal-product-preview">
              <img src={selectedProduct.image_url} alt={selectedProduct.name} />
            </div>

            <div className="modal-body">
              <p className="modal-category">{selectedProduct.category}</p>
              <h3 className="modal-name">{selectedProduct.name}</h3>
              <p className="modal-price">${parseFloat(selectedProduct.price).toFixed(2)}</p>

              <div className="modal-sizes-label">Select Size</div>
              <div className="size-grid">
                {selectedProduct.sizes?.map(size => (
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
                className={`confirm-btn ${selectedSize ? 'ready' : ''}`}
                onClick={confirmAddToCart}
                disabled={!selectedSize}
              >
                {selectedSize ? `Add ${selectedSize} to Cart` : 'Choose a Size'}
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  )
}

export default Shop