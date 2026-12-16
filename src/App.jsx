import { useState } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Package,
  Phone,
  UserRound,
} from 'lucide-react'
import { ShippingRoutePages } from './shipping/ShippingPages.jsx'
import './App.css'

function Brand() {
  return (
    <Link className="brand" to="/login" aria-label="SENDEN beranda">
      <span className="brand-mark"><Package size={18} strokeWidth={2.5} /></span>
      <span>SENDEN</span>
    </Link>
  )
}

function DeliveryIllustration() {
  return (
    <svg className="delivery-illustration" viewBox="0 0 620 390" role="img" aria-label="Ilustrasi layanan pengiriman antarkota">
      <defs>
        <linearGradient id="sky" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#c8f2e9" />
          <stop offset="1" stopColor="#8ad6d1" />
        </linearGradient>
        <linearGradient id="van" x1="0" x2="1">
          <stop offset="0" stopColor="#ff9a67" />
          <stop offset="1" stopColor="#ff8051" />
        </linearGradient>
      </defs>
      <rect x="34" y="24" width="552" height="330" rx="26" fill="#fff8e4" opacity=".8" />
      <circle cx="472" cy="91" r="37" fill="#ffd47f" />
      <path d="M66 155c35-45 74-43 112-14 40-57 105-45 126 7 41-45 105-25 122 22H72z" fill="#fff" opacity=".75" />
      <path d="M44 255c92-36 185-31 272 1 77 28 158 24 260-14v80H44z" fill="#82d0c4" />
      <path d="M44 294c118-27 228-22 334 7 78 21 146 16 198-1v54H44z" fill="#68bdb6" />
      <path d="M72 319h468" stroke="#f8f2dc" strokeWidth="5" strokeDasharray="17 17" opacity=".8" />
      <g transform="translate(85 108)">
        <path d="M36 112V49h104v63" fill="#ffe1a0" stroke="#2f8790" strokeWidth="5" strokeLinejoin="round" />
        <path d="M47 48V29h80v19M55 29V11m20 18V11m20 18V11m20 18V11" stroke="#2f8790" strokeWidth="5" strokeLinecap="round" />
        <path d="M18 113h139" stroke="#2f8790" strokeWidth="7" strokeLinecap="round" />
        <path d="M57 71h73M57 88h73" stroke="#f6a66f" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g transform="translate(280 145)">
        <path d="M12 108h226l-8-72c-2-17-15-30-32-30h-95L75 30H35c-15 0-23 13-23 28z" fill="url(#van)" stroke="#237a83" strokeWidth="6" strokeLinejoin="round" />
        <path d="M105 16v54h109l-5-40c-1-8-8-14-17-14z" fill="#c6efea" stroke="#237a83" strokeWidth="5" strokeLinejoin="round" />
        <path d="M118 83h96" stroke="#ffd6a2" strokeWidth="5" strokeLinecap="round" />
        <rect x="29" y="77" width="48" height="30" rx="4" fill="#fff0c5" />
        <path d="M33 87h39" stroke="#359fa0" strokeWidth="5" strokeLinecap="round" />
        <circle cx="64" cy="111" r="21" fill="#293d42" />
        <circle cx="64" cy="111" r="9" fill="#d9e8df" />
        <circle cx="190" cy="111" r="21" fill="#293d42" />
        <circle cx="190" cy="111" r="9" fill="#d9e8df" />
        <path d="M13 57H2m242 6h-13" stroke="#ffd47f" strokeWidth="7" strokeLinecap="round" />
      </g>
      <g transform="translate(105 257)" fill="none" stroke="#226f78" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="38" cy="38" r="27" strokeWidth="6" />
        <circle cx="145" cy="38" r="27" strokeWidth="6" />
        <path d="m38 38 34-1 22-35 22 36h29M72 37l-12-34h32M90 2h20m-3 0-8-13m30 47h21" strokeWidth="7" />
        <path d="M77 2h31l17 12" stroke="#ff8c52" strokeWidth="11" />
      </g>
      <path d="M79 249c7-23 16-32 31-37m406 25c-8-20-18-29-34-34" fill="none" stroke="#359fa0" strokeWidth="5" strokeLinecap="round" opacity=".7" />
      <path d="M154 235v-22m-12 9 12-10 12 10" fill="none" stroke="#ff8c52" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function AuthLayout({ children, page }) {
  const isRegister = page === 'register'
  return (
    <main className="auth-page">
      <section className={`auth-card ${isRegister ? 'auth-card-register' : ''}`}>
        <aside className="auth-aside">
          <Brand />
          <div className="aside-copy">
            <div className="illustration-frame"><DeliveryIllustration /></div>
            <p className="eyebrow">ANTARKOTA, TANPA RIBET</p>
            <h1>{isRegister ? <>Mulai kirim<br />dengan mudah.</> : <>Selamat datang<br />kembali!</>}</h1>
            <p className="aside-description">
              {isRegister
                ? 'Buat akun SENDEN dan nikmati pengalaman kirim barang yang praktis dan transparan.'
                : 'Kirim barang antarkota jadi lebih mudah bersama SENDEN. Pesananmu selalu dalam kendali.'}
            </p>
          </div>
          <p className="aside-footer">Layanan pengiriman antarkota terpercaya untuk perjalanan yang lebih tenang.</p>
        </aside>
        <section className="auth-content">
          <div className="auth-form-wrap">{children}</div>
          <div className="form-decoration" aria-hidden="true"><span /><span /><span /></div>
        </section>
      </section>
      <p className="page-note"><span className="note-dot" /> Pengiriman aman, hati tenang.</p>
    </main>
  )
}

function Field({ icon: Icon, label, name, type = 'text', placeholder, autoComplete, minLength, right }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <span className="input-wrap">
        <Icon className="input-icon" size={17} strokeWidth={1.8} />
        <input name={name} type={type} placeholder={placeholder} autoComplete={autoComplete} minLength={minLength} required />
        {right}
      </span>
    </label>
  )
}

function PasswordField({
  label = 'Password',
  name = 'password',
  placeholder = 'Masukkan kata sandi Anda',
  autoComplete = 'current-password',
}) {
  const [visible, setVisible] = useState(false)
  return (
    <Field
      icon={LockKeyhole}
      label={label}
      name={name}
      type={visible ? 'text' : 'password'}
      placeholder={placeholder}
      autoComplete={autoComplete}
      minLength={8}
      right={
        <button
          className="password-toggle"
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? 'Sembunyikan password' : 'Tampilkan password'}
        >
          {visible ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      }
    />
  )
}

function FormNotice({ message }) {
  return message ? <p className="form-notice" role="status">{message}</p> : null
}

function LoginPage() {
  const [notice, setNotice] = useState('')
  function handleSubmit(event) {
    event.preventDefault()
    setNotice('Tampilan demo: fitur masuk belum terhubung.')
  }

  return (
    <AuthLayout page="login">
      <div className="form-heading">
        <span className="form-kicker">SENANG BERTEMU LAGI</span>
        <h2>Login ke Akun Anda</h2>
        <p>Masuk untuk mulai membuat pesanan dan memantau pengiriman Anda.</p>
      </div>
      <form className="auth-form" onSubmit={handleSubmit}>
        <Field icon={Mail} label="Email" type="email" placeholder="nama@email.com" autoComplete="email" />
        <PasswordField />
        <div className="form-options">
          <label className="check-label">
            <input type="checkbox" />
            <span className="custom-check"><Check size={12} /></span>
            Ingat Saya
          </label>
          <button type="button" className="text-button" onClick={() => setNotice('Silakan hubungi tim SENDEN untuk bantuan reset kata sandi.')}>
            Lupa password?
          </button>
        </div>
        <FormNotice message={notice} />
        <button className="submit-button" type="submit">Login <ArrowRight size={17} /></button>
      </form>
      <p className="switch-auth">Belum punya akun? <Link to="/register">Daftar Sekarang</Link></p>
      <p className="secure-note"><LockKeyhole size={13} /> Data Anda terlindungi dengan aman</p>
    </AuthLayout>
  )
}

function RegisterPage() {
  const [notice, setNotice] = useState('')
  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    if (form.elements.password.value !== form.elements.confirmPassword.value) {
      setNotice('Konfirmasi password belum sama.')
      return
    }
    setNotice('Tampilan demo: pendaftaran belum terhubung.')
  }

  return (
    <AuthLayout page="register">
      <div className="form-heading">
        <span className="form-kicker">MULAI PERJALANANMU</span>
        <h2>Buat Akun SENDEN</h2>
        <p>Daftar sekarang dan nikmati kemudahan pengiriman barang.</p>
      </div>
      <form className="auth-form register-form" onSubmit={handleSubmit}>
        <Field icon={UserRound} label="Nama Lengkap" name="name" placeholder="Contoh: Fauzan Pratama" autoComplete="name" />
        <Field icon={Mail} label="Email" name="email" type="email" placeholder="nama@email.com" autoComplete="email" />
        <Field icon={Phone} label="Nomor HP" name="phone" type="tel" placeholder="08xx-xxxx-xxxx" autoComplete="tel" />
        <PasswordField label="Password" placeholder="Minimal 8 karakter" autoComplete="new-password" />
        <PasswordField name="confirmPassword" label="Konfirmasi Password" placeholder="Ulangi password Anda" autoComplete="new-password" />
        <FormNotice message={notice} />
        <button className="submit-button" type="submit">Daftar Sekarang <ArrowRight size={17} /></button>
      </form>
      <p className="switch-auth">Sudah punya akun? <Link to="/login">Login</Link></p>
      <p className="secure-note"><LockKeyhole size={13} /> Pendaftaran aman dan gratis</p>
    </AuthLayout>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<ShippingRoutePages />} />
        <Route path="/shipping" element={<ShippingRoutePages />} />
        <Route path="/confirmation" element={<ShippingRoutePages />} />
        <Route path="/history" element={<ShippingRoutePages />} />
        <Route path="/profile" element={<Navigate to="/history?tab=profile" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
