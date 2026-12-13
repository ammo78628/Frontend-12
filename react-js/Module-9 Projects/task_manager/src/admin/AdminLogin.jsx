import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const DEMO_EMAIL = 'admin@taskmanager.com'
const DEMO_PASSWORD = 'Admin@123'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [email, setEmail] = useState(DEMO_EMAIL)
  const [password, setPassword] = useState(DEMO_PASSWORD)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const signIn = (event) => {
    event.preventDefault()
    if (email.trim().toLowerCase() !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
      setError('Those details do not match the demo admin account.')
      return
    }
    setError('')
    navigate('/admin-login/dashboard')
  }

  return (
    <main className="admin-login-page container-fluid d-flex align-items-center justify-content-center py-5">
      <div className="login-card admin-login-card row g-0 overflow-hidden">
        <section className="col-lg-6 login-intro admin-login-intro d-none d-lg-flex flex-column justify-content-between p-5">
          <div className="brand"><span className="brand-mark"><i className="bi bi-check2-square" /></span>Task Manager</div>
          <div><span className="lime-label admin-login-badge">ADMIN WORKSPACE</span><h1 className="display-5 fw-bold mt-3">Plan better.<br />Manage smarter.</h1><p className="text-white-50 mt-3">A clear view of tasks and your team — all in one place.</p></div>
          <small className="text-white-50">© 2026 Task Manager</small>
        </section>
        <section className="col-lg-6 p-4 p-md-5 bg-white admin-login-form">
          <div className="d-lg-none brand mb-4"><span className="brand-mark"><i className="bi bi-check2-square" /></span>Task Manager</div>
          <div className="mb-4"><span className="lime-label admin-login-badge">WELCOME BACK</span><h2 className="fw-bold mt-3 mb-2">Admin Login</h2><p className="text-secondary">Sign in to access your admin dashboard.</p></div>
          <form onSubmit={signIn}>
            <div className="mb-3"><label className="form-label fw-semibold" htmlFor="email">Email address</label><input className="form-control form-control-lg" id="email" type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required /></div>
            <div className="mb-3"><label className="form-label fw-semibold" htmlFor="password">Password</label><div className="input-group input-group-lg"><input className="form-control" id="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required /><button className="btn btn-outline-secondary" type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword((visible) => !visible)}><i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`} /></button></div></div>
            {error && <div className="alert alert-danger mt-3" role="alert">{error}</div>}
            <button className="btn btn-primary btn-lg w-100 mt-3" type="submit">Sign In <i className="bi bi-arrow-right ms-2" /></button>
          </form>
          <div className="demo-hint mt-4"><strong>Demo credentials</strong><br /><span>{DEMO_EMAIL}</span><br /><span>{DEMO_PASSWORD}</span></div>
        </section>
      </div>
    </main>
  )
}

