import { useState } from "react"

const Account = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [focusedField, setFocusedField] = useState(null)

  const handleLogin = (e) => {
    e.preventDefault()
    alert("Login system can connect with Supabase Auth")
  }

  const s = {
    page: {
      minHeight: "100vh",
      background: "#080808",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "40px",
      fontFamily: "'DM Sans', sans-serif",
    },
    card: {
      width: "100%",
      maxWidth: "380px",
    },
    eyebrow: {
      fontSize: "10px",
      letterSpacing: "0.3em",
      color: "rgba(255,255,255,0.3)",
      textTransform: "uppercase",
      marginBottom: "14px",
    },
    title: {
      fontFamily: "'Bebas Neue', sans-serif",
      fontSize: "42px",
      letterSpacing: "0.2em",
      color: "#fff",
      lineHeight: 1,
      marginBottom: "6px",
    },
    subtitle: {
      fontSize: "12px",
      color: "rgba(255,255,255,0.35)",
      letterSpacing: "0.06em",
      marginBottom: "40px",
    },
    field: {
      display: "flex",
      flexDirection: "column",
      gap: "8px",
      marginBottom: "20px",
    },
    label: {
      fontSize: "10px",
      letterSpacing: "0.2em",
      textTransform: "uppercase",
      color: "rgba(255,255,255,0.4)",
    },
    input: (id) => ({
      background: focusedField === id
        ? "rgba(255,255,255,0.07)"
        : "rgba(255,255,255,0.04)",
      border: `1px solid ${focusedField === id
        ? "rgba(255,255,255,0.3)"
        : "rgba(255,255,255,0.09)"}`,
      borderRadius: "2px",
      padding: "14px 16px",
      color: "#fff",
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "13px",
      outline: "none",
      transition: "border-color 0.2s, background 0.2s",
      width: "100%",
    }),
    submit: {
      width: "100%",
      marginTop: "8px",
      padding: "15px",
      background: "#fff",
      color: "#000",
      border: "none",
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "11px",
      fontWeight: 500,
      letterSpacing: "0.25em",
      textTransform: "uppercase",
      cursor: "pointer",
      borderRadius: "2px",
    },
    row: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: "24px",
    },
    link: {
      background: "none",
      border: "none",
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "11px",
      letterSpacing: "0.1em",
      color: "rgba(255,255,255,0.3)",
      cursor: "pointer",
      padding: 0,
    },
    divider: {
      display: "flex",
      alignItems: "center",
      gap: "14px",
      margin: "30px 0",
    },
    line: {
      flex: 1,
      height: "1px",
      background: "rgba(255,255,255,0.07)",
    },
    or: {
      fontSize: "10px",
      letterSpacing: "0.2em",
      color: "rgba(255,255,255,0.2)",
      textTransform: "uppercase",
    },
    register: {
      textAlign: "center",
      fontSize: "11px",
      color: "rgba(255,255,255,0.3)",
      letterSpacing: "0.06em",
    },
    registerLink: {
      color: "rgba(255,255,255,0.7)",
      cursor: "pointer",
      borderBottom: "1px solid rgba(255,255,255,0.3)",
      paddingBottom: "1px",
      background: "none",
      border: "none",
      borderBottom: "1px solid rgba(255,255,255,0.3)",
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "11px",
      letterSpacing: "0.06em",
    },
  }

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500&display=swap"
        rel="stylesheet"
      />

      <div style={s.page}>
        <div style={s.card}>

          <div style={s.eyebrow}>Member Portal</div>
          <div style={s.title}>SIGN IN</div>
          <div style={s.subtitle}>Access your orders, wishlist & profile</div>

          <form onSubmit={handleLogin}>

            <div style={s.field}>
              <label style={s.label}>Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField(null)}
                style={s.input("email")}
              />
            </div>

            <div style={s.field}>
              <label style={s.label}>Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setFocusedField("password")}
                onBlur={() => setFocusedField(null)}
                style={s.input("password")}
              />
            </div>

            <button type="submit" style={s.submit}>Enter</button>

          </form>

          <div style={s.row}>
            <button style={s.link}>Forgot password?</button>
            <button style={s.link}>Need help?</button>
          </div>

          <div style={s.divider}>
            <div style={s.line} />
            <span style={s.or}>or</span>
            <div style={s.line} />
          </div>

          <div style={s.register}>
            Don't have an account?{" "}
            <button style={s.registerLink}>Create one</button>
          </div>

        </div>
      </div>
    </>
  )
}

export default Account