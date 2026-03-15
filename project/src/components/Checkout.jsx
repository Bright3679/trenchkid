import { useState } from "react"
import { useCart } from "../context/CartContext"
import { supabase } from "../lib/supabase"

const Checkout = ({ onClose }) => {

  const { cartItems, totalPrice, clearCart } = useCart()

  const [formData, setFormData] = useState({
    name:"",
    email:"",
    phone:"",
    address:"",
    city:"",
    zipCode:""
  })

  const [processing,setProcessing] = useState(false)
  const [orderComplete,setOrderComplete] = useState(false)

  const handleChange = (e)=>{
    setFormData({
      ...formData,
      [e.target.name]:e.target.value
    })
  }

  const handleSubmit = async (e)=>{
    e.preventDefault()
    setProcessing(true)

    const orderData = {
      customer_name:formData.name,
      customer_email:formData.email,
      customer_phone:formData.phone,
      shipping_address:`${formData.address}, ${formData.city}, ${formData.zipCode}`,
      total_amount:totalPrice,
      status:"pending",
      items:cartItems
    }

    const { error } = await supabase
      .from("orders")
      .insert([orderData])

    if(error){
      alert("Order failed")
      setProcessing(false)
    }else{
      setOrderComplete(true)
      setProcessing(false)

      setTimeout(()=>{
        clearCart()
        onClose()
      },3000)
    }
  }

  const handlePayment = () => {

    const options = {
      key: "YOUR_RAZORPAY_KEY",
      amount: totalPrice * 100,
      currency: "INR",
      name: "TRENCHKID",
      description: "Order Payment",
  
      handler: function (response) {
  
        alert("Payment Successful")
  
        clearCart()
        onClose()
  
      },
  
      prefill: {
        name: formData.name,
        email: formData.email,
        contact: formData.phone
      },
  
      theme: {
        color: "#000000"
      }
    }
  
    const rzp = new window.Razorpay(options)
  
    rzp.open()
  
  }

  const styles = {

    overlay:{
      position:"fixed",
      inset:0,
      background:"rgba(0,0,0,0.65)",
      backdropFilter:"blur(6px)",
      display:"flex",
      alignItems:"center",
      justifyContent:"center",
      zIndex:2000
    },

    panel:{
      width:"95%",
      maxWidth:"900px",
      maxHeight:"90vh",
      overflowY:"auto",
      background:"#0f1117",
      borderRadius:"16px",
      padding:"30px",
      color:"white",
      boxShadow:"0 20px 60px rgba(0,0,0,0.6)"
    },

    header:{
      display:"flex",
      justifyContent:"space-between",
      alignItems:"center",
      marginBottom:"20px"
    },

    close:{
      background:"none",
      border:"none",
      fontSize:"24px",
      color:"white",
      cursor:"pointer"
    },

    layout:{
      display:"grid",
      gridTemplateColumns:"1fr 1fr",
      gap:"30px"
    },

    summaryBox:{
      background:"#141823",
      padding:"20px",
      borderRadius:"10px"
    },

    item:{
      display:"flex",
      justifyContent:"space-between",
      marginBottom:"10px",
      fontSize:"14px"
    },

    total:{
      marginTop:"15px",
      borderTop:"1px solid rgba(255,255,255,0.1)",
      paddingTop:"10px",
      fontWeight:"bold",
      display:"flex",
      justifyContent:"space-between"
    },

    form:{
      display:"flex",
      flexDirection:"column",
      gap:"12px"
    },

    input:{
      padding:"12px",
      borderRadius:"8px",
      border:"1px solid rgba(255,255,255,0.1)",
      background:"#0c0e14",
      color:"white",
      outline:"none"
    },

    row:{
      display:"grid",
      gridTemplateColumns:"1fr 1fr",
      gap:"10px"
    },

    button:{
      marginTop:"10px",
      padding:"14px",
      borderRadius:"8px",
      border:"none",
      background:"#5c6cff",
      color:"white",
      fontWeight:"bold",
      cursor:"pointer",
      transition:"0.2s"
    },

    success:{
      textAlign:"center",
      padding:"40px"
    },

    successIcon:{
      fontSize:"60px",
      color:"#4ade80"
    }

  }

  return(
    <div style={styles.overlay} onClick={onClose}>

      <div style={styles.panel} onClick={(e)=>e.stopPropagation()}>

        <div style={styles.header}>
          <h2>Checkout</h2>
          <button style={styles.close} onClick={onClose}>×</button>
        </div>

        {orderComplete ? (

          <div style={styles.success}>
            <div style={styles.successIcon}>✓</div>
            <h3>Order Placed Successfully</h3>
            <p>Confirmation sent to {formData.email}</p>
          </div>

        ) : (

          <div style={styles.layout}>

            {/* ORDER SUMMARY */}

            <div style={styles.summaryBox}>
              <h3>Order Summary</h3>

              {cartItems.map(item=>(
                <div
                  key={`${item.id}-${item.size}`}
                  style={styles.item}
                >
                  <span>
                    {item.name} ({item.size}) × {item.quantity}
                  </span>

                  <span>
                    ${(item.price*item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}

              <div style={styles.total}>
                <span>Total</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>

            </div>

            {/* FORM */}

            <form style={styles.form} onSubmit={handleSubmit}>

              <h3>Shipping Info</h3>

              <input
                style={styles.input}
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                style={styles.input}
                name="email"
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <input
                style={styles.input}
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />

              <input
                style={styles.input}
                name="address"
                placeholder="Street Address"
                value={formData.address}
                onChange={handleChange}
                required
              />

              <div style={styles.row}>

                <input
                  style={styles.input}
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />

                <input
                  style={styles.input}
                  name="zipCode"
                  placeholder="ZIP Code"
                  value={formData.zipCode}
                  onChange={handleChange}
                  required
                />

              </div>

              <button
  type="button"
  onClick={handlePayment}
>
  Pay with Razorpay
</button>

            </form>

          </div>

        )}

      </div>

    </div>
  )
}

export default Checkout