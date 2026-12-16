import { useEffect, useState } from 'react'
import {
  ArrowDownUp,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Bike,
  Box,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  History,
  LayoutDashboard,
  LogOut,
  MapPin,
  Package,
  PackagePlus,
  Pencil,
  Search,
  ShieldCheck,
  Tag,
  Truck,
  UserRound,
  WalletCards,
} from 'lucide-react'
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import './shipping.css'

const DRAFT_KEY = 'senden.shippingDraft'
const ORDERS_KEY = 'senden.orders'
const PROFILE_KEY = 'senden.profile'
const cities = ['Bandung', 'Bekasi', 'Bogor', 'Jakarta Pusat', 'Jakarta Selatan', 'Semarang', 'Tangerang', 'Yogyakarta']
const statusNames = ['Menunggu', 'Diproses', 'Selesai', 'Dibatalkan']
const emptyDraft = {
  origin: '',
  pickupAddress: '',
  senderName: '',
  senderPhone: '',
  destination: '',
  deliveryAddress: '',
  recipientName: '',
  recipientPhone: '',
  itemType: '',
  description: '',
  weight: '',
  vehicle: '',
}
const defaultProfile = {
  name: 'Fauzan Pratama',
  email: 'fauzan.pratama@gmail.com',
  phone: '0812-3456-7890',
}

function readStoredJson(key, fallback) {
  const saved = localStorage.getItem(key)
  return saved ? JSON.parse(saved) : fallback
}

function readSessionJson(key, fallback) {
  const saved = sessionStorage.getItem(key)
  return saved ? JSON.parse(saved) : fallback
}

function formatCurrency(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)
}

function formatDate(value) {
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(value))
}

function formatOrderDate(value) {
  const year = value.getFullYear()
  const month = String(value.getMonth() + 1).padStart(2, '0')
  const day = String(value.getDate()).padStart(2, '0')
  return `${year}${month}${day}`
}

function getEstimate(form) {
  const isMotor = form.vehicle === 'motor'
  const baseRate = isMotor ? 25000 : 45000
  const weight = Number(form.weight) || 0
  const extraWeight = Math.max(0, Math.ceil(weight) - 1) * (isMotor ? 1000 : 2000)
  return {
    baseRate,
    extraWeight,
    serviceFee: 4000,
    total: baseRate + extraWeight + 4000,
    duration: isMotor ? '1–2 hari kerja' : '2–3 hari kerja',
  }
}

function WorkspaceBrand() {
  return (
    <Link className="workspace-brand" to="/dashboard" aria-label="SENDEN Dashboard">
      <span className="workspace-brand-mark"><Package size={17} strokeWidth={2.5} /></span>
      <span>SENDEN</span>
    </Link>
  )
}

function Workspace({ active = 'dashboard', title, subtitle, children }) {
  const navigation = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, key: 'dashboard' },
    { to: '/shipping', label: 'Buat Pengiriman', icon: PackagePlus, key: 'shipping' },
    { to: '/history', label: 'Riwayat Pesanan', icon: History, key: 'orders' },
    { to: '/history?tab=profile', label: 'Profil', icon: UserRound, key: 'profile' },
  ]

  return (
    <div className="workspace min-h-screen">
      <aside className="workspace-sidebar flex flex-col">
        <WorkspaceBrand />
        <nav className="workspace-nav" aria-label="Navigasi utama">
          {navigation.map(({ to, label, icon: Icon, key }) => (
            <NavLink
              key={key}
              to={to}
              end={key === 'dashboard'}
              className={() => `workspace-nav-link${active === key ? ' is-active' : ''}`}
            >
              <Icon size={17} strokeWidth={1.9} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-help"><ShieldCheck size={16} /><span>Pengiriman aman<br />dan terpercaya</span></div>
          <Link className="logout-link" to="/login"><LogOut size={16} /> Logout</Link>
        </div>
      </aside>
      <main className="workspace-main">
        <header className="workspace-header">
          <div>
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </div>
          <div className="header-account">
            <div className="header-avatar">F</div>
            <div><strong>Fauzan</strong><span>Akun SENDEN</span></div>
            <ChevronRight className="header-chevron" size={16} />
          </div>
        </header>
        {children}
      </main>
    </div>
  )
}

function VehicleIllustration({ type }) {
  if (type === 'motor') {
    return (
      <svg className="vehicle-illustration" viewBox="0 0 360 170" role="img" aria-label="Ilustrasi motor kurir SENDEN">
        <path d="M37 139h286" stroke="#b8d8d1" strokeWidth="4" strokeLinecap="round" />
        <circle cx="87" cy="127" r="28" fill="#263e43" />
        <circle cx="87" cy="127" r="13" fill="#e9f4ed" />
        <circle cx="270" cy="127" r="28" fill="#263e43" />
        <circle cx="270" cy="127" r="13" fill="#e9f4ed" />
        <path d="m88 127 49-2 33-50 37 52h63m-111-53h33l21 13m-67 38-20-45h34m56 45-11-40h31" fill="none" stroke="#247f84" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M164 75h43l24 17-11 17h-55z" fill="#ff8c52" stroke="#247f84" strokeWidth="5" strokeLinejoin="round" />
        <path d="M220 53h58v44h-58z" rx="5" fill="#ffbf78" stroke="#247f84" strokeWidth="5" />
        <path d="M231 67h36m-36 12h36" stroke="#fff4d8" strokeWidth="5" strokeLinecap="round" />
        <path d="M117 76c11-21 25-32 44-33l17 32h-61m41-31-10-19h23l13 20m28 7h15" fill="#8ad6d1" stroke="#247f84" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="m118 76-13-7m106-27 12 3" stroke="#ff8c52" strokeWidth="6" strokeLinecap="round" />
        <circle cx="148" cy="35" r="14" fill="#f3bf85" />
        <path d="M134 34c2-17 26-21 31-4l-9-3-7 7z" fill="#247f84" />
        <path d="M46 43c22-20 50-23 74-8M278 40c13 2 24 8 33 18" fill="none" stroke="#8ad6d1" strokeWidth="7" strokeLinecap="round" opacity=".7" />
      </svg>
    )
  }

  return (
    <svg className="vehicle-illustration" viewBox="0 0 360 170" role="img" aria-label="Ilustrasi mobil pengangkut barang">
      <path d="M34 139h292" stroke="#b8d8d1" strokeWidth="4" strokeLinecap="round" />
      <path d="M46 107V75c0-9 7-16 16-16h151v67H46z" fill="#ff8c52" stroke="#247f84" strokeWidth="5" strokeLinejoin="round" />
      <path d="M213 81h54l33 39v6h-87z" fill="#8ad6d1" stroke="#247f84" strokeWidth="5" strokeLinejoin="round" />
      <path d="M226 91v29h58l-22-29z" fill="#d8f4ec" stroke="#247f84" strokeWidth="4" strokeLinejoin="round" />
      <rect x="61" y="72" width="72" height="27" rx="5" fill="#ffd58d" />
      <path d="M73 80h47m-47 10h47" stroke="#fff7df" strokeWidth="5" strokeLinecap="round" />
      <path d="M144 70h56v57h-56z" fill="#ffb468" stroke="#247f84" strokeWidth="4" />
      <path d="M155 83h33m-33 12h33m-33 12h33" stroke="#fff4d8" strokeWidth="4" strokeLinecap="round" />
      <circle cx="103" cy="128" r="23" fill="#263e43" />
      <circle cx="103" cy="128" r="10" fill="#e9f4ed" />
      <circle cx="264" cy="128" r="23" fill="#263e43" />
      <circle cx="264" cy="128" r="10" fill="#e9f4ed" />
      <path d="M47 103h-9m262 6h13" stroke="#ffd286" strokeWidth="7" strokeLinecap="round" />
      <path d="M68 43c17-17 35-22 55-17m138 0c13 0 24 4 34 12" fill="none" stroke="#8ad6d1" strokeWidth="7" strokeLinecap="round" opacity=".75" />
    </svg>
  )
}

function DashboardPage() {
  const navigate = useNavigate()
  const profile = readStoredJson(PROFILE_KEY, defaultProfile)
  const firstName = profile.name.trim().split(/\s+/)[0] || 'Fauzan'

  return (
    <Workspace title={`Halo, ${firstName}! 👋`} subtitle="Mau kirim barang ke mana hari ini?" active="dashboard">
      <div className="dashboard-balance">
        <div className="balance-icon"><WalletCards size={21} /></div>
        <div className="balance-copy"><span>Saldo SENDEN</span><strong>Rp250.000</strong></div>
        <div className="balance-pill"><CheckCircle2 size={14} /> Aktif</div>
      </div>

      <div className="section-heading">
        <div><h2>Pilih Layanan Pengiriman</h2><p>Pilih kendaraan sesuai kebutuhan barangmu.</p></div>
        <span className="availability"><span /> Tersedia hari ini</span>
      </div>

      <section className="service-grid grid" aria-label="Layanan pengiriman">
        <article className="service-card">
          <div className="service-art motor-art"><VehicleIllustration type="motor" /></div>
          <div className="service-title-row">
            <h3>Pengiriman Motor</h3>
            <span className="service-tag">Maks. 20 kg</span>
          </div>
          <p className="service-description">Solusi praktis untuk paket kecil hingga sedang. Cepat dan mudah.</p>
          <div className="service-estimate"><Clock3 size={15} /><span>Estimasi pengiriman: 1–2 hari kerja</span></div>
          <button className="service-button motor-button" onClick={() => navigate('/shipping', { state: { vehicle: 'motor' } })}>
            <Bike size={16} /> Pilih Motor <ArrowRight size={15} />
          </button>
        </article>

        <article className="service-card">
          <div className="service-art car-art"><VehicleIllustration type="car" /></div>
          <div className="service-title-row">
            <h3>Pengiriman Mobil</h3>
            <span className="service-tag">Maks. 500 kg</span>
          </div>
          <p className="service-description">Cocok untuk barang berukuran besar atau pengiriman dalam jumlah banyak.</p>
          <div className="service-estimate"><Clock3 size={15} /><span>Estimasi pengiriman: 2–3 hari kerja</span></div>
          <button className="service-button car-button" onClick={() => navigate('/shipping', { state: { vehicle: 'mobil' } })}>
            <Truck size={16} /> Pilih Mobil <ArrowRight size={15} />
          </button>
        </article>
      </section>

      <section className="promo-banner">
        <div className="promo-icon"><Tag size={20} /></div>
        <div className="promo-copy"><strong>Promo Hemat Kirim Antarkota!</strong><p>Nikmati potongan biaya hingga Rp15.000 untuk pengiriman pertamamu.</p></div>
        <button onClick={() => navigate('/shipping')}>Kirim Sekarang <ArrowRight size={15} /></button>
      </section>

      <section className="benefit-section">
        <div className="section-heading"><div><h2>Keunggulan Layanan SENDEN</h2><p>Pengiriman yang nyaman, dari awal hingga sampai.</p></div></div>
        <div className="benefit-grid">
          <article><span className="benefit-icon teal"><CircleDollarSign size={17} /></span><div><strong>Estimasi Biaya Transparan</strong><p>Lihat rincian tarif sebelum membuat pesanan.</p></div></article>
          <article><span className="benefit-icon peach"><BadgeCheck size={17} /></span><div><strong>Aman &amp; Terpercaya</strong><p>Barangmu ditangani dengan penuh perhatian.</p></div></article>
          <article><span className="benefit-icon mint"><ArrowDownUp size={17} /></span><div><strong>Pantau Riwayat Mudah</strong><p>Cek status pengiriman kapan saja.</p></div></article>
        </div>
      </section>
    </Workspace>
  )
}

function FormField({ label, value, onChange, placeholder, type = 'text', options, required = true, min, max, step }) {
  const id = `shipping-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
  return (
    <label className="shipping-field" htmlFor={id}>
      <span>{label}</span>
      {options ? (
        <select id={id} value={value} onChange={onChange} required={required}>
          <option value="" disabled>{placeholder}</option>
          {options.map((option) => <option value={option} key={option}>{option}</option>)}
        </select>
      ) : type === 'textarea' ? (
        <textarea id={id} value={value} onChange={onChange} placeholder={placeholder} required={required} rows={3} />
      ) : (
        <input id={id} type={type} min={min} max={max} step={step} value={value} onChange={onChange} placeholder={placeholder} required={required} />
      )}
    </label>
  )
}

function FormSection({ icon: Icon, title, description, children, sectionClass = '' }) {
  return (
    <section className={`shipping-form-section ${sectionClass}`}>
      <div className="form-section-heading">
        <span className="form-section-icon"><Icon size={17} /></span>
        <div><h2>{title}</h2><p>{description}</p></div>
      </div>
      <div className="shipping-fields">{children}</div>
    </section>
  )
}

function ShippingFormPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const [form, setForm] = useState(() => ({
    ...emptyDraft,
    ...readSessionJson(DRAFT_KEY, {}),
    ...(location.state?.vehicle ? { vehicle: location.state.vehicle } : {}),
  }))
  const [formError, setFormError] = useState('')

  useEffect(() => {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(form))
  }, [form])

  function updateField(key, value) {
    setFormError('')
    setForm((current) => ({
      ...current,
      [key]: value,
      ...(key === 'origin' && current.destination === value ? { destination: '' } : {}),
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (form.origin === form.destination) {
      setFormError('Kota asal dan tujuan harus berbeda.')
      return
    }
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(form))
    navigate('/confirmation')
  }

  return (
    <Workspace title="Form Pengiriman Barang" subtitle="Lengkapi informasi pengiriman untuk melihat estimasi biaya." active="shipping">
      <form className="shipping-form" onSubmit={handleSubmit}>
        <FormSection icon={MapPin} title="Bagian A — Informasi Pengirim" description="Titik penjemputan barang oleh kurir SENDEN.">
          <FormField label="Kota Asal" value={form.origin} onChange={(event) => updateField('origin', event.target.value)} placeholder="Pilih kota asal" options={cities} />
          <FormField label="Nama Pengirim" value={form.senderName} onChange={(event) => updateField('senderName', event.target.value)} placeholder="Nama lengkap pengirim" />
          <FormField label="Alamat Penjemputan" value={form.pickupAddress} onChange={(event) => updateField('pickupAddress', event.target.value)} placeholder="Nama jalan, nomor rumah, kecamatan, kode pos" type="textarea" />
          <FormField label="Nomor HP Pengirim" value={form.senderPhone} onChange={(event) => updateField('senderPhone', event.target.value)} placeholder="08xx-xxxx-xxxx" type="tel" />
        </FormSection>

        <FormSection icon={MapPin} title="Bagian B — Informasi Penerima" description="Alamat tujuan pengantaran barang antarkota." sectionClass="receiver-section">
          <FormField label="Kota Tujuan" value={form.destination} onChange={(event) => updateField('destination', event.target.value)} placeholder="Pilih kota tujuan" options={cities.filter((city) => city !== form.origin)} />
          <FormField label="Nama Penerima" value={form.recipientName} onChange={(event) => updateField('recipientName', event.target.value)} placeholder="Nama lengkap penerima" />
          <FormField label="Alamat Tujuan" value={form.deliveryAddress} onChange={(event) => updateField('deliveryAddress', event.target.value)} placeholder="Nama jalan, nomor rumah, kecamatan, kode pos" type="textarea" />
          <FormField label="Nomor HP Penerima" value={form.recipientPhone} onChange={(event) => updateField('recipientPhone', event.target.value)} placeholder="08xx-xxxx-xxxx" type="tel" />
        </FormSection>

        <FormSection icon={Box} title="Bagian C — Detail Barang" description="Spesifikasi paket dan pilihan armada pengangkutan." sectionClass="item-section">
          <FormField label="Jenis Barang" value={form.itemType} onChange={(event) => updateField('itemType', event.target.value)} placeholder="Pilih jenis barang" options={['Elektronik', 'Pakaian', 'Makanan kering', 'Dokumen', 'Perabot', 'Lainnya']} />
          <FormField label="Berat Barang (kg)" value={form.weight} onChange={(event) => updateField('weight', event.target.value)} placeholder="Contoh: 8" type="number" min="0.1" max={form.vehicle === 'motor' ? '20' : form.vehicle === 'mobil' ? '500' : undefined} step="0.1" />
          <FormField label="Deskripsi Barang" value={form.description} onChange={(event) => updateField('description', event.target.value)} placeholder="Ceritakan isi atau ukuran barang" />
          <div className="shipping-field vehicle-choice-field">
            <span>Pilihan Kendaraan</span>
            <div className="vehicle-choice-grid">
              <label className={`vehicle-choice${form.vehicle === 'motor' ? ' selected' : ''}`}>
                <input className="vehicle-radio" type="radio" name="vehicle" value="motor" required checked={form.vehicle === 'motor'} onChange={() => updateField('vehicle', 'motor')} />
                <span className="choice-icon motor-choice-icon"><Bike size={20} /></span><span><strong>Motor</strong><small>Paket kecil–sedang · Maks. 20 kg</small></span>{form.vehicle === 'motor' && <Check size={16} className="choice-check" />}
              </label>
              <label className={`vehicle-choice${form.vehicle === 'mobil' ? ' selected' : ''}`}>
                <input className="vehicle-radio" type="radio" name="vehicle" value="mobil" checked={form.vehicle === 'mobil'} onChange={() => updateField('vehicle', 'mobil')} />
                <span className="choice-icon car-choice-icon"><Truck size={20} /></span><span><strong>Mobil</strong><small>Barang besar &amp; banyak · Maks. 500 kg</small></span>{form.vehicle === 'mobil' && <Check size={16} className="choice-check" />}
              </label>
            </div>
          </div>
        </FormSection>

        <div className="form-footer">
          <p><ShieldCheck size={16} /> Data pengiriman hanya digunakan untuk pesanan ini.</p>
          <button className="primary-action" type="submit">Lanjutkan <ArrowRight size={17} /></button>
        </div>
        {formError && <p className="shipping-form-error" role="alert">{formError}</p>}
      </form>
    </Workspace>
  )
}

function DetailValue({ label, value }) {
  return <div className="detail-value"><span>{label}</span><strong>{value || '—'}</strong></div>
}

function ConfirmationPage() {
  const navigate = useNavigate()
  const [form] = useState(() => readSessionJson(DRAFT_KEY, null))
  const [submitting, setSubmitting] = useState(false)

  if (!form || !form.senderName || !form.recipientName || !form.vehicle) {
    return (
      <Workspace title="Konfirmasi Pengiriman" subtitle="Periksa kembali detail barang dan estimasi biaya sebelum membuat pesanan." active="shipping">
        <div className="empty-panel">
          <span className="empty-icon"><PackagePlus size={23} /></span>
          <h2>Belum ada data pengiriman</h2>
          <p>Lengkapi formulir terlebih dahulu untuk melihat konfirmasi pesanan.</p>
          <Link className="primary-action inline-action" to="/shipping"><ArrowLeft size={16} /> Isi Form Pengiriman</Link>
        </div>
      </Workspace>
    )
  }

  const estimate = getEstimate(form)
  const vehicleName = form.vehicle === 'motor' ? 'SENDEN Motor' : 'SENDEN Mobil'

  function createOrder() {
    if (submitting) return
    setSubmitting(true)
    const orders = readStoredJson(ORDERS_KEY, [])
    const createdAt = new Date()
    const order = {
      id: `SDN-${formatOrderDate(createdAt)}-${createdAt.getTime().toString(36).toUpperCase()}`,
      ...form,
      vehicleName,
      total: estimate.total,
      duration: estimate.duration,
      status: 'Menunggu',
      createdAt: createdAt.toISOString(),
    }
    localStorage.setItem(ORDERS_KEY, JSON.stringify([order, ...orders]))
    sessionStorage.removeItem(DRAFT_KEY)
    navigate('/history?tab=orders', { state: { notice: `Pesanan ${order.id} berhasil dibuat.` } })
  }

  return (
    <Workspace title="Konfirmasi Pengiriman" subtitle="Periksa kembali alamat, detail barang, dan estimasi biaya sebelum membuat pesanan." active="shipping">
      <div className="confirmation-layout">
        <div className="confirmation-details">
          <section className="confirmation-card">
            <div className="confirmation-card-heading"><span className="form-section-icon"><MapPin size={17} /></span><div><h2>Rute &amp; Alamat Pengiriman</h2><p>Pastikan lokasi penjemputan dan tujuan sudah benar.</p></div></div>
            <div className="route-summary">
              <div className="route-point"><span className="route-marker origin-marker" /><div><span>Alamat Penjemputan</span><strong>{form.origin}</strong><p>{form.pickupAddress}</p></div></div>
              <div className="route-connector"><span /></div>
              <div className="route-point"><span className="route-marker destination-marker" /><div><span>Alamat Tujuan</span><strong>{form.destination}</strong><p>{form.deliveryAddress}</p></div></div>
            </div>
            <div className="people-grid">
              <DetailValue label="Nama Pengirim" value={form.senderName} />
              <DetailValue label="Nomor HP Pengirim" value={form.senderPhone} />
              <DetailValue label="Nama Penerima" value={form.recipientName} />
              <DetailValue label="Nomor HP Penerima" value={form.recipientPhone} />
            </div>
          </section>

          <section className="confirmation-card">
            <div className="confirmation-card-heading"><span className="form-section-icon item-icon"><Box size={17} /></span><div><h2>Detail Barang &amp; Armada</h2><p>Rincian paket yang akan dikirim.</p></div></div>
            <div className="item-summary-grid">
              <div className="item-summary"><Package size={18} /><div><span>{form.itemType}</span><strong>{form.weight} kg</strong><p>{form.description}</p></div></div>
              <div className="item-summary vehicle-summary">{form.vehicle === 'motor' ? <Bike size={19} /> : <Truck size={19} />}<div><span>Kendaraan yang Dipilih</span><strong>{vehicleName}</strong><p>Estimasi waktu: {estimate.duration}</p></div></div>
            </div>
          </section>
        </div>

        <aside className="estimate-card">
          <h2>Rincian Estimasi Biaya</h2>
          <p className="estimate-caption">Estimasi untuk {form.origin} → {form.destination}</p>
          <div className="estimate-row"><span>Tarif Dasar {form.vehicle === 'motor' ? 'Motor' : 'Mobil'}</span><strong>{formatCurrency(estimate.baseRate)}</strong></div>
          <div className="estimate-row"><span>Biaya penanganan berat</span><strong>{formatCurrency(estimate.extraWeight)}</strong></div>
          <div className="estimate-row"><span>Biaya layanan</span><strong>{formatCurrency(estimate.serviceFee)}</strong></div>
          <div className="estimate-divider" />
          <div className="estimate-total"><span>Total Estimasi</span><strong>{formatCurrency(estimate.total)}</strong></div>
          <div className="estimate-notice"><Clock3 size={15} /><span>Estimasi tiba dalam <strong>{estimate.duration}</strong>. Waktu dapat berubah sesuai kondisi perjalanan.</span></div>
          <button className="primary-action full-action" onClick={createOrder} disabled={submitting}>{submitting ? 'Membuat Pesanan…' : 'Buat Pesanan'} <ArrowRight size={16} /></button>
          <button className="secondary-action" onClick={() => navigate('/shipping')}>Kembali Edit</button>
        </aside>
      </div>
    </Workspace>
  )
}

function StatusBadge({ status }) {
  const statusClass = status.toLowerCase()
  return <span className={`status-badge status-${statusClass}`}><span />{status}</span>
}

function OrdersPanel({ orders, search, setSearch, filter, setFilter }) {
  const matchingOrders = orders.filter((order) => {
    const query = search.trim().toLowerCase()
    const matchesText = !query || [order.id, order.origin, order.destination].some((value) => value.toLowerCase().includes(query))
    return matchesText && (filter === 'Semua' || order.status === filter)
  })

  return (
    <>
      <div className="orders-toolbar">
        <label className="order-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari ID pesanan atau kota tujuan..." /></label>
        <label className="status-filter"><span>Status</span><select value={filter} onChange={(event) => setFilter(event.target.value)}><option>Semua</option>{statusNames.map((status) => <option key={status}>{status}</option>)}</select></label>
      </div>
      {matchingOrders.length ? (
        <div className="orders-grid">
          {matchingOrders.map((order) => (
            <article className="order-card" key={order.id}>
              <div className="order-card-top"><span className="order-id">{order.id}</span><StatusBadge status={order.status} /></div>
              <div className="order-route"><strong>{order.origin}</strong><ArrowRight size={16} /><strong>{order.destination}</strong></div>
              <div className="order-card-bottom">
                <span>{order.vehicle === 'motor' ? <Bike size={14} /> : <Truck size={14} />}{order.vehicleName || `SENDEN ${order.vehicle}`}</span>
                <span><CalendarDays size={14} />{formatDate(order.createdAt)}</span>
                <strong>{formatCurrency(order.total)}</strong>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-panel orders-empty">
          <span className="empty-icon"><History size={22} /></span>
          <h2>{orders.length ? 'Pesanan tidak ditemukan' : 'Belum ada pesanan'}</h2>
          <p>{orders.length ? 'Coba ubah kata pencarian atau filter status.' : 'Pesanan yang sudah dibuat akan muncul di sini.'}</p>
          {!orders.length && <Link className="primary-action inline-action" to="/shipping">Buat Pengiriman <ArrowRight size={16} /></Link>}
        </div>
      )}
    </>
  )
}

function ProfilePanel({ profile, setProfile }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(profile)
  const [notice, setNotice] = useState('')

  function saveProfile(event) {
    event.preventDefault()
    localStorage.setItem(PROFILE_KEY, JSON.stringify(draft))
    setProfile(draft)
    setEditing(false)
    setNotice('Profil berhasil diperbarui.')
  }

  return (
    <section className="profile-card">
      <div className="profile-banner"><div className="profile-avatar">{profile.name.trim().charAt(0).toUpperCase() || 'F'}</div><div><span>AKUN SENDEN</span><h2>{profile.name}</h2><p>Anggota SENDEN sejak 2026</p></div><span className="verified-profile"><BadgeCheck size={16} /> Terverifikasi</span></div>
      {notice && <p className="profile-notice" role="status"><CheckCircle2 size={15} />{notice}</p>}
      {editing ? (
        <form className="profile-edit-form" onSubmit={saveProfile}>
          <FormField label="Nama Lengkap" value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} placeholder="Nama lengkap" />
          <FormField label="Email" value={draft.email} onChange={(event) => setDraft({ ...draft, email: event.target.value })} placeholder="nama@email.com" type="email" />
          <FormField label="Nomor HP" value={draft.phone} onChange={(event) => setDraft({ ...draft, phone: event.target.value })} placeholder="08xx-xxxx-xxxx" type="tel" />
          <div className="profile-edit-actions"><button className="secondary-action" type="button" onClick={() => { setDraft(profile); setEditing(false) }}>Batal</button><button className="primary-action" type="submit">Simpan Profil <Check size={16} /></button></div>
        </form>
      ) : (
        <>
          <div className="profile-info-grid"><DetailValue label="Nama Lengkap" value={profile.name} /><DetailValue label="Email" value={profile.email} /><DetailValue label="Nomor HP" value={profile.phone} /></div>
          <button className="secondary-action profile-edit-button" onClick={() => { setDraft(profile); setEditing(true); setNotice('') }}><Pencil size={15} /> Edit Profil</button>
        </>
      )}
    </section>
  )
}

export function HistoryProfilePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const location = useLocation()
  const [orders] = useState(() => readStoredJson(ORDERS_KEY, []))
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('Semua')
  const [profile, setProfile] = useState(() => readStoredJson(PROFILE_KEY, defaultProfile))
  const tab = searchParams.get('tab') === 'profile' ? 'profile' : 'orders'

  return (
    <Workspace title="Riwayat Pesanan & Profil" subtitle="Pantau pengiriman dan kelola informasi akun SENDEN." active={tab === 'profile' ? 'profile' : 'orders'}>
      {location.state?.notice && <div className="success-banner" role="status"><CheckCircle2 size={18} />{location.state.notice}</div>}
      <div className="history-tabs" role="tablist" aria-label="Riwayat dan profil">
        <button className={tab === 'orders' ? 'active-tab' : ''} role="tab" aria-selected={tab === 'orders'} onClick={() => setSearchParams({ tab: 'orders' })}><History size={16} /> Riwayat Pesanan <span>{orders.length}</span></button>
        <button className={tab === 'profile' ? 'active-tab' : ''} role="tab" aria-selected={tab === 'profile'} onClick={() => setSearchParams({ tab: 'profile' })}><UserRound size={16} /> Profil</button>
      </div>
      {tab === 'orders' ? (
        <OrdersPanel orders={orders} search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} />
      ) : (
        <ProfilePanel profile={profile} setProfile={setProfile} />
      )}
    </Workspace>
  )
}

export function ShippingRoutePages() {
  const location = useLocation()
  if (location.pathname === '/dashboard') return <DashboardPage />
  if (location.pathname === '/shipping') return <ShippingFormPage />
  if (location.pathname === '/confirmation') return <ConfirmationPage />
  return <HistoryProfilePage />
}
