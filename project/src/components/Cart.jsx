import { useCart } from "../context/CartContext"

const Cart = ({ onCheckout }) => {

  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    totalPrice
  } = useCart()

  if (!isCartOpen) return null

  const styles = {

    overlay:{
      position:"fixed",
      inset:0,
      background:"rgba(0,0,0,0.55)",
      backdropFilter:"blur(8px)",
      display:"flex",
      justifyContent:"flex-end",
      zIndex:2000
    },

    panel:{
      width:"420px",
      height:"100%",
      background:"#0a0a0a",
      display:"flex",
      flexDirection:"column",
      boxShadow:"-20px 0 60px rgba(0,0,0,0.6)"
    },

    header:{
      display:"flex",
      justifyContent:"space-between",
      alignItems:"center",
      padding:"22px",
      borderBottom:"1px solid rgba(255,255,255,0.06)"
    },

    title:{
      fontSize:"18px",
      letterSpacing:"0.08em",
      color:"#fff"
    },

    close:{
      background:"none",
      border:"none",
      fontSize:"22px",
      color:"#ccc",
      cursor:"pointer"
    },

    items:{
      flex:1,
      overflowY:"auto",
      padding:"22px",
      display:"flex",
      flexDirection:"column",
      gap:"18px"
    },

    item:{
      display:"flex",
      gap:"14px",
      background:"#141414",
      padding:"12px",
      borderRadius:"8px",
      position:"relative"
    },

    image:{
      width:"72px",
      height:"72px",
      objectFit:"cover",
      borderRadius:"6px"
    },

    details:{
      flex:1,
      display:"flex",
      flexDirection:"column",
      gap:"3px"
    },

    name:{
      fontSize:"14px",
      color:"#fff",
      fontWeight:"500"
    },

    size:{
      fontSize:"12px",
      color:"#9f9f9f"
    },

    price:{
      fontSize:"13px",
      color:"#eaeaea"
    },

    quantity:{
      display:"flex",
      alignItems:"center",
      gap:"10px",
      marginTop:"6px"
    },

    qtyBtn:{
      width:"26px",
      height:"26px",
      borderRadius:"4px",
      border:"1px solid rgba(255,255,255,0.08)",
      background:"#1d1d1d",
      color:"#fff",
      cursor:"pointer"
    },

    qtyNumber:{
      fontSize:"13px",
      color:"#fff"
    },

    remove:{
      position:"absolute",
      top:"6px",
      right:"8px",
      border:"none",
      background:"none",
      color:"#777",
      fontSize:"18px",
      cursor:"pointer"
    },

    footer:{
      padding:"22px",
      borderTop:"1px solid rgba(255,255,255,0.06)"
    },

    total:{
      display:"flex",
      justifyContent:"space-between",
      marginBottom:"16px",
      fontSize:"15px",
      color:"#fff"
    },

    totalAmount:{
      fontWeight:"600"
    },

    checkout:{
      width:"100%",
      padding:"14px",
      borderRadius:"6px",
      border:"none",
      background:"#ffffff",
      color:"#000",
      fontWeight:"600",
      cursor:"pointer",
      letterSpacing:"0.04em"
    },

    empty:{
      flex:1,
      display:"flex",
      flexDirection:"column",
      justifyContent:"center",
      alignItems:"center",
      color:"#999",
      gap:"8px"
    },

    emptyTitle:{
      fontSize:"16px",
      color:"#ddd"
    },

    emptyText:{
      fontSize:"13px"
    }

  }

  return(

    <div style={styles.overlay} onClick={()=>setIsCartOpen(false)}>

      <div style={styles.panel} onClick={(e)=>e.stopPropagation()}>

        <div style={styles.header}>
          <div style={styles.title}>YOUR CART</div>
          <button style={styles.close} onClick={()=>setIsCartOpen(false)}>×</button>
        </div>

        {cartItems.length === 0 ? (

          <div style={styles.empty}>
            <div style={styles.emptyTitle}>Your cart is empty</div>
            <div style={styles.emptyText}>
              Add something from the shop
            </div>
          </div>

        ) : (

          <>
            <div style={styles.items}>

              {cartItems.map(item => (

                <div
                  key={`${item.id}-${item.size}`}
                  style={styles.item}
                >

                  <img
                    src={item.image_url}
                    alt={item.name}
                    style={styles.image}
                  />

                  <div style={styles.details}>

                    <div style={styles.name}>
                      {item.name}
                    </div>

                    <div style={styles.size}>
                      Size: {item.size}
                    </div>

                    <div style={styles.price}>
                      ${item.price}
                    </div>

                    <div style={styles.quantity}>

                      <button
                        style={styles.qtyBtn}
                        onClick={() =>
                          updateQuantity(item.id,item.size,item.quantity-1)
                        }
                      >
                        -
                      </button>

                      <span style={styles.qtyNumber}>
                        {item.quantity}
                      </span>

                      <button
                        style={styles.qtyBtn}
                        onClick={() =>
                          updateQuantity(item.id,item.size,item.quantity+1)
                        }
                      >
                        +
                      </button>

                    </div>

                  </div>

                  <button
                    style={styles.remove}
                    onClick={() =>
                      removeFromCart(item.id,item.size)
                    }
                  >
                    ×
                  </button>

                </div>

              ))}

            </div>

            <div style={styles.footer}>

              <div style={styles.total}>
                <span>Total</span>
                <span style={styles.totalAmount}>
                  ${totalPrice.toFixed(2)}
                </span>
              </div>

              <button
                style={styles.checkout}
                onClick={()=>{
                  setIsCartOpen(false)
                  onCheckout()
                }}
              >
                CHECKOUT
              </button>

            </div>

          </>

        )}

      </div>

    </div>

  )

}

export default Cart