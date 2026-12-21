import React, { useState, useEffect } from 'react'
import { ScrollText, FileText, Car, Star, House, ScanQrCode, Package, Wallet, LayoutGrid, QrCode, Calendar as Cal, ClipboardList, Receipt, Bell, Utensils, Users, CircleAlert, ArrowUpRight, ArrowUpLeft, Clock, Building2, Shield, Droplet, Flame, Landmark, Lock, Camera, Wrench, MessageCircle, CircleHelp, CreditCard, Info, Plus, ChevronRight, Check, Wifi, Settings, Megaphone, TriangleAlert, CircleCheck, UserRound, ShieldCheck, LogOut, Accessibility, CircleX, Phone, Mail, FlaskConical, Image as ImageIcon, Trash2, X, Vote, ListChecks } from 'lucide-react'
import { Header, TabHeader, Foot, Btn, Sheet, Switch, Tabs, Tile, Sum, KV, PinBox, Success, SuccessPuntos, Qr, Calendar, Dot, TODAY, MESES, DIAS, key, cap, dShort, money, initials, vibrar } from './ui.jsx'
import { initial, BLOCKS, STEPS, SHORT, CONSERJES } from './data.js'
import LogoAnim, { Puntos } from './LogoAnim.jsx'
import '@fontsource-variable/figtree'
import '@fontsource-variable/bricolage-grotesque'

const LS = 'komon-demo-v10'
const load = () => { try { const s = JSON.parse(localStorage.getItem(LS)); if (s) return s } catch (e) {} return initial() }
const dt = s => new Date(s)
const hhmm = () => { const d = new Date(); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') }
const NAV = ['home', 'serv', 'avisos', 'gest', 'accesos', 'enc', 'res']
const PARENT = { accesos: 'serv', enc: 'serv', res: 'serv' }
const CATICON = { 'Falla en áreas comunes': Wrench, 'Problema en mi unidad': House, 'Convivencia': MessageCircle, 'Trámite o documento': FileText, 'Consulta o sugerencia': CircleHelp, 'Reclamo': Megaphone }
const ICONS = { building: Building2, shield: Shield, drop: Droplet, flame: Flame }

export default function App() {
  const [st, setSt] = useState(load)
  const [stack, setStack] = useState([{ s: st.onboarded ? 'home' : 'onb' }])
  // Al abrir la app (si ya pasó la bienvenida) se ve la animación del logo; un toque la salta
  const [splash, setSplash] = useState(() => (st.onboarded && !(st.a11y && st.a11y.motion === 'reducir') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) ? 'on' : null)
  useEffect(() => { if (!splash) return; const t = setTimeout(() => setSplash(x => x === 'on' ? 'out' : x), 800), t2 = setTimeout(() => setSplash(null), 1100); return () => { clearTimeout(t); clearTimeout(t2) } }, [])
  const [toast, setToast] = useState(null)
  useEffect(() => { try { localStorage.setItem(LS, JSON.stringify(st)) } catch (e) {} }, [st])
  const [toastOut, setToastOut] = useState(false)
  useEffect(() => { if (toast) { setToastOut(false); const t1 = setTimeout(() => setToastOut(true), 2150), t2 = setTimeout(() => { setToast(null); setToastOut(false) }, 2400); return () => { clearTimeout(t1); clearTimeout(t2) } } }, [toast])
  const cur = stack[stack.length - 1]
  const A11 = { size: 'n', contrast: 'normal', motion: 'normal', theme: 'oscuro', ...(st.a11y || {}) }
  const [sysLight, setSysLight] = useState(() => window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches)
  useEffect(() => {
    const m = window.matchMedia('(prefers-color-scheme: light)'), f = e => setSysLight(e.matches)
    m.addEventListener('change', f); return () => m.removeEventListener('change', f)
  }, [])
  const theme = A11.theme === 'auto' ? (sysLight ? 'claro' : 'oscuro') : A11.theme
  useEffect(() => {
    const r = document.documentElement
    r.dataset.size = A11.size; r.dataset.contrast = A11.contrast; r.dataset.motion = A11.motion; r.dataset.theme = theme; r.dataset.vib = A11.vib === 'no' ? 'no' : 'si'
    const mt = document.querySelector('meta[name=theme-color]'); if (mt) mt.setAttribute('content', theme === 'claro' ? '#f6f6f4' : '#1b1d1b')
  }, [A11.size, A11.contrast, A11.motion, A11.vib, theme])
  // Vibra al llegar a una pantalla de confirmación o de error
  useEffect(() => {
    const v = { paseCreado: 'ok', pagoOk: 'ok', reservaOk: 'ok', solOk: 'ok', correoOk: 'ok', consultaOk: 'ok', pagoFail: 'error', paseRev: 'corta' }[cur.s]
    if (v) vibrar(v)
  }, [cur.s])
  const [live, setLive] = useState('')
  useEffect(() => {
    setToast(null)
    const t = setTimeout(() => {
      const h = document.querySelector('.phone h1')
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); setLive(h.textContent) }
    }, 60)
    return () => clearTimeout(t)
  }, [cur.s])

  // Botón/gesto "atrás" del teléfono: cada pantalla apilada es una entrada del historial
  const hd = React.useRef(0), skip = React.useRef(0)
  useEffect(() => {
    const need = stack.length - 1
    if (need > hd.current) { for (let i = hd.current; i < need; i++) history.pushState({ k: i + 1 }, ''); hd.current = need }
    else if (need < hd.current) { const d = hd.current - need; hd.current = need; skip.current += 1; history.go(-d) }
  }, [stack.length])
  useEffect(() => {
    const f = () => {
      if (skip.current > 0) { skip.current -= 1; return }
      if (hd.current > 0) { hd.current -= 1; snap('bck'); setStack(a => (a.length > 1 ? a.slice(0, -1) : a)) }
    }
    window.addEventListener('popstate', f); return () => window.removeEventListener('popstate', f)
  }, [])
  const up = f => setSt(s => ({ ...s, ...f(s) }))
  const dir = React.useRef('dfade')
  // Al entrar o volver, una copia de la pantalla que se va queda un instante debajo (o encima) y se desliza,
  // como en una app instalada. En las pestañas no hace falta: la nueva aparece con un desvanecido corto.
  const snap = d => {
    dir.current = d
    document.querySelectorAll('.scr-out').forEach(n => n.remove())
    if (d === 'dfade' || document.documentElement.dataset.motion === 'reducir' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = document.querySelector('.phone > .scr'); if (!el) return
    const c = el.cloneNode(true)
    c.className = 'scr scr-out ' + d; c.setAttribute('aria-hidden', 'true'); c.inert = true
    c.style.top = el.offsetTop + 'px'; c.style.height = el.offsetHeight + 'px'
    el.parentNode.insertBefore(c, el)
    const a = el.querySelectorAll('.scroll'), b = c.querySelectorAll('.scroll')
    a.forEach((x, i) => { if (b[i]) b[i].scrollTop = x.scrollTop })
    // El espacio del encabezado del Inicio depende de la pantalla activa: se fija para que la copia no salte
    const h = c.querySelectorAll('.hero'); el.querySelectorAll('.hero').forEach((x, i) => { if (h[i]) h[i].style.paddingTop = getComputedStyle(x).paddingTop })
    setTimeout(() => c.remove(), 420)
  }
  const go = (s, p = {}) => { snap('fwd'); setStack(a => [...a, { s, p }]) }
  const back = () => { snap('bck'); setStack(a => (a.length > 1 ? a.slice(0, -1) : [{ s: 'home' }])) }
  const tab = (s, p = {}) => { snap('dfade'); setStack([{ s, p }]) }
  const under = (base, s, p = {}) => { snap('fwd'); const bs = Array.isArray(base[0]) ? base : [base]; setStack([...bs.map(b => ({ s: b[0], p: b[1] || {} })), { s, p }]) }
  const replace = (s, p = {}) => { snap('fwd'); setStack(a => [...a.slice(0, -1), { s, p }]) }
  const reset = () => { setSt(s => ({ ...initial(), sim: s.sim, a11y: s.a11y })); setStack([{ s: 'onb' }]) }
  const A = { st, up, go, back, tab, replace, toast: (m, err) => setToast(err ? { m, err: true } : m), reset, under, p: cur.p || {}, deep: stack.length > 1 }

  const Screens = { onb: Onb, home: Home, accesos: Accesos, nuevoPase: NuevoPase, paseCreado: PaseCreado, pase: PaseDetalle, paseRev: PaseRevocado,
    enc: Encomiendas, gest: Gestion, detalleCobro: DetalleCobro, historial: HistorialPagos, pagar: Pagar, confPago: ConfPago, proc: Procesando, pagoOk: PagoOk, comp: Comprobante,
    serv: Servicios, res: Reservas, reservar: Reservar, confReserva: ConfReserva, reservaOk: ReservaOk,
    solCat: SolCat, solForm: SolForm, solOk: SolOk, sol: SolDetalle, avisos: Avisos, ajustes: Ajustes, perfil: Perfil, reglamento: Reglamento, a11y: Accesib, datos: Datos, ayuda: Ayuda, pagoFail: PagoFallido, correo: Correo, correoOk: CorreoOk, evalCon: EvalCon, consulta: ConsultaDetalle, consultaOk: ConsultaOk }
  const S = Screens[cur.s]
  const showNav = NAV.includes(cur.s)
  const act = PARENT[cur.s] || cur.s
  const nPass = st.passes.filter(p => p.status === 'vigente').length
  const nPkg = st.pkgs.filter(p => inLocker(p) || esPedido(p)).length
  const unrA = st.notices.filter(n => porLeer(n, st.read)).length + pendCons(st).length
  const items = [['home', House, 'Inicio'], ['serv', LayoutGrid, 'Servicios', nPkg], ['avisos', Bell, 'Avisos', unrA], ['gest', Wallet, 'Gestión', st.bills.length > 0 ? 1 : 0]]

  return (
    <div className="stage"><div className={'phone' + (cur.s === 'home' && homeVar(st.sim) !== 'orig' ? ' home' + (homeVar(st.sim) === 'gris' ? ' gris' : '') : '')}>
      <div className="sbar" aria-hidden="true"><Reloj /><span className="ind"><span style={{ display: 'flex', gap: 2, alignItems: 'flex-end' }}>{[4, 6, 8, 10].map(h => <i key={h} style={{ width: 3, height: h, borderRadius: 1, background: 'var(--content)' }} />)}</span><Wifi size={17} /><span style={{ position: 'relative', width: 27, height: 13 }}><i style={{ position: 'absolute', left: 0, top: 0, width: 24, height: 12, border: '1px solid var(--content-muted)', borderRadius: 4 }} /><i style={{ position: 'absolute', left: 2, top: 2, width: 20, height: 8, borderRadius: 2.5, background: 'var(--content)' }} /><i style={{ position: 'absolute', left: 25, top: 4, width: 2, height: 4, borderRadius: 1, background: 'var(--content-muted)' }} /></span></span></div>
      <div className={'scr ' + dir.current + (cur.s === 'home' ? ' inicio' : '')} key={cur.s + ':' + stack.length}><S {...A} /></div>
      <div className="hind" aria-hidden="true"><i /></div>
      {showNav && <>
        <div className="fade" />
        <nav className="nav" aria-label="Principal">
          {items.map(([k, I, l, b]) => (
            <button key={k} className={act === k ? 'on' : ''} onClick={() => tab(k)} aria-current={act === k ? 'page' : undefined} aria-label={l + (b > 0 ? `, ${b} ${b === 1 ? 'pendiente' : 'pendientes'}` : '')}>
              {act === k ? <FilledIcon k={k} /> : <I size={20} strokeWidth={2} />}{l}
              {b > 0 && <span className="bd" aria-hidden="true">{b}</span>}
            </button>))}
        </nav></>}
      {toast && (typeof toast === 'object' ? <div className={'toast err' + (toastOut ? ' out' : '')} role="alert"><span className="ti"><TriangleAlert size={16} aria-hidden="true" /></span><span>{toast.m}</span></div> : <div className={'toast' + (toastOut ? ' out' : '')} role="status"><span className="ti"><Check size={16} strokeWidth={2.5} aria-hidden="true" /></span><span>{toast}</span></div>)}
      <div className="sr" role="status" aria-live="polite">{live}</div>
      {splash && <div className={'ob0 ob-inicio splash' + (splash === 'out' ? ' out' : '')} aria-hidden="true" onPointerDown={() => { setSplash('out'); setTimeout(() => setSplash(null), 300) }}><div className="ob0-top"><Puntos /><LogoAnim /></div></div>}
    </div></div>
  )
}

/* ---------- Onboarding ---------- */
function Seg({ k, d }) {
  return <div className={'obseg' + (d ? ' d' : '')} role="img" aria-label={`Paso ${k} de 4`}>{[1, 2, 3, 4].map(i => <i key={i} className={i < k ? 'on' : i === k ? 'cur' : ''} />)}</div>
}

// Paso 1 · Comunicación: llega un aviso y se vota en una consulta
function SceneAvisos() {
  return (
    <div className="scn">
      <div className="scc avc" style={{ left: 12, top: 0, width: 216, padding: '12px 14px' }}>
        <span className="pkgi"><CircleAlert size={20} /></span>
        <div className="scl" style={{ marginTop: 0 }}><b className="t-base">Corte de agua</b><span>Urgente · martes 24</span></div>
      </div>
      <div className="scc" style={{ left: 12, top: 72, width: 216, padding: 14 }}>
        <div className="scl" style={{ marginTop: 0, marginBottom: 10 }}><span>Consulta · cierra el 7 dic</span><b className="t-base">¿Cambiamos a luces LED?</b></div>
        <div className="vop si"><i /><span>A favor</span></div>
        <div className="vop"><i /><span>En contra</span></div>
      </div>
      <span className="scb s1" style={{ right: -6, bottom: 6 }}><Check size={26} strokeWidth={2.4} /></span>
    </div>)
}

// Paso 2 · Coordinación: pase con QR para la visita y aviso del locker
function SceneQR() {
  const cells = []
  const fnd = (r, c) => { for (const [a, b] of [[0, 0], [0, 4], [4, 0]]) if (r >= a && r < a + 3 && c >= b && c < b + 3) return (r === a + 1 && c === b + 1) ? 0 : 1; return null }
  for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) {
    const f = fnd(r, c)
    const on = f !== null ? f === 1 : ((r * 3 + c * 5 + r * c) % 3 !== 0)
    cells.push(<span key={r + '-' + c} className={on ? 'q on' : 'q'} style={{ animationDelay: (r + c) * 40 + 200 + 'ms' }} />)
  }
  return (
    <div className="scn">
      <div className="scc" style={{ left: 56, top: 0, width: 128, padding: 12 }}>
        <div className="qrg">{cells}<i className="scan" /></div>
        <div className="scl" style={{ marginTop: 10 }}><b>Pase de visita</b></div>
      </div>
      <div className="scc pkg" style={{ left: 12, top: 170, width: 216, padding: '12px 14px' }}>
        <span className="pkgi"><Package size={20} /></span>
        <div className="scl" style={{ marginTop: 0 }}><b className="t-base">Llegó tu paquete</b><span>Retíralo con tu código</span></div>
      </div>
    </div>)
}

// Paso 3 · Pago: se paga y llega el comprobante
function ScenePay() {
  return (
    <div className="scn">
      <div className="scc" style={{ left: 12, top: 30, width: 216, padding: 16 }}>
        <div className="scl" style={{ marginTop: 0 }}><span>Gasto común · noviembre</span><b style={{ fontSize: '1.375rem' }}>$105.130</b></div>
        <div className="paybtn"><em className="pa">Pagar</em><em className="pb"><Check size={16} strokeWidth={2.6} /> Pagado</em></div>
      </div>
      <div className="scc cmp" style={{ left: 12, top: 164, width: 216, padding: '10px 14px' }}>
        <span className="pkgi" style={{ background: 'var(--success)' }}><Receipt size={18} /></span>
        <div className="scl" style={{ marginTop: 0 }}><b className="t-base">Comprobante listo</b><span>Te llegó al correo</span></div>
      </div>
    </div>)
}
// Hora de la barra de arriba (solo se ve en computador): la hora real del equipo
const ahora = () => { const d = new Date(); return d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0') }
function Reloj() {
  const [h, setH] = useState(ahora)
  useEffect(() => { const t = setInterval(() => setH(ahora()), 2000); return () => clearInterval(t) }, [])
  return <span>{h}</span>
}

function Confetti() {
  const cols = ['var(--primary)', 'var(--success)', 'var(--content)', 'color-mix(in srgb,var(--primary) 55%,#fff)']
  // Estalla desde el centro, desordenado: distancia, ángulo, tamaño y giro "al azar" (siempre iguales)
  return <>{Array.from({ length: 36 }, (_, i) => {
    const azar = k => Math.abs(Math.sin((i + 1) * k) * 43758.5453) % 1
    const a = ((i + (azar(12.9898) - .5) * 1.6) / 36) * Math.PI * 2, d = 72 + azar(78.233) * 70
    const w = 5 + Math.round(azar(39.425) * 5), alto = i % 2 ? w : w + Math.round(azar(11.135) * 6)
    return <i key={i} className="cf" style={{ '--x': Math.cos(a) * d + 'px', '--y': Math.sin(a) * d + 'px', '--r': Math.round((azar(93.989) - .5) * 720) + 'deg', width: w, height: alto, background: cols[i % 4], animationDelay: (.45 + azar(67.345) * .07).toFixed(2) + 's', borderRadius: i % 2 ? '50%' : 2 }} />
  })}</>
}

function Onb({ st, up, tab }) {
  const [n, setN] = useState(0)
  const [sw, setSw] = useState({ avisos: true, ...st.sw })
  const sinAvisos = React.useRef(false) // eligió "Ahora no"
  const pushed = React.useRef(0), camino = React.useRef([])
  // Animación del logo: solo la primera vez que se ve la bienvenida; un toque la salta
  const [intro, setIntro] = useState(() => !(st.a11y && st.a11y.motion === 'reducir') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const ob = React.useRef(null), t0 = React.useRef(Date.now())
  React.useLayoutEffect(() => { const h = ob.current && ob.current.querySelector('.ob0-sheet'); if (h) ob.current.style.setProperty('--sh', h.offsetHeight + 'px') }, [])
  const skipIntro = () => { if (intro && Date.now() - t0.current < 2300) setIntro(false) }
  const adv = to => { camino.current.push(n); setIntro(false); history.pushState({ ob: to }, ''); pushed.current += 1; setN(to) }
  const prev = () => { if (pushed.current > 0) history.back(); else setN(0) }
  useEffect(() => {
    const f = () => { if (pushed.current > 0) { pushed.current -= 1; setN(camino.current.pop() || 0) } }
    window.addEventListener('popstate', f); return () => window.removeEventListener('popstate', f)
  }, [])
  const finish = () => { const k = pushed.current; pushed.current = 0; up(() => ({ onboarded: true, sw: sinAvisos.current ? { ...sw, avisos: false, pases: false, paq: false, fin: false } : sw })); tab('home'); if (k > 0) setTimeout(() => history.go(-k), 0) }
  const slides = [
    [House, 'Lo que compartimos, en sintonía','Recibe los avisos, sigue tus solicitudes y coordina visitas, paquetes y reservas. Tus gastos comunes también están aquí.'],
    [Bell, 'Entérate y participa', 'Recibe los avisos de la administración, vota en las consultas y sigue tus solicitudes.'],
    [QrCode, 'Coordina sin llamar a conserjería', 'Crea pases con QR para tus visitas, retira tus paquetes con un código y reserva el quincho.'],
    [Wallet, 'Tus gastos comunes, al día', 'Revisa el detalle del cobro y paga en segundos. El comprobante te llega al instante.'],
  ]
  const lab = ['Comenzar', 'Siguiente', 'Siguiente', 'Siguiente', 'Activar y continuar', 'Ir al Inicio']
  const rows = [['avisos', 'Avisos del edificio', 'Comunicados y consultas'], ['pases', 'Pases y visitas', 'Cuando llega o sale una visita'], ['paq', 'Paquetes', 'En el locker o en conserjería'], ['fin', 'Gastos comunes', 'Vencimientos y comprobantes']]
  const I = n <= 3 ? slides[n][0] : null
  const tx = React.useRef(null)
  const sw0 = e => { tx.current = e.touches[0].clientX }
  const sw1 = e => { if (tx.current == null) return; const dx = e.changedTouches[0].clientX - tx.current; tx.current = null; if (dx < -60 && n < 4) adv(n + 1); else if (dx > 60 && n > 0) prev() }
  const Scene = [null, SceneAvisos, SceneQR, ScenePay][n]
  const Dots = ({ k }) => <div className="row" style={{ gap: 8, justifyContent: 'center' }} role="img" aria-label={`Paso ${k} de 3`}>{[1, 2, 3].map(i => <span key={i} style={{ width: i === k ? 24 : 8, height: 8, borderRadius: 4, background: i === k ? 'var(--primary)' : 'var(--elevated)', transition: 'width .25s var(--ease), background-color .25s' }} />)}</div>
  if (n === 0) return (
    <div className={'ob0 ob-inicio' + (intro ? ' intro' : '')} ref={ob} onPointerDown={skipIntro}>
      <div className="ob0-top"><Puntos /><LogoAnim animar={intro} /></div>
      <div className="ob0-sheet">
        <h1 style={{ whiteSpace: 'pre-line' }}>{slides[0][1].replace(', ', ',\n')}</h1>
        <p>{slides[0][2]}</p>
        {/* Es la primera vez: lo principal es conocer la app; saltar la explicación queda como opción */}
        <Btn onClick={() => adv(1)}>Ver cómo funciona</Btn>
        <button className="lnk" style={{ minHeight: 44, alignSelf: 'center' }} onClick={() => adv(4)}>Saltar la explicación</button>
      </div>
    </div>)
  if (n >= 1 && n <= 3) return (
    <div className="ob0 obs" key={n} onTouchStart={sw0} onTouchEnd={sw1}>
      <div className="ob0-top" style={{ paddingTop: 56 }}>
        <div className="obbar">
          <button aria-label="Atrás" onClick={prev}><ArrowUpLeft size={22} /></button>
          <span style={{ flex: 1 }} />
          <button className="skip" onClick={() => adv(4)}>Omitir</button>
        </div>
        <Scene />
      </div>
      <div className="ob0-sheet obtx">
        <h1>{slides[n][1]}</h1>
        <p>{slides[n][2]}</p>
        <Dots k={n} />
        <Btn onClick={() => adv(n + 1)}>{lab[n]}</Btn>
      </div>
    </div>)
  return (
    <>
      <div className="obbar d">
        {n > 0 ? <button aria-label="Atrás" onClick={prev}><ArrowUpLeft size={22} /></button> : <span />}
        <span />
      </div>
      <div style={{ height: 96, flex: 'none' }} aria-hidden="true" />
      <div key={n} className="scroll col center" style={{ justifyContent: "center", gap: 24 }}>
        {I && n > 0 && <><span className="obic"><I size={52} strokeWidth={1.6} /></span>
          <div className="col" style={{ gap: 12 }}>
            <h1 className="obh">{slides[n][1]}</h1><p className="mut" style={{ margin: 0, fontSize: '1rem', lineHeight: '1.5rem' }}>{slides[n][2]}</p></div><Dots k={n} /></>}
        {n === 4 && <div style={{ width: '100%' }}><h1 className="obh" style={{ marginBottom: 12 }}>Avisos que importan</h1><p className="mut" style={{ margin: '0 0 24px', fontSize: '1rem' }}>Elige de qué quieres enterarte. Puedes cambiarlo después en tu perfil.</p>
          <div className="card s" style={{ padding: '0 16px', textAlign: 'left' }}>{rows.map(([k, l, s], i) => <div key={k} className="row" style={{ minHeight: 68, gap: 12, borderTop: i ? '1px solid var(--border)' : 0 }}><div style={{ flex: 1 }}><div className="t-base">{l}</div><div className="t-sm mut">{s}</div></div><Switch label={l} on={sw[k]} onChange={() => setSw({ ...sw, [k]: !sw[k] })} /></div>)}</div><div style={{ marginTop: 24 }}></div></div>}
        {n === 5 && <><div className="obdone"><Confetti /><svg viewBox="0 0 120 120" width="120" height="120"><circle className="dc" cx="60" cy="60" r="56" /><path className="dk" d="M36 62l17 17 31-36" /></svg></div><div><h1 className="obh" style={{ marginBottom: 12 }}>Todo listo, Camila</h1><p className="mut" style={{ margin: 0, fontSize: '1rem' }}>Tu Inicio te muestra primero lo que requiere tu atención.</p></div></>}
      </div>
      <Foot nb>
        <Btn onClick={() => { if (n === 4) sinAvisos.current = false; n === 5 ? finish() : adv(n + 1) }}>{lab[n]}</Btn>
        {n === 4 ? <Btn v="dark" onClick={() => { sinAvisos.current = true; adv(5) }}>Ahora no</Btn> : <div style={{ height: 48 }} />}
      </Foot></>)
}

/* ---------- Inicio ---------- */
function Home({ under, st, go, tab }) {
  const pk = vpk(st).filter(inLocker).map(lk)
  const pg = st.pkgs.find(esPedido)
  const total = st.bills.reduce((a, b) => a + b.v, 0)
  const act = st.passes.filter(p => p.status === 'vigente')
  const rsv = st.reservas.slice().sort((a, b) => dt(a.date) - dt(b.date))[0]
  const open = st.reqs.filter(r => r.status < 2)
  const nt = st.notices[0]
  useEffect(() => {
    const sc = document.querySelector('.scroll.home'), ph = document.querySelector('.phone')
    if (!sc || !ph) return
    const f = () => ph.classList.toggle('sb-scrolled', sc.scrollTop > sc.querySelector('.hero').offsetHeight - 70)
    sc.addEventListener('scroll', f, { passive: true }); f()
    return () => { sc.removeEventListener('scroll', f); ph.classList.remove('sb-scrolled') }
  }, [])
  const qa = [[QrCode, 'Nuevo pase', () => go('nuevoPase')], [Cal, 'Reservar', () => go('reservar')], [ClipboardList, 'Solicitud', () => go('solCat')], [Receipt, 'Pagar', () => (total > 0 ? under([['home'], ['pagar']], 'confPago', { method: 'Tarjeta ····4821' }) : go('pagar'))]]
  const iv = homeVar(st.sim), orig = iv === 'orig', venc = !!(st.sim && st.sim.vencido)
  // se cuentan cosas pendientes, igual que en el menú: paquetes y pedidos (Servicios) + saldo (Gestión)
  const pc = pendCons(st)
  const nAtt = pk.length + st.pkgs.filter(esPedido).length + (total > 0 ? 1 : 0) + pc.length, unrN = st.notices.filter(n => porLeer(n, st.read)).length
  const urg = st.notices.find(n => n.kind === 'urg'), otros = st.notices.filter(n => n !== urg)
  const [ht, setHt] = useState(null)
  const hv = ht || (nAtt > 0 ? 'at' : 'av')
  const main = (<>
        {urg && <Sum alert icon={CircleAlert} label="Urgente" value={urg.t} detail={urg.cuando} onClick={() => tab('avisos')} />}
        <Tabs items={[['at', 'Requiere atención', nAtt > 0 ? nAtt : undefined], ['av', 'Avisos', unrN > 0 ? unrN : undefined]]} value={hv} onChange={setHt} />
        {hv === 'at' ? <>
        {(total > 0 || pk.length > 0 || pg || pc.length > 0) && <div className="col" style={{ gap: 12 }}>
                    {pg && <Sum icon={Package} {...resumenPedido(pg)} onClick={() => go('enc', { ver: pg.id })} />}
          {total > 0 && <Sum alert={venc} icon={Receipt} label="Saldo por pagar" value={money(total)} detail={(st.sim && st.sim.vencido) ? 'Vencido el 10 de noviembre' : 'Vence el 10 de diciembre'} onClick={() => go('gest')} />}
          {pk.length > 0 && <Sum icon={Package} label="Paquetes" value={`${pk.length} por retirar`} detail={pk.map(p => `${p.from} (${p.locker})`).join(' · ')} onClick={() => go('enc')} />}
          {pc.length > 0 && <Sum icon={Vote} label="Consultas" value={`${pc.length} por responder`} detail={`${pc[0].t} · cierra el ${pc[0].cierra}`} onClick={() => (pc.length === 1 ? go('consulta', { id: pc[0].id }) : tab('avisos', { tab: 'c' }))} />}
        </div>}
        {!(total > 0 || pk.length > 0 || pg || pc.length > 0) && <div className="hecho">
          <h2>Todo al día</h2>
          {[['Gasto común', st.paid[0] ? `Pagado el ${st.paid[0].short}` : 'Sin deuda'], ['Paquetes', 'Nada por retirar'], ['Pedidos', 'Sin pagos en la entrada']].map(([t, d]) => <div key={t}><Check size={20} aria-hidden="true" /><span><span className="t-base">{t}</span><span className="t-xs mut">{d}</span></span></div>)}
        </div>}
        </> : <div className="col" style={{ gap: 12 }}>
          {st.notices.length === 0 && <div className="sum"><Tile icon={Bell} /><span className="b"><span className="t-lg">Sin avisos</span><span className="t-xs mut">Cuando administración publique algo, lo verás aquí.</span></span></div>}
          {otros.slice(0, 2).map(n => <Notice key={n.id} soft n={n.kind === 'man' ? n : { ...n, date: null }} onClick={() => tab('avisos')} />)}
          {otros.length > 2 && <button className="lnk" style={{ height: 28 }} onClick={() => tab('avisos')}>Ver todos los avisos</button>}
        </div>}
  </>)
  if (orig) return (
    <>
      <div className="hdr" style={{ paddingBottom: 0, alignItems: 'flex-start' }}>
        <div className="col" style={{ flex: 1, gap: 2, minWidth: 0 }}><h1 style={{ margin: 0, fontWeight: 400, fontSize: '1.75rem', lineHeight: '2.25rem' }}>Hola, Camila</h1><span className="t-sm mut">Los Aromos · Depto 304</span></div>
        <button className="av" aria-label="Perfil" onClick={() => go('perfil')} style={{ width: 40, height: 40, background: 'none', overflow: 'hidden', padding: 0, marginTop: -2 }}>{st.photo ? <img src={st.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : 'CR'}</button>
      </div>
      <div className="scroll nav-pad" style={{ paddingTop: 12 }}>
        <div className="row qas" style={{ gap: 8, alignItems: 'stretch' }}>
          {qa.map(([I, l, f], i) => <button key={l} className="qa" onClick={f}><Tile icon={I} size={40} ico={20} pri={i === 0} />{l}</button>)}
        </div>
        {main}
      </div></>)
  return (
    <>
      <div className="scroll nav-pad home" style={{ paddingTop: 0, paddingLeft: 0, paddingRight: 0, gap: 0 }}>
        <div className={'hero' + (iv === 'gris' ? ' g' : '')}>
          {iv === 'gris' && <div className="twk" aria-hidden="true"><i /><i /><i /><i /></div>}
          <div className="hrow">
            <div className="col" style={{ flex: 1, gap: 2, minWidth: 0 }}><img src="/logo-komon.svg" alt="Komón" className="hlogo hl-osc" /><img src="/logo-komon-claro.svg" alt="Komón" className="hlogo hl-cla" /><h1>Hola, Camila</h1><span className="t-sm">Los Aromos · Depto 304</span></div>
            <button className="av hbtn" aria-label="Perfil" onClick={() => go('perfil')} style={{ width: 40, height: 40, background: 'none', overflow: 'hidden', padding: 0, marginTop: -2 }}>{st.photo ? <img src={st.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : 'CR'}</button>
          </div>
          <div className="glass row qas" style={{ gap: 4, alignItems: 'stretch' }}>
            {qa.map(([I, l, f], i) => <button key={l} className="qa" onClick={f}><Tile icon={I} size={40} ico={20} pri={i === 0} />{l}</button>)}
          </div>
        </div>
        <div className="hsheet">
          {main}
        </div>
      </div></>)
}

function useSeen(read, onRead) {
  const ref = React.useRef(null)
  useEffect(() => {
    if (read || !onRead || !ref.current || typeof IntersectionObserver === 'undefined') return
    let t
    const io = new IntersectionObserver(([e]) => { clearTimeout(t); if (e.isIntersecting) t = setTimeout(onRead, 1400) }, { threshold: 0.6 })
    io.observe(ref.current)
    return () => { clearTimeout(t); io.disconnect() }
  }, [read])
  return ref
}
function ReadBar({ read, pri }) {
  const c = pri ? '#fff' : 'var(--content-muted)'
  return read
    ? <div className="row t-xs" style={{ gap: 6, marginTop: 4, color: c }}><Check size={16} aria-hidden="true" />Leído</div>
    : <div className="row t-xs" style={{ gap: 6, marginTop: 4, color: pri ? '#fff' : 'var(--content)', fontWeight: 510 }}><i style={{ width: 8, height: 8, borderRadius: 4, background: pri ? '#fff' : 'var(--primary)', flex: 'none' }} aria-hidden="true" />Nuevo</div>
}
function Notice({ n, onClick, action, read, onRead, soft }) {
  const pri = n.kind === 'urg' && !soft, seen = useSeen(read, onRead)
  const Ic = n.kind === 'urg' ? CircleAlert : n.kind === 'com' ? Megaphone : Wrench
  return (
    <div ref={seen} role="button" onClick={() => { if (onRead && !read) onRead(); if (onClick) onClick() }} className={pri ? 'col' : 'col gcard'} style={{ gap: 8, padding: 20, borderRadius: 'var(--r-2xl)', background: pri ? 'color-mix(in srgb, var(--primary) 88%, #000)' : undefined, color: pri ? '#fff' : undefined, cursor: 'pointer' }}>
      <div className="row" style={{ gap: 8, minHeight: 20 }}>
        <Ic size={20} /><span className="t-sm" style={{ flex: 1, fontWeight: 510 }}>{n.eyebrow}</span>
        {n.date && <span className="t-xs" style={{ color: pri ? '#fff' : 'var(--content-muted)' }}>{n.date}</span>}
        {action && <span className="tile" style={{ width: 40, height: 40, background: pri ? '#f3f3f3' : 'var(--content)', color: pri ? '#1b1d1b' : 'var(--surface)' }}><ArrowUpRight size={20} /></span>}
      </div>
      <div className="t-lg">{n.t}</div>
      <div className="t-sm" style={{ opacity: .9 }}>{n.s}</div>
      {onRead && <ReadBar read={read} pri={pri} />}
    </div>)
}

const porLeer = (n, read) => n.badge !== 'Finalizada' && !(read || []).includes(n.id)

function ManCard({ n, read, onRead }) {
  const fin = n.badge === 'Finalizada', seen = useSeen(read || fin, onRead)
  return (
    <div ref={seen} className="card s col" style={{ gap: 12 }}>
      <div className="row" style={{ gap: 12, alignItems: 'flex-start' }}><Wrench size={22} style={{ marginTop: 2 }} /><span className="t-base" style={{ flex: 1, fontWeight: 400 }}>{n.t}</span><span className="tag">{n.badge}</span></div>
      <div className="col" style={{ gap: 4 }}><span className="t-xs mut">{n.date}</span>{n.time && <span className="t-xs mut">{n.time}</span>}{n.s && <span className="t-xs" style={{ marginTop: 8 }}>{n.s}</span>}</div>
      {onRead && !fin && <ReadBar read={read} />}
    </div>)
}

/* ---------- Accesos ---------- */
const STC = { usado: '#818181', revocado: '#dc2626', expirado: '#818181' }
function Accesos({ st, go, back }) {
  const [t, setT] = useState('v')
  const vig = st.passes.filter(p => p.status === 'vigente'), hist = st.passes.filter(p => p.status !== 'vigente')
  return (
    <>
      <Header title="Accesos" onBack={back} />
      <div className="scroll nav-pad" style={{ paddingTop: 12 }}>
        <Tabs items={[['v', 'Vigentes', vig.length], ['h', 'Historial']]} value={t} onChange={setT} />
        {t === 'v' && vig.length === 0 && <div className="col center" style={{ gap: 12, paddingTop: 24 }}>
          <span className="tile" style={{ width: 96, height: 96 }}><QrCode size={40} strokeWidth={1.6} /></span>
          <span className="t-lg" style={{ marginTop: 8 }}>No tienes pases vigentes</span>
          <span className="t-sm mut" style={{ maxWidth: 260 }}>Crea un pase para que tus visitas entren sin llamar a conserjería.</span>
          <div style={{ height: 8 }} /><Btn onClick={() => go('nuevoPase')}>Crear pase</Btn></div>}
        {t === 'v' && vig.map(p => (
          <div key={p.id} className="card col" style={{ gap: 16 }}>
            <div className="row" style={{ gap: 12 }}>
              <span className="av" style={{ width: 48, height: 48 }}>{initials(p.name)}</span>
              <div className="col" style={{ gap: 4, minWidth: 0 }}><span className="t-base" style={{ fontWeight: 400 }}>{p.name}</span><span className="tag" style={{ alignSelf: 'flex-start' }}>{p.kind} • <Clock size={12} /> {p.when}</span></div>
            </div>
            <div className="col" style={{ gap: 12 }}><Recorrido pasos={pasosPase(p)} /><span className="t-xs mut">{passNow(p).t}</span></div>
            <PinBox label="PIN de visita" pin={p.pin} />
            <div className="row" style={{ gap: 12 }}><Btn v="inv" onClick={() => go('pase', { id: p.id })}>Ver</Btn><Btn v="dangert" onClick={() => go('pase', { id: p.id, ask: true })}>Revocar</Btn></div>
          </div>))}
        {t === 'h' && hist.map(p => (
          <button key={p.id} onClick={() => go('pase', { id: p.id })} className="row rowc" style={{ alignItems: 'flex-start' }}>
            <span className="av" style={{ width: 40, height: 40 }}>{initials(p.name)}</span>
            <div className="col" style={{ flex: 1, gap: 6, minWidth: 0 }}>
              <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}><span className="t-base" style={{ fontWeight: 400 }}>{p.name}</span><Dot c={STC[p.status]} t={p.status} /></div>
              <span className="tag" style={{ alignSelf: 'flex-start' }}>{p.kind} • <Clock size={12} /> {p.when}</span>
            </div>
          </button>))}
      </div>
      {t === 'v' && vig.length > 0 && <button className="fab" onClick={() => go('nuevoPase')}><Plus size={20} /> Nuevo pase</button>}
    </>)
}

/* PRUEBA "todo deja huella": qué pasó con un pase y quién lo registró */
const CONSERJE = 'Héctor Muñoz'
const passNow = x => {
  if (x.outAt) return { c: 'var(--content-muted)', t: `Ya salió · ${x.outAt}` }
  if (x.inAt) return { c: 'var(--success)', t: `En el edificio · ${x.inBy} registró su entrada, ${x.inAt}` }
  if (x.sentAt) return { c: 'var(--primary)', t: 'Pase compartido · todavía no llega' }
  return { c: 'var(--content-muted)', t: 'Todavía no compartes el pase' }
}
/* PRUEBA "el recorrido": la misma línea de pasos, a la vista en cada cosa */
// pasos: [nombre, hecho]
function Recorrido({ pasos }) {
  const ult = pasos.map(q => q[1]).lastIndexOf(true)
  return (
    <div className="rec" role="img" aria-label={`Recorrido: paso ${ult + 1} de ${pasos.length}, ${pasos[ult][0]}`}>
      {pasos.map(([t, ok], i) => <span key={t} className={i === ult ? 'cur' : ok ? 'done' : ''}><b />{t}</span>)}
    </div>)
}
const pasosPase = x => [['Creado', true], ['Compartido', !!(x.sentAt || x.inAt)], ['Entró', !!x.inAt], ['Salió', !!x.outAt]]
const pasosPaquete = p => [['Llegó', true], [p.locker === 'Conserjería' ? 'En conserjería' : 'En locker', true], ['Retirado', p.status === 'retirado']]
const pasosSol = r => ['Recibida', 'En gestión', 'Resuelta'].map((t, i) => [t, i <= r.status])
function PassTrace({ x }) {
  const steps = [['Creaste el pase', x.created]]
  const act = x.status === 'vigente'
  if (x.sentAt) steps.push(['Compartiste el pase', x.sentAt])
  else if (act) steps.push(['Compartir el pase', 'Pendiente', true])
  if (x.inAt) steps.push(['Entró al edificio', `${x.inAt} · lo registró ${x.inBy}, conserje`])
  else if (act) steps.push(['Entrada al edificio', 'Te avisamos cuando conserjería la registre', true])
  if (x.outAt) steps.push(['Salió del edificio', `${x.outAt} · lo registró ${x.inBy}, conserje`])
  else if (act) steps.push(['Salida', 'Pendiente', true])
  if (x.status === 'revocado') steps.push(['Revocaste el pase', x.revokedOn || (x.revokedAt ? 'Hoy, ' + x.revokedAt : 'Sin hora registrada')])
  if (x.status === 'expirado') steps.push(['El pase venció', 'Nadie entró con este pase'])
  const done = steps.filter(s => !s[2]).length
  return (
    <div className="card"><span className="t-base" style={{ display: 'block', marginBottom: 16, fontWeight: 400 }}>Qué ha pasado</span>
      <div className="tl">{steps.map(([t, s, pend], i) => <div key={t} className={'it ' + (pend ? '' : i === done - 1 && act ? 'cur' : 'done')}><b />
        <div className="t-sm" style={{ fontWeight: 510, color: pend ? 'var(--content-muted)' : undefined }}>{t}</div>
        <div className="t-xs mut">{s}</div></div>)}</div></div>)
}

const SPOTS = ['V-01', 'V-02', 'V-03', 'V-04']
const addH = (t, h) => { const [a, b] = t.split(':').map(Number); const m = a * 60 + b + h * 60, r = m % 1440; return { end: String(Math.floor(r / 60)).padStart(2, '0') + ':' + String(r % 60).padStart(2, '0'), next: m >= 1440 } }
const plateOk = v => /^[A-Za-z]{4}\d{2}$|^[A-Za-z]{2}\d{4}$/.test(v.replace(/[\s-]/g, ''))
function NuevoPase({ st, up, back, replace, toast }) {
  const [kind, setKind] = useState('Visita')
  const [name, setName] = useState('')
  const [rut, setRut] = useState('')
  const [dur, setDur] = useState('4 horas')
  const [date, setDate] = useState(null)
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [car, setCar] = useState(false)
  const [plate, setPlate] = useState('')
  const libres = SPOTS.filter(x => !st.passes.some(q => q.status === 'vigente' && q.park === x))
  const [er, setEr] = useState({})
  const create = () => {
    const e = {}
    if (name.trim().length < 2) e.name = 'Escribe el nombre de la visita'
    if (rut.trim() && !/^\d{1,2}\.?\d{3}\.?\d{3}-?[\dkK]$/.test(rut.trim())) e.rut = 'Revisa el RUT. Ejemplo: 12.345.678-9'
    if (dur === 'Elegir horario') {
      if (!date) e.date = 'Elige una fecha en el calendario'
      if (!from || !to) e.time = 'Elige la hora de inicio y de término'
      else if (to <= from) e.time = 'La hora de término debe ser posterior al inicio'
    }
    if (car && !plateOk(plate.trim())) e.plate = 'Revisa la patente. Ejemplo: ABCD12'
    setEr(e)
    if (Object.keys(e).length) { setTimeout(() => document.querySelector('[aria-invalid="true"], .errtxt')?.scrollIntoView({ block: 'center' }), 30); setTimeout(() => document.querySelector('[aria-invalid="true"]')?.focus(), 60); return }
    const id = 'p' + Date.now(), n = name.trim()
    const pin = String(1000 + Math.floor(Math.random() * 9000))
    const now = hhmm()
    let when, valid, long
    if (dur === 'Elegir horario') { const lab = `${date.getDate()} ${MESES[date.getMonth()].slice(0, 3)}`; when = `${lab} · ${from} - ${to}`; valid = `${lab}, ${to}`; long = `el ${lab} de ${from} a ${to}` }
    else { const { end, next } = addH(now, parseInt(dur)); when = `${now} - ${next ? 'mañana ' : ''}${end}`; valid = `${next ? 'Mañana' : 'Hoy'}, ${end}`; long = `${next ? 'hasta mañana a' : 'hoy hasta'} las ${end}` }
    const park = car ? libres[0] : null, pl = car ? plate.replace(/[\s-]/g, '').toUpperCase() : null
    up(s => ({ passes: [{ id, name: n, kind, when, pin, rut: rut || '—', created: 'Hoy, ' + hhmm(), valid, long, status: 'vigente', park, plate: pl }, ...s.passes] }))
    replace('paseCreado', { id })
  }
  return (
    <>
      <Header title="Nuevo pase" onBack={back} />
      <div className="scroll" style={{ gap: 20, paddingTop: 4 }}>
        <div><span className="lbl" style={{ marginBottom: 12 }}>Tipo de pase</span><div className="chips">{['Visita', 'Proveedor'].map(k => <button key={k} className={'chip' + (kind === k ? ' on' : '')} onClick={() => setKind(k)}>{k}</button>)}</div><p style={{ marginTop: 10, fontSize: ".8125rem", color: "var(--content-muted)" }}>¿Un paquete? Lo reciben en el locker o en conserjería, sin pase.</p></div>
        <div><label className="lbl" htmlFor="nm" style={{ marginBottom: 8 }}>Nombre de la visita</label><input id="nm" className={'field' + (er.name ? ' bad' : '')} aria-invalid={!!er.name} aria-describedby="nm-h" placeholder="Ej: Pedro Rojas" value={name} onChange={e => { setName(e.target.value); setEr(x => ({ ...x, name: null })) }} /><Hint id="nm-h" err={er.name}>Como aparecerá en el pase</Hint></div>
        <div><label className="lbl" htmlFor="rut" style={{ marginBottom: 8 }}>RUT (opcional)</label><input id="rut" className={'field' + (er.rut ? ' bad' : '')} aria-invalid={!!er.rut} aria-describedby="rut-h" placeholder="Ej: 12.345.678-9" inputMode="text" value={rut} onChange={e => { setRut(e.target.value); setEr(x => ({ ...x, rut: null })) }} /><Hint id="rut-h" err={er.rut}>Solo si conserjería lo necesita</Hint></div>
        <div><span className="lbl" style={{ marginBottom: 12 }}>Duración</span><div className="chips">{['2 horas', '4 horas', '8 horas', 'Elegir horario'].map(k => <button key={k} className={'chip' + (dur === k ? ' on' : '')} onClick={() => setDur(k)}>{k}</button>)}</div>
          <p className="t-xs mut" style={{ margin: '8px 0 0' }}>{dur === 'Elegir horario' ? 'Elige el día y el rango de horas en que puede entrar.' : (({ end, next }) => `Vale desde que creas el pase hasta las ${end}${next ? ' de mañana' : ''}.`)(addH(hhmm(), parseInt(dur)))}</p></div>
        {dur === 'Elegir horario' && <>
          <Calendar value={date} onChange={d => { setDate(d); setEr(x => ({ ...x, date: null })) }} />{er.date && <p className="errtxt" role="alert"><CircleAlert size={14} />{er.date}</p>}
          <div className="row" style={{ gap: 12, alignItems: 'flex-start' }}>
            <div style={{ flex: 1 }}><label className="lbl" htmlFor="t1" style={{ marginBottom: 8 }}>Desde</label><input id="t1" type="time" className={'field' + (er.time ? ' bad' : '')} aria-invalid={!!er.time} value={from} onChange={e => { setFrom(e.target.value); setEr(x => ({ ...x, time: null })) }} /></div>
            <div style={{ flex: 1 }}><label className="lbl" htmlFor="t2" style={{ marginBottom: 8 }}>Hasta</label><input id="t2" type="time" className={'field' + (er.time ? ' bad' : '')} aria-invalid={!!er.time} value={to} onChange={e => { setTo(e.target.value); setEr(x => ({ ...x, time: null })) }} /></div>
          </div>{er.time && <p className="errtxt" role="alert"><CircleAlert size={14} />{er.time}</p>}</>}
        <div className="card s col" style={{ gap: 12 }}>
          <div className="row" style={{ gap: 12 }}><Tile icon={Car} /><div className="col" style={{ flex: 1 }}><span className="t-base">Viene en auto</span><span className="t-xs mut">{libres.length ? `Reservamos un estacionamiento de visitas por el mismo horario. Quedan ${libres.length} de ${SPOTS.length}.` : 'Hoy no quedan estacionamientos de visitas.'}</span></div>
            <Switch label="Viene en auto" on={car} onChange={() => libres.length && setCar(!car)} /></div>
          {car && <div><label className="lbl" htmlFor="pt" style={{ marginBottom: 8 }}>Patente</label><input id="pt" className={'field' + (er.plate ? ' bad' : '')} aria-invalid={!!er.plate} placeholder="Ej: ABCD12" autoCapitalize="characters" value={plate} onChange={e => { setPlate(e.target.value.toUpperCase()); setEr(x => ({ ...x, plate: null })) }} />{er.plate && <p className="errtxt" role="alert"><CircleAlert size={14} />{er.plate}</p>}</div>}
        </div>
      </div>
      <Foot><Btn onClick={create}>Crear pase</Btn></Foot></>)
}

function PaseCreado({ st, up, p, tab, under, toast }) {
  const x = st.passes.find(q => q.id === p.id)
  if (!x) return null
  return (
    <>
      <div className="scroll center" style={{ paddingTop: 'calc(env(safe-area-inset-top) + 56px)', gap: 16 }}>
        <h1 className="rt" style={{ marginTop: 0 }}>Pase creado</h1>
        <p className="t-sm mut" style={{ margin: 0 }}>{x.name} · {x.kind} · Válido {x.long || 'hoy hasta las 23:59'}</p>
        {x.park && <p className="t-sm" style={{ margin: 0 }}>Estacionamiento {x.park} · Patente {x.plate}</p>}
        <Qr seed={x.id + x.name} size={160} />
        <div style={{ width: '100%' }}><PinBox label="PIN de visita" pin={x.pin} /></div>
        <p className="t-xs mut" style={{ margin: 0, maxWidth: 280 }}>Te avisaremos cuando conserjería registre su entrada. Podrás seguirlo en Accesos.</p>
      </div>
      <Foot nb><Btn v="inv" onClick={() => { up(s => ({ passes: s.passes.map(q => (q.id === x.id ? { ...q, sentAt: q.sentAt || 'Hoy, ' + hhmm() } : q)) })); toast('Pase enviado a ' + x.name) }}>Compartir pase</Btn><Btn v="dark" onClick={() => under(['serv'], 'accesos')}>Listo</Btn></Foot></>)
}

function PaseRevocado({ st, p, tab, under }) {
  const x = st.passes.find(q => q.id === p.id)
  if (!x) return null
  return (
    <>
      <div className="scroll center" style={{ paddingTop: 'calc(env(safe-area-inset-top) + 48px)', gap: 16 }}>
        <h1 className="rt" style={{ marginTop: 0 }}>Pase revocado</h1>
        <p className="t-sm mut" style={{ margin: 0 }}>El acceso de {x.name} fue anulado y avisamos a conserjería.</p>
        <Qr seed={x.id + x.name} size={160} dim bad />
        <div className="card s" style={{ width: '100%', padding: '12px 24px' }}><KV k="Pase" v={`${x.name} · ${x.kind}`} /><KV k="Revocado" v={'Hoy, ' + (x.revokedAt || hhmm())} /></div>
      </div>
      <Foot nb><Btn v="dark" onClick={() => under([['serv'], ['accesos']], 'nuevoPase')}>Crear otro pase</Btn><Btn v="inv" onClick={() => under(['serv'], 'accesos')}>Volver a Accesos</Btn></Foot></>)
}

function PaseDetalle({ st, up, p, back, replace, toast }) {
  const [ask, setAsk] = useState(!!p.ask)
  const x = st.passes.find(q => q.id === p.id)
  if (!x) return null
  const act = x.status === 'vigente'
  const revoke = () => { up(s => ({ passes: s.passes.map(q => (q.id === x.id ? { ...q, status: 'revocado', revokedAt: hhmm() } : q)) })); replace('paseRev', { id: x.id }) }
  const stColor = act ? 'var(--primary)' : STC[x.status]
  const mark = (data, msg) => { up(s => ({ passes: s.passes.map(q => (q.id === x.id ? { ...q, ...data } : q)) })); toast(msg) }
  const share = () => mark({ sentAt: x.sentAt || 'Hoy, ' + hhmm() }, 'Pase compartido')
  return (
    <>
      <Header title="Pase de visita" onBack={back} />
      <div className="scroll" style={{ paddingTop: 4 }}>
        <div className="card col" style={{ gap: 16, alignItems: 'stretch' }}>
          <div className="row" style={{ gap: 12 }}><span className="av" style={{ width: 48, height: 48 }}>{initials(x.name)}</span>
            <div className="col"><span className="t-base">{x.name}</span><Dot c={stColor} t={x.status} /></div></div>
          {act && <div className="col" style={{ gap: 12 }}><Recorrido pasos={pasosPase(x)} /><span className="t-xs mut">{passNow(x).t}</span></div>}
          <div style={{ alignSelf: 'center' }}><Qr seed={x.id + x.name} size={140} dim={!act} /></div>
          <PinBox label="PIN de visita" pin={x.pin} />
        </div>
        <PassTrace x={x} />
        <div className="card"><KV k="RUT" v={x.rut} /><KV k="Tipo" v={x.kind} /><KV k="Creado" v={x.created} /><KV k="Vence" v={x.valid || '—'} />{x.park && <KV k="Estacionamiento" v={`${x.park} · ${x.plate}`} />}</div>
        {act && !x.outAt && st.sim && st.sim.avanzar && <button className="lnk" style={{ color: 'var(--content-subtle)', fontWeight: 400 }} onClick={() => (x.inAt ? mark({ outAt: 'Hoy, ' + hhmm(), status: 'usado' }, `${CONSERJE} registró la salida de ${x.name}`) : mark({ sentAt: x.sentAt || 'Hoy, ' + hhmm(), inAt: 'Hoy, ' + hhmm(), inBy: CONSERJE }, `${CONSERJE} registró la entrada de ${x.name}`))}>Demo: registrar {x.inAt ? 'salida' : 'entrada'} (moderador)</button>}
      </div>
      <Foot><Btn v="dark" onClick={share}>Compartir</Btn>{act && <Btn v="dangert" onClick={() => setAsk(true)}>Revocar pase</Btn>}</Foot>
      {ask && <Sheet onClose={() => setAsk(false)}>
        <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 510 }}>¿Revocar el pase de {x.name}?</h2>
        <p className="t-xs mut" style={{ margin: '0 0 8px' }}>El QR y el PIN dejarán de funcionar de inmediato. Esta acción no se puede deshacer.</p>
        <Btn v="danger" onClick={revoke}>Sí, revocar</Btn><Btn v="dark" onClick={() => setAsk(false)}>Cancelar</Btn></Sheet>}
    </>)
}

/* ---------- Lockers (antes Encomiendas) ---------- */
// Paquete por retirar: en un locker electrónico o guardado por el conserje (locker: 'Conserjería')
const inLocker = p => p.status === 'locker'
// Modo moderador «Edificio sin lockers»: los paquetes se guardan en conserjería y no se ofrece arrendar locker
const sinLocker = st => !!(st.sim && st.sim.sinLocker)
const vpk = st => (sinLocker(st) ? st.pkgs.map(p => (inLocker(p) ? { ...p, locker: 'Conserjería' } : p)) : st.pkgs)
const enConserje = p => p.locker === 'Conserjería'
// Pedido por pagar: con el repartidor en la entrada o ya dejado en conserjería (no ocupa locker)
const esPedido = p => p.status === 'pago' || p.status === 'porteria'
const resumenPedido = p => p.status === 'pago'
  ? { alert: true, label: `Pedido por pagar · ${p.from}`, value: p.amount, detail: p.coming ? 'Avisamos al repartidor: vas en camino' : `Repartidor esperando hace ${p.wait} min` }
  : { label: `En conserjería · ${p.from}`, value: p.amount, detail: 'Retira y paga antes de las 22:00' }
const lk = p => ({ locker: 'A-12', size: 'Mediano', kind: 'Paquete', until: '30 nov, 18:00', ...p })
// Extender plazo: suma un día a un plazo como '30 nov, 18:00'
const MES3 = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
const masUnDia = s => { const m = /^(\d+) (\w+)(.*)$/.exec(s || ''), i = m ? MES3.indexOf(m[2]) : -1; if (i < 0) return s; const d = new Date(2026, i, +m[1] + 1); return `${d.getDate()} ${MES3[d.getMonth()]}${m[3]}` }
const PRECIO_EXT = 500 // de ejemplo: el monto real está por acordar con la administración
// Arriendo de locker: precios de ejemplo para el testeo (por acordar con la administración)
const TALLAS = [['Pequeño', 'Sobres y bolsas', 3000], ['Mediano', 'Cajas de zapatos', 5000], ['Grande', 'Cajas grandes', 8000]]
const tallaOf = n => TALLAS.find(x => x[0] === n) || TALLAS[1]
const conOf = x => (x && x.by) || CONSERJE
const evOf = (st, ref) => (st.evals || []).find(e => e.ref === ref)
function Stars({ v, onChange, size = 40 }) {
  const L = ['', 'Muy mala', 'Mala', 'Regular', 'Buena', 'Muy buena']
  return (
    <div className="col" style={{ gap: 4, alignItems: 'center' }}>
      <div className="row" role="radiogroup" aria-label="Puntaje de 1 a 5" style={{ gap: 4, justifyContent: 'center' }}>
        {[1, 2, 3, 4, 5].map(i => <button key={i} role="radio" aria-checked={v === i} aria-label={i + ' de 5'} className="star" onClick={() => onChange(i)}><Star size={size} strokeWidth={1.5} fill={i <= v ? 'var(--primary)' : 'none'} color={i <= v ? 'var(--primary)' : 'var(--content-muted)'} /></button>)}
      </div>
      <span className="t-sm mut" style={{ minHeight: 20 }} aria-live="polite">{v ? L[v] : 'Toca una estrella'}</span>
    </div>)
}
function EvalCon({ st, up, back, p, toast }) {
  const [rate, setRate] = useState(0)
  const [mot, setMot] = useState(p.motivo || 'Otro')
  const [txt, setTxt] = useState('')
  const who = p.conserje || CONSERJE
  const send = () => { up(s => ({ evals: [{ id: 'e' + Date.now(), conserje: who, puntaje: rate, comentario: txt.trim(), motivo: mot, fecha: 'Hoy, ' + hhmm(), ref: p.ref || null }, ...(s.evals || [])] })); toast('Gracias por tu evaluación'); back() }
  return (
    <>
      <Header title="Evaluar al conserje" onBack={back} />
      <div className="scroll" style={{ paddingTop: 0, gap: 20 }}>
        <div className="card s row" style={{ gap: 12 }}><span className="av" style={{ width: 48, height: 48 }}>{initials(who)}</span><div className="col"><span className="t-base">{who}</span><span className="t-xs mut">Conserje · Turno {(CONSERJES[who] || CONSERJES[CONSERJE]).turno.toLowerCase()}, {(CONSERJES[who] || CONSERJES[CONSERJE]).rango}</span></div></div>
        <div className="col" style={{ gap: 8 }}><span className="lbl" style={{ textAlign: 'center' }}>¿Cómo fue su atención?</span><Stars v={rate} onChange={setRate} /></div>
        <div><span className="lbl" id="mo-l" style={{ marginBottom: 8, display: 'block' }}>Motivo</span>
          <div className="row" role="radiogroup" aria-labelledby="mo-l" style={{ gap: 8 }}>{['Paquete', 'Visita', 'Otro'].map(m => <button key={m} role="radio" aria-checked={mot === m} className={'chip' + (mot === m ? ' on' : '')} style={{ flex: 1, justifyContent: 'center' }} onClick={() => setMot(m)}>{m}</button>)}</div></div>
        <div><label className="lbl" htmlFor="ev-c" style={{ marginBottom: 8 }}>Comentario <span className="mut">(opcional)</span></label><textarea id="ev-c" className="field" rows={3} placeholder="Cuéntanos qué salió bien o qué mejorar" value={txt} onChange={e => setTxt(e.target.value)} /></div>
        <p className="t-xs mut" style={{ margin: 0 }}>Evaluamos el servicio, no a la persona. La administración ve tu puntaje y comentario, sin tu nombre.</p>
      </div>
      <Foot><Btn disabled={!rate} onClick={send}>Enviar evaluación</Btn></Foot></>)
}

function Encomiendas({ st, up, back, deep, toast, p: params }) {
  const [t, setT] = useState('p')
  const sinL = sinLocker(st)
  const pedidos = st.pkgs.filter(esPedido), lp = vpk(st).filter(inLocker).map(lk), lr = st.pkgs.filter(p => p.status === 'retirado')
  const list = t === 'p' ? lp : lr
  const [ver, setVer] = useState(params.ver || null)
  const ped = pedidos.find(q => q.id === ver)
  const cambiar = (id, cambios) => up(s => ({ pkgs: s.pkgs.map(q => (q.id === id ? { ...q, ...cambios } : q)) }))
  const [open, setOpen] = useState(null)
  const [tries, setTries] = useState(1)
  const [busy, setBusy] = useState(false)
  const [fixed, setFixed] = useState(false)
  const [listo, setListo] = useState(null)
  const lockFail = !!(st.sim && st.sim.lock) && !fixed && !!open && !enConserje(open)
  useEffect(() => { if (listo) vibrar('ok') }, [listo])
  useEffect(() => { if (lockFail) vibrar('error') }, [lockFail, tries])
  const abrir = q => { setTries(1); setFixed(false); setBusy(false); setListo(null); setOpen(q) }
  // En la vida real lo avisa el locker o el conserje; aquí lo simula el botón de demo
  const retirado = id => { cambiar(id, { status: 'retirado', out: 'Hoy, ' + hhmm() }); setListo(hhmm()) }
  const retry = () => { setBusy(true); setTimeout(() => { setBusy(false); if (tries + 1 >= 3) setFixed(true); else setTries(tries + 1) }, 1300) }
  const confirm = id => { up(s => ({ pkgs: s.pkgs.map(q => (q.id === id ? { ...q, status: 'retirado', out: 'Hoy, ' + hhmm() } : q)) })); setOpen(null); vibrar('ok'); toast('Retiro registrado') }
  const del = id => up(s => ({ pkgs: s.pkgs.filter(q => q.id !== id) }))
  const [ext, setExt] = useState(null) // paquete al que se le extiende el plazo
  const extGratis = !(st.extMes > 0)
  const extender = p => { const hasta = masUnDia(p.until); up(s => ({ extMes: (s.extMes || 0) + 1, pkgs: s.pkgs.map(q => (q.id === p.id ? { ...lk(q), until: hasta, ext: true } : q)) })); setExt(null); vibrar('ok'); toast('Plazo extendido hasta el ' + hasta) }
  const arr = st.arriendo // { status: 'pendiente' | 'activo', size, locker, pin }
  const [hoja, setHoja] = useState(null) // 'arrendar' | 'abrir' | 'cancelar'
  const [talla, setTalla] = useState('Mediano')
  const pedirLocker = () => { up(() => ({ arriendo: { status: 'pendiente', size: talla } })); setHoja(null); toast('Solicitud enviada a la administración') }
  const [preg, setPreg] = useState(null) // confirmación pendiente: { tipo: 'borrar' | 'ajeno', p }
  const confirmarPreg = () => {
    if (preg.tipo === 'borrar') { del(preg.p.id); toast('Borrado de la lista') }
    else { cambiar(preg.p.id, { ajeno: true }); toast('Avisamos a conserjería') }
    setPreg(null)
  }
  const card = p => (
          <div key={p.id} className="card col" style={{ gap: 12 }}>
            <div className="row" style={{ gap: 12 }}><Tile icon={p.kind === 'Documento' ? FileText : Package} /><div className="col" style={{ flex: 1, minWidth: 0 }}><span className="t-base" style={{ fontWeight: 400 }}>{p.from}</span><span className="t-xs mut">{p.kind} · {p.info}</span></div></div>
            <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
              <span className="tag">{enConserje(p) ? p.locker : p.locker ? <><Lock size={12} /> Locker {p.locker}</> : 'En la entrada'}</span>
              {p.amount ? <span className="tag">Pagaste {p.amount}</span> : !enConserje(p) && <span className="tag">{p.size}</span>}</div>
            <Recorrido pasos={pasosPaquete(p)} />
            {t === 'p' && p.ajeno ? <>
              <div className="row t-xs mut" style={{ gap: 8, alignItems: 'flex-start' }}><Clock size={14} style={{ flex: 'none', marginTop: 1 }} />Avisaste que no es tuyo. Conserjería lo está revisando.</div>
              <Btn v="dark" onClick={() => cambiar(p.id, { ajeno: false })}>Sí era mío</Btn></> : t === 'p' ? <>
              <div className="row t-xs mut" style={{ gap: 8, alignItems: 'flex-start' }}><Clock size={14} style={{ flex: 'none', marginTop: 1 }} />{p.at ? `${conOf(p)} lo recibió ${p.at}. ` : ''}Retira antes del {p.until}{p.ext ? ' (plazo extendido)' : ''}</div>
              <Btn v="inv" onClick={() => abrir(p)}>{enConserje(p) ? 'Ver código de retiro' : 'Abrir locker'}</Btn>
              {!enConserje(p) && !p.ext && <button className="lnk" style={{ alignSelf: 'center' }} onClick={() => setExt(p)}>¿No alcanzas? Extender 24 horas</button>}</> : <>
              <div className="row t-xs mut" style={{ gap: 8 }}><Clock size={14} />Retirado {p.out || 'anteriormente'}</div>
              <Btn v="dark" onClick={() => setPreg({ tipo: 'borrar', p })}>Borrar de la lista</Btn></>}
          </div>)
  return (
    <>
      <Header title="Paquetes" onBack={back} />
      <div className="scroll nav-pad" style={{ paddingTop: 12 }}>
        <div className="row t-xs mut" style={{ gap: 8, alignItems: 'flex-start' }}><Lock size={16} style={{ flex: 'none', marginTop: 1 }} />Te avisamos cuando llega un paquete. {sinL ? 'Lo retiras con un código, en conserjería.' : 'Lo retiras con un código, en el locker del lobby o en conserjería.'}</div>
        {pedidos.map(q => <Sum key={q.id} icon={Package} {...resumenPedido(q)} onClick={() => setVer(q.id)} />)}
        <Tabs items={[['p', 'Por retirar', lp.length], ['r', 'Retirados', lr.length]]} value={t} onChange={setT} />
        {list.length === 0 && <div className="card center col" style={{ gap: 8 }}><span className="t-base">{t === 'p' ? 'No tienes paquetes por retirar' : 'No hay retiros anteriores'}</span></div>}
        {list.map(card)}
        {t === 'p' && !sinL && (arr && arr.status === 'activo' ? (
          <div className="card col" style={{ gap: 12 }}>
            <div className="row" style={{ gap: 12 }}><Tile icon={Lock} /><div className="col" style={{ flex: 1, minWidth: 0 }}><span className="t-base" style={{ fontWeight: 400 }}>Tu locker {arr.locker}</span><span className="t-xs mut">{arr.size} · {money(tallaOf(arr.size)[2])} al mes · sin plazo</span></div><span className="tag">Arrendado</span></div>
            <p className="t-xs mut" style={{ margin: 0 }}>Lo que llegue y quepa se guarda aquí. Si no cabe, va a un locker común con plazo de 48 horas.</p>
            <Btn v="inv" onClick={() => setHoja('abrir')}>Abrir mi locker</Btn>
            <button className="lnk" style={{ alignSelf: 'center' }} onClick={() => setHoja('cancelar')}>Cancelar arriendo</button>
          </div>) : arr && arr.status === 'pendiente' ? (
          <div className="card col" style={{ gap: 12 }}>
            <div className="row" style={{ gap: 12 }}><Tile icon={Clock} /><div className="col" style={{ flex: 1, minWidth: 0 }}><span className="t-base" style={{ fontWeight: 400 }}>Solicitud de locker enviada</span><span className="t-xs mut">{arr.size} · {money(tallaOf(arr.size)[2])} al mes</span></div></div>
            <p className="t-xs mut" style={{ margin: 0 }}>La administración la revisa según los lockers disponibles. Te avisamos cuando esté listo.</p>
            <Btn v="dark" onClick={() => { up(() => ({ arriendo: null })); toast('Solicitud cancelada') }}>Cancelar solicitud</Btn>
            {st.sim && st.sim.avanzar && <button className="lnk" style={{ color: 'var(--content-subtle)', fontWeight: 400, alignSelf: 'center' }} onClick={() => { up(() => ({ arriendo: { ...arr, status: 'activo', locker: 'B-03', pin: '2468' } })); vibrar('ok'); toast('Tu locker B-03 está listo') }}>Demo: aprobar solicitud (moderador)</button>}
          </div>) : (
          <div className="card col" style={{ gap: 12 }}>
            <div className="row" style={{ gap: 12 }}><Tile icon={Lock} /><div className="col" style={{ flex: 1, minWidth: 0 }}><span className="t-base" style={{ fontWeight: 400 }}>Arrienda un locker propio</span><span className="t-xs mut">Tus paquetes te esperan sin plazo. Desde {money(TALLAS[0][2])} al mes.</span></div></div>
            <Btn v="inv" onClick={() => setHoja('arrendar')}>Ver tamaños y precios</Btn>
          </div>))}
      </div>
      {ext && <Sheet onClose={() => setExt(null)}>
        <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 510 }}>¿Extender el plazo 24 horas?</h2>
        <p className="t-xs mut" style={{ margin: 0 }}>Tu paquete de {ext.from} se queda en el locker <span style={{ whiteSpace: 'nowrap' }}>{ext.locker}</span> hasta el {masUnDia(ext.until)}. Puedes extender una vez por paquete.</p>
        <div className="row t-xs" style={{ gap: 8, alignItems: 'flex-start' }}><Info size={14} style={{ flex: 'none', marginTop: 1 }} />{extGratis ? 'Es tu primera extensión del mes: no tiene costo.' : `Ya usaste tu extensión gratis del mes. Esta suma ${money(PRECIO_EXT)} a tu gasto común.`}</div>
        <Btn onClick={() => extender(ext)}>Extender hasta el {masUnDia(ext.until)}</Btn><Btn v="dark" onClick={() => setExt(null)}>Cancelar</Btn></Sheet>}
      {hoja === 'arrendar' && <Sheet onClose={() => setHoja(null)}>
        <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 510 }}>Arrienda un locker propio</h2>
        <p className="t-xs mut" style={{ margin: 0 }}>Lo que te llegue y quepa se guarda en tu locker, sin plazo para retirarlo.</p>
        <div className="col" role="radiogroup" aria-label="Tamaño del locker" style={{ gap: 8 }}>
          {TALLAS.map(([n, d, v]) => <button key={n} role="radio" aria-checked={talla === n} className={'chip' + (talla === n ? ' on' : '')} style={{ justifyContent: 'space-between', height: 'auto', minHeight: 56, padding: '8px 16px', borderRadius: 'var(--r-2xl)', whiteSpace: 'normal', textAlign: 'left' }} onClick={() => setTalla(n)}>
            <span className="col" style={{ alignItems: 'flex-start' }}><span>{n}</span><span className="t-xs" style={{ opacity: .75, fontWeight: 400 }}>{d}</span></span><span>{money(v)} al mes</span></button>)}
        </div>
        <ul className="t-xs mut" style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 4 }}>
          <li>Se cobra en tu gasto común y se renueva cada mes.</li>
          <li>Si un paquete no cabe, va a un locker común con plazo de 48 horas.</li>
          <li>Cancelas cuando quieras: el arriendo termina a fin de mes.</li>
        </ul>
        <Btn onClick={pedirLocker}>Solicitar locker {talla.toLowerCase()}</Btn><Btn v="dark" onClick={() => setHoja(null)}>Cancelar</Btn></Sheet>}
      {hoja === 'abrir' && arr && <Sheet onClose={() => setHoja(null)}>
        <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 510 }}>Abre tu locker {arr.locker}</h2>
        <p className="t-xs mut" style={{ margin: 0 }}>Escanea el código o ingresa tu PIN en el locker. Tu PIN no cambia mientras tengas el arriendo.</p>
        <div style={{ alignSelf: 'center' }}><Qr seed={'arr' + arr.locker} size={124} /></div>
        <PinBox label="Tu PIN" pin={arr.pin} />
        <Btn v="dark" onClick={() => setHoja(null)}>Cerrar</Btn></Sheet>}
      {hoja === 'cancelar' && arr && <Sheet onClose={() => setHoja(null)}>
        <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 510 }}>¿Cancelar el arriendo del locker {arr.locker}?</h2>
        <p className="t-xs mut" style={{ margin: 0 }}>Lo puedes seguir usando hasta el 30 de noviembre. Lo que quede adentro pasará a conserjería.</p>
        <Btn v="danger" onClick={() => { up(() => ({ arriendo: null })); setHoja(null); toast('Arriendo cancelado') }}>Sí, cancelar arriendo</Btn><Btn v="dark" onClick={() => setHoja(null)}>Volver</Btn></Sheet>}
      {open && <Sheet onClose={() => setOpen(null)}>
        {listo ? <>
          <SuccessPuntos />
          <div className="col center" style={{ gap: 4, alignItems: 'center' }}>
            <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 510 }}>Paquete retirado</h2>
            <p className="t-xs mut" style={{ margin: 0 }}>{open.from} · {enConserje(open) ? 'entregado en conserjería' : `locker ${open.locker}`} · {listo}</p></div>
          <Btn onClick={() => setOpen(null)}>Listo</Btn></> : lockFail ? <>
          <div className="col center" style={{ gap: 12, alignItems: 'center' }}><CircleX size={44} color="var(--err)" strokeWidth={1.6} />
            <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 510 }}>No pudimos abrir el locker {open.locker}</h2>
            <p className="t-xs mut" style={{ margin: 0 }}>{tries > 1 ? `Intento ${tries}: el locker sigue sin responder, probamos de nuevo. ` : ''}Ingresa tu PIN en la pantalla del locker o pide ayuda a conserjería. Tu paquete está seguro.</p></div>
          <PinBox label="PIN de apertura" pin={open.pin} />
          <Btn disabled={busy} onClick={retry}>{busy ? 'Reintentando…' : 'Reintentar'}</Btn><Btn v="dark" onClick={() => { setOpen(null); toast('Avisamos a conserjería') }}>Pedir ayuda a conserjería</Btn></> : <>
        {fixed && <div className="row t-xs" style={{ gap: 8, color: 'var(--success)', alignItems: 'flex-start' }}><CircleCheck size={16} style={{ flex: 'none' }} />Listo, el locker volvió a responder. Ya puedes abrirlo.</div>}
        <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 510 }}>{enConserje(open) ? 'Retira en conserjería' : `Abre el locker ${open.locker}`}</h2>
        <p className="t-xs mut" style={{ margin: 0 }}>{enConserje(open) ? `Muestra este código a ${conOf(open)} o al conserje de turno. El retiro se anota cuando lo confirme.` : 'Escanea el código o ingresa el PIN en el locker. El retiro se anota al cerrar la puerta.'}</p>
        <div style={{ alignSelf: 'center' }}><Qr seed={open.id + open.locker} size={124} /></div>
        <PinBox label={enConserje(open) ? 'Código de retiro' : 'PIN de apertura'} pin={open.pin} />
        <Btn v="inv" onClick={() => toast('Código compartido')}>Compartir código</Btn><Btn v="dark" onClick={() => setOpen(null)}>Cerrar</Btn>
        <div className="row" style={{ justifyContent: 'space-between', gap: 12 }}>
          <button className="lnk" onClick={() => { setPreg({ tipo: 'ajeno', p: open }); setOpen(null) }}>No es mío</button>
          {st.sim && st.sim.avanzar && <button className="lnk" style={{ color: 'var(--content-subtle)', fontWeight: 400 }} onClick={() => retirado(open.id)}>Demo: simular retiro</button>}</div></>}</Sheet>}
      {preg && <Sheet onClose={() => setPreg(null)}>
        <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 510 }}>{preg.tipo === 'borrar' ? `¿Borrar ${preg.p.from} de la lista?` : '¿Este paquete no es tuyo?'}</h2>
        <p className="t-xs mut" style={{ margin: 0 }}>{preg.tipo === 'borrar' ? 'Dejarás de ver este retiro en tu historial.' : `Avisaremos a conserjería para que revise el paquete de ${preg.p.from}.`}</p>
        <Btn v={preg.tipo === 'borrar' ? 'danger' : ''} onClick={confirmarPreg}>{preg.tipo === 'borrar' ? 'Borrar' : 'Avisar a conserjería'}</Btn><Btn v="dark" onClick={() => setPreg(null)}>Cancelar</Btn></Sheet>}
      {ped && <Sheet onClose={() => setVer(null)}>
        <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 510 }}>{ped.from} · {ped.amount}</h2>
        {ped.status === 'pago' ? <>
          <p className="t-xs mut" style={{ margin: 0 }}>El repartidor te espera en la entrada hace {ped.wait} min. Baja a recibirlo y pagarlo.</p>
          {ped.coming
            ? <><div className="row t-xs" style={{ gap: 8, color: 'var(--primary)' }}><Check size={14} />Avisamos al repartidor que vas en camino</div><Btn onClick={() => confirm(ped.id)}>Ya lo recibí y pagué</Btn></>
            : <><Btn onClick={() => cambiar(ped.id, { coming: true })}>Voy bajando</Btn><Btn v="inv" onClick={() => confirm(ped.id)}>Ya lo recibí y pagué</Btn></>}
          <Btn v="dark" onClick={() => { cambiar(ped.id, { status: 'porteria', locker: 'Conserjería' }); setVer(null); toast('Se queda en conserjería') }}>Que lo dejen en conserjería</Btn></> : <>
          <p className="t-xs mut" style={{ margin: 0 }}>Está en conserjería. Retíralo y paga ahí antes de las 22:00.</p>
          <Btn onClick={() => confirm(ped.id)}>Ya lo retiré y pagué</Btn><Btn v="dark" onClick={() => setVer(null)}>Cerrar</Btn></>}</Sheet>}</>)
}

/* ---------- Finanzas ---------- */
const PayRow = ({ c, onClick }) => (
  <button className="row rowc" onClick={onClick}>
    <Tile icon={Receipt} /><div className="col" style={{ flex: 1 }}><span className="t-base" style={{ fontSize: '1rem', fontWeight: 400 }}>{c.concept}</span><span className="t-xs mut">Pagado {c.short} · {c.m}</span></div><span className="t-base">{money(c.v)}</span>
  </button>)

function Finanzas({ st, go }) {
  const total = st.bills.reduce((a, b) => a + b.v, 0)
  return (
    <>
      <div className="scroll nav-pad" style={{ paddingTop: 12 }}>
        {total > 0 ? <>
          <div className="card col" style={{ gap: 12 }}>
            <div className="row" style={{ justifyContent: 'space-between' }}><span className="t-sm mut">Saldo de noviembre</span>{(st.sim && st.sim.vencido) ? <Dot c="#dc2626" t="Vencido" /> : <Dot c="#f59e0b" t="Por vencer" />}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.25rem', lineHeight: '2.75rem', fontWeight: 590 }}>{money(total)}</div>
            <div className="row t-sm mut" style={{ gap: 8 }}><Cal size={16} />{(st.sim && st.sim.vencido) ? 'Venció el 10 de noviembre de 2026' : 'Vence el 10 de diciembre de 2026'}</div>
            {(st.sim && st.sim.vencido) && <div className="row t-xs" style={{ gap: 8, color: 'var(--err)', alignItems: 'flex-start' }}><TriangleAlert size={16} style={{ flexShrink: 0 }} />Tu pago está atrasado. Págalo hoy para evitar intereses por mora.</div>}
            <Btn onClick={() => go('confPago', { method: 'Tarjeta ····4821' })}>Pagar con tarjeta ····4821</Btn>
            <button className="lnk" style={{ height: 28 }} onClick={() => go('pagar')}>Usar otro método</button>
          </div>
          <div className="card col" style={{ gap: 12 }}>
            <div className="row" style={{ justifyContent: 'space-between' }}><span className="t-base" style={{ fontSize: '1rem' }}>Detalle del cobro</span><button className="lnk" onClick={() => go('detalleCobro')}>Ver todo</button></div>
            {st.bills.map(b => { const I = ICONS[b.i]; return <div key={b.k} className="row bdet" style={{ gap: 12 }}><Tile icon={I} size={40} ico={18} /><div className="col" style={{ flex: 1 }}><span className="t-sm" style={{ fontWeight: 510 }}>{b.k}</span><span className="t-xs mut">{b.s}</span></div><span className="t-base">{money(b.v)}</span></div> })}
            <div className="hr" /><div className="row" style={{ justifyContent: 'space-between' }}><span className="t-base">Total a pagar</span><span className="t-base">{money(total)}</span></div>
          </div></> :
          <div className="card col" style={{ gap: 12 }}>
            <div className="row" style={{ justifyContent: 'space-between' }}><span className="t-sm mut">Estás al día</span><Dot c="#16a34a" t="Al día" /></div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.25rem', lineHeight: '2.75rem', fontWeight: 590 }}>$0</div>
            <div className="row t-sm mut" style={{ gap: 8 }}><Cal size={16} />Próximo cobro: 10 de diciembre de 2026</div>
          </div>}
        <div className="row" style={{ justifyContent: 'space-between', marginBottom: -12 }}><span className="sec" style={{ color: 'var(--content)' }}>Pagos anteriores</span><button className="lnk" onClick={() => go('historial')}>Ver historial</button></div>
        {st.paid.slice(0, total > 0 ? 2 : 3).map(c => <PayRow key={c.id} c={c} onClick={() => go('comp', { id: c.id })} />)}
      </div></>)
}

function DetalleCobro({ st, back, go }) {
  const total = st.bills.reduce((a, b) => a + b.v, 0)
  const G = (title, g) => <div className="card col" style={{ gap: 14 }}><span className="t-base" style={{ fontSize: '1rem' }}>{title}</span>{st.bills.filter(b => b.g === g).map(b => { const I = ICONS[b.i]; return <div key={b.k} className="row" style={{ gap: 12 }}><Tile icon={I} size={36} ico={16} /><div className="col" style={{ flex: 1 }}><span className="t-sm">{b.k}</span><span className="t-xs mut">{b.l}</span></div><span className="t-sm" style={{ fontWeight: 510 }}>{money(b.v)}</span></div> })}</div>
  return (
    <>
      <Header title="Detalle del cobro" onBack={back} />
      <div className="scroll" style={{ paddingTop: 0, gap: 16 }}>
        <span className="t-xs mut">Noviembre 2026 · Los Aromos, Depto 304</span>
        {G('Gastos del edificio', 0)}{G('Consumos individuales', 1)}
        <div className="card col" style={{ gap: 14 }}><span className="t-base" style={{ fontSize: '1rem' }}>Multas e intereses</span><div className="row" style={{ gap: 12 }}><Tile icon={st.sim && st.sim.vencido && total > 0 ? TriangleAlert : CircleCheck} size={36} ico={16} /><div className="col" style={{ flex: 1 }}><span className="t-sm">Sin cargos este mes</span><span className="t-xs mut">{st.sim && st.sim.vencido && total > 0 ? 'Tu pago está atrasado y puede generar intereses' : 'Pagaste a tiempo'}</span></div><span className="t-sm" style={{ fontWeight: 510 }}>$0</span></div></div>
        <div className="card row" style={{ justifyContent: 'space-between' }}><span className="t-base">Total a pagar</span><span className="t-base">{money(total)}</span></div>
      </div>
      {total > 0 && <Foot><Btn onClick={() => go('pagar')}>Pagar {money(total)}</Btn></Foot>}</>)
}

function HistorialPagos({ st, back, go }) {
  const [f, setF] = useState('t')
  const list = st.paid.filter(c => f === 't' || (f === 'p' && !c.mora) || (f === 'm' && c.mora))
  return (
    <>
      <Header title="Historial de pagos" onBack={back} />
      <div className="scroll" style={{ paddingTop: 0, gap: 16 }}>
        <div className="chips">{[['t', 'Todos'], ['p', 'Pagados'], ['m', 'Con mora']].map(([k, l]) => <button key={k} className={'chip' + (f === k ? ' on' : '')} onClick={() => setF(k)}>{l}</button>)}</div>
        <span className="t-sm mut" style={{ marginBottom: -8 }}>2026</span>
        {list.map(c => <PayRow key={c.id} c={c} onClick={() => go('comp', { id: c.id })} />)}
      </div></>)
}

function Pagar({ st, back, go }) {
  const total = st.bills.reduce((a, b) => a + b.v, 0)
  const [m, setM] = useState('card')
  if (!total) return <><Header title="Pagar" onBack={back} /><div className="scroll"><p className="t-sm mut">No tienes pagos pendientes.</p></div></>
  const opts = [['card', CreditCard, 'Tarjeta de crédito o débito', 'Pago inmediato con Webpay'], ['bank', Landmark, 'Transferencia bancaria', 'Desde tu banco, confirmación en minutos']]
  return (
    <>
      <Header title="Pagar" onBack={back} />
      <div className="scroll" style={{ paddingTop: 4, gap: 20 }}>
        <div className="col" style={{ gap: 4 }}><span className="t-xs mut">Total a pagar</span><span style={{ fontFamily: 'var(--font-display)', fontSize: '2.25rem', lineHeight: '2.75rem', fontWeight: 590 }}>{money(total)}</span><span className="t-xs mut">Gastos comunes · Noviembre 2026</span></div>
        <span className="t-sm" style={{ marginBottom: -8 }}>Elige cómo pagar</span>
        <div className="col" style={{ gap: 12 }}>
          {opts.map(([k, I, t, s]) => <button key={k} className={'opt' + (m === k ? ' on' : '')} onClick={() => setM(k)}><Tile icon={I} size={44} ico={20} /><span className="col" style={{ flex: 1, gap: 2 }}><span className="t-base" style={{ fontWeight: 400 }}>{t}</span><span className="t-xs mut">{s}</span></span><span className={'radio' + (m === k ? ' on' : '')} /></button>)}
        </div>
        <div className="row t-xs mut" style={{ gap: 8 }}><Lock size={16} />Pago seguro. No guardamos los datos de tu tarjeta. Revisarás el resumen antes de pagar.</div>
      </div>
      <Foot><Btn onClick={() => go('confPago', { method: m === 'card' ? 'Tarjeta ····4821' : 'Transferencia' })}>Continuar</Btn></Foot></>)
}

function ConfPago({ st, p, back, replace }) {
  const total = st.bills.reduce((a, b) => a + b.v, 0)
  const card = p.method.startsWith('Tarjeta')
  return (
    <>
      <Header title="Confirmar pago" onBack={back} />
      <div className="scroll" style={{ paddingTop: 4, gap: 16 }}>
        <div className="card col" style={{ gap: 4 }}><span className="t-base" style={{ fontSize: '1rem', fontWeight: 400, marginBottom: 8 }}>Resumen</span>
          <KV k="Gastos comunes noviembre" v={money(total)} /><KV k="Método de pago" v={p.method} /><KV k="Comisión" v="$0" /><div className="hr" /><div className="kv"><b>Total a pagar</b><b>{money(total)}</b></div></div>
        <div className="row t-xs mut" style={{ gap: 8 }}><Lock size={16} />{card ? 'El monto se cargará de inmediato a tu tarjeta.' : 'Recibirás los datos de la transferencia a continuación.'}</div>
      </div>
      <Foot><Btn v="dark" onClick={back}>Cambiar método</Btn><Btn onClick={() => replace('proc', { method: p.method })}>Pagar {money(total)}</Btn></Foot></>)
}

function Procesando({ st, up, p, replace }) {
  useEffect(() => {
    const t = setTimeout(() => {
      if (st.sim && st.sim.fail) { up(s => ({ sim: { ...s.sim, fail: false } })); replace('pagoFail', { method: p.method }); return }
      const id = 'c' + Date.now(), total = st.bills.reduce((a, b) => a + b.v, 0), d = TODAY
      const mm = MESES[d.getMonth()].slice(0, 3)
      up(s => ({ bills: [], paid: [{ id, concept: 'Noviembre 2026', v: total, gc: st.bills.filter(b => b.g === 0).reduce((a, b) => a + b.v, 0), ge: st.bills.filter(b => b.k === 'Gasto extraordinario').reduce((a, b) => a + b.v, 0), date: `${d.getDate()} ${mm} ${d.getFullYear()}, ${hhmm()}`, short: `${d.getDate()} ${mm}`, method: p.method, m: p.method.split(' ')[0], ref: 'KMN-001482' }, ...s.paid] }))
      replace('pagoOk', { id })
    }, 1800)
    return () => clearTimeout(t)
  }, [])
  return <div className="scroll center" role="status" aria-live="polite" style={{ justifyContent: 'center', gap: 16 }}><div className="spin" aria-hidden="true" style={{ width: 48, height: 48 }} /><div className="t-lg" style={{ marginTop: 8 }}>Procesando tu pago</div><div className="t-xs mut">No cierres la app. Esto toma unos segundos.</div></div>
}

function PagoOk({ st, p, tab, toast }) {
  const c = st.paid.find(x => x.id === p.id)
  if (!c) return null
  return (
    <>
      <div className="scroll center" style={{ justifyContent: 'safe center', paddingTop: 'calc(env(safe-area-inset-top) + 16px)', gap: 12 }}>
        <SuccessPuntos /><h1 className="rt">Pago realizado</h1>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.25rem', lineHeight: '2.75rem', fontWeight: 590 }}>{money(c.v)}</div>
        <p className="t-xs mut" style={{ margin: 0 }}>Gastos comunes de noviembre 2026</p>
        <div className="card s" style={{ width: '100%', padding: '12px 24px', marginTop: 8 }}><KV k="N° de comprobante" v={c.ref} /><KV k="Fecha" v={c.date} /><KV k="Método" v={c.method} /></div>
      </div>
      <Foot nb><Btn v="inv" onClick={() => toast('Comprobante descargado')}>Descargar comprobante</Btn><Btn v="dark" onClick={() => tab('gest')}>Volver a Finanzas</Btn></Foot></>)
}

function Comprobante({ st, p, back, toast }) {
  const c = st.paid.find(x => x.id === p.id)
  if (!c) return null
  const g = c.gc ?? Math.round(c.v * 0.7578 / 50) * 50 // los pagos de ejemplo no guardan detalle
  const ge = c.ge ?? 0 // el gasto extraordinario va en su propia línea
  return (
    <>
      <Header title="Comprobante" onBack={back} />
      <div className="scroll" style={{ paddingTop: 4, gap: 16 }}>
        <div className="card center col" style={{ gap: 8 }}><span className="tile" style={{ width: 40, height: 40, background: 'var(--success)' }}><Check size={22} /></span><span className="t-sm mut">Pago aprobado</span><span style={{ fontFamily: 'var(--font-display)', fontSize: '2.25rem', lineHeight: '2.75rem', fontWeight: 590 }}>{money(c.v)}</span></div>
        <div className="card"><KV k="N° de comprobante" v={c.ref} /><KV k="Fecha" v={c.date} /><KV k="Método" v={c.method} /><KV k="Departamento" v="Los Aromos · 304" /></div>
        <div className="card"><KV k="Gasto común y fondo" v={money(g - ge)} />{ge > 0 && <KV k="Gasto extraordinario" v={money(ge)} />}<KV k="Agua y gas" v={money(c.v - g)} /><div className="hr" /><div className="kv" style={{ fontSize: '1rem' }}><b>Total pagado</b><b>{money(c.v)}</b></div></div>
      </div>
      <Foot><Btn v="dark" onClick={() => toast('Comprobante compartido')}>Compartir</Btn><Btn v="inv" onClick={() => toast('PDF descargado')}>Descargar PDF</Btn></Foot></>)
}

/* ---------- Servicios ---------- */
function Servicios({ st, go }) {
  const vig = st.passes.filter(p => p.status === 'vigente')
  const pk = vpk(st).filter(inLocker).map(lk)
  const pg = st.pkgs.find(esPedido)
  const rsv = st.reservas.slice().sort((a, b) => dt(a.date) - dt(b.date))[0]
  return (
    <>
      <TabHeader title="Servicios" />
      <div className="scroll nav-pad" style={{ paddingTop: 12 }}>
        <div className="col" style={{ gap: 12 }}>
          <p className="sec">Accesos y retiros</p>
          <Sum pri icon={QrCode} label="Accesos" value={`${vig.length} ${vig.length === 1 ? 'pase activo' : 'pases activos'}`} detail={vig[0] ? `${vig[0].name} · ${vig[0].when}` : 'Crea un pase de visita'} onClick={() => go('accesos')} />
          <Sum pri icon={Package} label="Paquetes" value={pk.length > 0 ? `${pk.length} por retirar${pg ? ' · 1 pedido' : ''}` : pg ? 'Pedido por pagar' : 'Sin paquetes'} detail={pg ? `${resumenPedido(pg).label} · ${pg.amount}` :pk[0] ? `${pk[0].from} (${pk[0].locker})` : 'Todo retirado'} onClick={() => go('enc')} />
        </div>
        <div className="col" style={{ gap: 12 }}>
          <p className="sec">Espacios comunes</p>
          <Sum pri icon={Utensils} label="Reservas" value={rsv ? `${rsv.space} · ${dShort(dt(rsv.date)).toLowerCase()}` : 'Sin reservas'} detail={rsv ? `${rsv.from} – ${rsv.to}` : 'Reserva el quincho o la sala'} onClick={() => go('res')} />
        </div>
      </div></>)
}

const SPACES = { Quincho: [Utensils, 'Hasta 20 personas · 10:00 a 22:00'], 'Sala multiuso': [Users, 'Hasta 30 personas · 09:00 a 22:00'] }
const blocksFor = space => BLOCKS.map(([n, a, b]) => [n, space === 'Sala multiuso' && n === 'Mañana' ? '09:00' : a, b])
/* Se puede cancelar hasta 24 horas antes del inicio */
const cancelInfo = (date, from) => {
  const d = dt(date), [h, m] = from.split(':').map(Number), [nh, nm] = hhmm().split(':').map(Number)
  const lim = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1, h, m)
  const ok = new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate(), nh, nm) <= lim
  return { ok, hasta: `${DIAS[lim.getDay()].slice(0, 3)} ${lim.getDate()} ${MESES[lim.getMonth()].slice(0, 3)}, ${from}` }
}

function Reservas({ st, up, go, back, toast }) {
  const mine = st.reservas.slice().sort((a, b) => dt(a.date) - dt(b.date))
  const [sel, setSel] = useState(null)
  const [sure, setSure] = useState(false)
  const r = mine.find(x => x.id === sel), c = r && cancelInfo(r.date, r.from)
  const close = () => { setSel(null); setSure(false) }
  const cancel = () => { up(s => ({ reservas: s.reservas.filter(x => x.id !== r.id) })); close(); toast('Reserva cancelada') }
  return (
    <>
      <Header title="Reservas" onBack={back} />
      <div className="scroll nav-pad" style={{ paddingTop: 12 }}>
        {mine.length > 0 && <div className="col" style={{ gap: 12 }}><p className="sec">Mis reservas</p>
            {mine.map((x, i) => <button key={x.id} className={'sum' + (i === 0 ? ' alert' : '')} onClick={() => setSel(x.id)}><Tile icon={Cal} pri={i === 0} /><span className="b"><span className="t-xs mut">{x.space}</span><span className="t-lg">{dShort(dt(x.date))}</span><span className="t-xs mut">{x.from} – {x.to} · Gratis</span></span><ChevronRight size={16} color="var(--content-muted)" /></button>)}</div>}
          <div className="col" style={{ gap: 12 }}><p className="sec">Reservar un espacio</p>
            {Object.entries(SPACES).map(([n, [I, s]]) => (
              <button key={n} onClick={() => go('reservar', { space: n })} style={{ background: 'var(--muted)', border: 0, borderRadius: 'var(--r-3xl)', overflow: 'hidden', textAlign: 'left', padding: 0, width: '100%' }}>
                <div style={{ height: 112, background: 'var(--elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><I size={44} strokeWidth={1.4} /></div>
                <div className="col" style={{ padding: 16, gap: 8 }}><div className="row" style={{ justifyContent: 'space-between' }}><span className="t-base" style={{ fontSize: '1rem', fontWeight: 400 }}>{n}</span><Dot c="#16a34a" t="Disponible" /></div><span className="t-xs mut">{s}</span></div>
              </button>))}
          </div>
      </div>
      {r && <Sheet onClose={close}>
        <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 510 }}>{sure ? '¿Cancelar esta reserva?' : `${r.space} · ${dShort(dt(r.date))}`}</h2>
        <p className="t-xs mut" style={{ margin: '0 0 8px' }}>{sure ? `${r.space}, ${dShort(dt(r.date))}, ${r.from} – ${r.to}. El horario quedará libre para otros vecinos.` : `${r.from} – ${r.to} · N° ${r.ref} · Gratis. ${c.ok ? `Puedes cancelar hasta el ${c.hasta}.` : 'Ya no se puede cancelar porque faltan menos de 24 horas. Si no vas a usarlo, avisa a conserjería.'}`}</p>
        {sure ? <><Btn v="danger" onClick={cancel}>Sí, cancelar reserva</Btn><Btn v="dark" onClick={close}>No, mantener</Btn></>
          : <>{c.ok && <Btn v="dangert" onClick={() => setSure(true)}>Cancelar reserva</Btn>}<Btn v="dark" onClick={close}>Cerrar</Btn></>}
      </Sheet>}
    </>)
}

function SolList({ st, go }) {
  const SC = ['#f59e0b', 'var(--primary)', '#16a34a']
  return (
    <>
      <div className="scroll nav-pad" style={{ paddingTop: 12 }}>
          <div className="col" style={{ gap: 12 }}>
            <p className="sec">Mis solicitudes</p>
            {st.reqs.map(r => { const I = CATICON[r.cat] || Wrench; return (
              <button key={r.id} onClick={() => go('sol', { id: r.id })} className="card s col" style={{ gap: 12, border: 0, textAlign: 'left', width: '100%' }}>
                <div className="row" style={{ gap: 12, alignItems: 'flex-start' }}><Tile icon={I} size={40} ico={18} /><div className="col" style={{ flex: 1 }}><span className="t-base" style={{ fontWeight: 400 }}>{r.title}</span><span className="t-xs mut">N° {r.ref} · {r.created}</span></div><Dot c={SC[r.status]} t={['Recibida', 'En gestión', 'Resuelta'][r.status]} /></div>
                <span className="t-xs mut">{r.desc}</span>
                <Recorrido pasos={pasosSol(r)} />
              </button>) })}
          </div>
      </div>
      <button className="fab" onClick={() => go('solCat')}><Plus size={20} /> Nueva solicitud</button>
    </>)
}

function Gestion({ st, go, p }) {
  const [t, setT] = useState(p.tab || 'fin')
  return (
    <>
      <TabHeader title="Gestión" />
      <div style={{ padding: '4px 24px 0' }}><Tabs items={[['fin', 'Finanzas'], ['sol', 'Solicitudes']]} value={t} onChange={setT} /></div>
      {t === 'fin' ? <Finanzas st={st} go={go} /> : <SolList st={st} go={go} />}
    </>)
}

function occ(date, name, st, space) {
  if (st.reservas.some(r => r.space === space && key(dt(r.date)) === key(date) && r.block === name)) return 'Reservado'
  const d = date.getDate()
  // Reservas de otros residentes que también aparecen en Conserjería (hoy y mañana)
  if (space === 'Sala multiuso') return name === 'Noche' && (d % 5 === 0 || d === 23) ? 'Ocupado' : null
  if (name === 'Almuerzo' && (d === 23 || d === 24)) return 'Ocupado'
  if (name === 'Noche' && (d % 3 === 0 || d === 21)) return 'Ocupado'
  if (name === 'Mañana' && d === 25) return 'Ocupado'
  return null
}
function Reservar({ st, p, back, go }) {
  const [space, setSpace] = useState(p.space || 'Quincho')
  const days = Array.from({ length: 28 }, (_, i) => new Date(TODAY.getTime() + i * 864e5))
  const [date, setDate] = useState(new Date(2026, 10, 24))
  const [block, setBlock] = useState(null)
  const strip = React.useRef(null)
  const [pg, setPg] = useState(0)
  const move = d => { const el = strip.current; if (el) el.scrollBy({ left: d * el.clientWidth + d * 4, behavior: 'smooth' }) }
  const dia = d => `${DIAS[d.getDay()].toLowerCase()} ${d.getDate()}`
  return (
    <>
      <Header title="Reservar" onBack={back} />
      <div className="scroll" style={{ paddingTop: 0, gap: 16 }}>
        <Tabs items={Object.keys(SPACES).map(n => [n, n])} value={space} onChange={n => { setSpace(n); setBlock(null) }} />
        <div className="row t-xs mut" style={{ gap: 8 }}><Users size={16} />{SPACES[space][1]} · Gratis</div>
        <div className="row" style={{ justifyContent: 'space-between' }}><span style={{ fontSize: '1rem', fontWeight: 510 }}>{cap(MESES[date.getMonth()])} {date.getFullYear()}</span>
          <span className="row" style={{ gap: 8 }}><button className="wk" aria-label="Semana anterior" disabled={pg === 0} onClick={() => move(-1)}><ChevronRight size={18} style={{ transform: 'rotate(180deg)' }} /></button><button className="wk" aria-label="Semana siguiente" disabled={pg >= 3} onClick={() => move(1)}><ChevronRight size={18} /></button></span></div>
        <div className="days" ref={strip} onScroll={e => setPg(Math.round(e.currentTarget.scrollLeft / (e.currentTarget.clientWidth + 4)))} role="listbox" aria-label="Elige un día">{days.map(d => { const libre = blocksFor(space).map(([n]) => !occ(d, n, st, space)), q = libre.filter(Boolean).length; return <button key={key(d)} aria-label={`${cap(dia(d))} de ${MESES[d.getMonth()].toLowerCase()}, ${q === 0 ? 'sin horarios libres' : q === 1 ? '1 horario libre' : q + ' horarios libres'}`} role="option" aria-selected={key(d) === key(date)} disabled={d < TODAY} className={'day' + (key(d) === key(date) ? ' on' : '')} onClick={() => { setDate(d); setBlock(null) }}><span>{cap(DIAS[d.getDay()].slice(0, 3))}</span><b>{d.getDate()}</b><span className="cupos" aria-hidden="true">{libre.map((l, k) => <i key={k} className={l ? 'si' : ''} />)}</span></button> })}</div>
        <div className="row t-xs mut leyenda" aria-hidden="true"><span className="cupos"><i className="si" /></span>Libre<span className="cupos" style={{ marginLeft: 12 }}><i /></span>Ocupado</div>
        <span className="t-base" id="hor" aria-live="polite">Horarios del {dia(date)}</span>
        <div className="col" style={{ gap: 12, marginTop: -4 }} role="radiogroup" aria-labelledby="hor">
          {blocksFor(space).map(([n, a, b]) => { const o = occ(date, n, st, space); return (
            <button key={n} role="radio" aria-checked={block === n} disabled={!!o} className={'opt' + (block === n ? ' on' : '')} onClick={() => setBlock(n)}>
              <span className="col" style={{ flex: 1, gap: 2 }}><span className="t-base" style={{ fontWeight: 400 }}>{n}</span><span className="t-xs mut">{a} – {b}</span></span>
              {o ? <span className="t-sm mut">{o === 'Reservado' ? 'Tu reserva' : o}</span> : <span className={'radio' + (block === n ? ' on' : '')} />}
            </button>) })}
        </div>
      </div>
      <Foot><div className="guia"><Btn disabled={!block} onClick={() => go('confReserva', { date: date.toISOString(), block, space })}>{block ? 'Revisar reserva' : 'Elige un horario'}</Btn></div></Foot></>)
}

function ConfReserva({ st, p, up, back, replace, toast }) {
  const space = p.space || 'Quincho'
  const d = dt(p.date), b = blocksFor(space).find(x => x[0] === p.block)
  const c = cancelInfo(p.date, b[1])
  const confirm = () => {
    const id = 'r' + Date.now(), ref = 'RSV-' + String(Math.floor(Math.random() * 9000) + 1000)
    up(s => ({ reservas: [...s.reservas, { id, space, date: p.date, block: p.block, from: b[1], to: b[2], ref }] }))
    replace('reservaOk', { id })
  }
  return (
    <>
      <Header title="Confirmar reserva" onBack={back} />
      <div className="scroll" style={{ paddingTop: 4, gap: 16 }}>
        <div className="card col" style={{ gap: 4 }}><span className="t-lg" style={{ marginBottom: 8 }}>Resumen</span>
          <KV k="Espacio" v={space} /><KV k="Fecha" v={`${dShort(d)} ${d.getFullYear()}`} /><KV k="Horario" v={`${b[1]} – ${b[2]}`} /><KV k="Departamento" v="Los Aromos · 304" /><KV k="Costo" v="Gratis" /></div>
        <div className="row t-xs mut" style={{ gap: 8 }}><Info size={16} style={{ flex: 'none' }} />{c.ok ? 'Puedes cancelar hasta 24 horas antes, sin costo.' : 'Faltan menos de 24 horas: esta reserva no se podrá cancelar.'}</div>
      </div>
      <Foot><Btn v="dark" onClick={back}>Cambiar horario</Btn><Btn onClick={confirm}>Confirmar reserva</Btn></Foot></>)
}

function ReservaOk({ st, p, tab, under }) {
  const r = st.reservas.find(x => x.id === p.id)
  if (!r) return null
  const d = dt(r.date), c = cancelInfo(r.date, r.from)
  return (
    <>
      <div className="scroll center" style={{ paddingTop: 'calc(env(safe-area-inset-top) + 56px)', gap: 16 }}>
        <Success /><h1 className="rt">Reserva confirmada</h1>
        <p className="t-sm mut" style={{ margin: 0 }}>{r.space} · {dShort(d)} · {r.from} – {r.to}</p>
        <div className="card s" style={{ width: '100%', padding: '12px 24px' }}><KV k="N° de reserva" v={r.ref} /><KV k="Costo" v="Gratis" /><KV k="Cancelación" v={c.ok ? `Hasta el ${c.hasta}` : 'No disponible'} /></div>
      </div>
      <Foot nb><Btn v="inv" onClick={() => under(['serv'], 'res')}>Ver mis reservas</Btn><Btn v="dark" onClick={() => tab('home')}>Volver al inicio</Btn></Foot></>)
}

/* ---------- Solicitudes ---------- */
const homeVar = () => 'gris'
const shrink = f => new Promise((ok, no) => { const r = new FileReader(); r.onerror = no; r.onload = () => { const im = new Image(); im.onerror = no; im.onload = () => { const k = Math.min(1, 720 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); ok(c.toDataURL('image/jpeg', 0.72)) }; im.src = r.result }; r.readAsDataURL(f) })
const MOTIVOS = ['Administración', 'Cobros', 'Servicios', 'Conserjería']
const CATS = [[Wrench, 'Falla en áreas comunes'], [FileText, 'Trámite o documento'], [CircleHelp, 'Consulta o sugerencia'], [Megaphone, 'Reclamo'], [MessageCircle, 'Convivencia'], [House, 'Problema en mi unidad']]
function SolCat({ back, go }) {
  return (
    <>
      <Header title="Nueva solicitud" onBack={back} />
      <div className="scroll" style={{ paddingTop: 0, gap: 16 }}>
        <span className="t-lg">¿Qué necesitas?</span>
        {CATS.map(([I, c]) => <button key={c} className="sum" style={{ padding: '16px', minHeight: 72 }} onClick={() => go('solForm', { cat: c })}><Tile icon={I} size={40} ico={20} /><span className="t-sm" style={{ flex: 1, fontSize: '1rem', lineHeight: '1.5rem' }}>{c}</span><ChevronRight size={16} color="var(--content-muted)" /></button>)}
      </div></>)
}
function SolForm({ st, p, up, back, replace, toast }) {
  const [sub, setSub] = useState('')
  const [desc, setDesc] = useState('')
  const [fotos, setFotos] = useState([])
  const fin = React.useRef(null)
  const rec = p.cat === 'Reclamo'
  const [mot, setMot] = useState('')
  const [anon, setAnon] = useState(false)
  const [er, setEr] = useState({})
  const send = () => {
    const e = {}
    if (sub.trim().length < 3) e.sub = 'Escribe un asunto de al menos 3 letras'
    if (desc.trim().length < 10) e.desc = 'Cuéntanos un poco más (mínimo 10 letras)'
    if (rec && !mot) e.mot = 'Elige el motivo del reclamo'
    setEr(e)
    if (Object.keys(e).length) { setTimeout(() => document.querySelector('[aria-invalid="true"]')?.focus(), 60); return }
    const id = 's' + Date.now()
    const ref = 'SOL-' + String(148 + (Date.now() % 1000) % 50).padStart(4, '0')
    up(s => ({ reqs: [{ id, cat: p.cat, title: sub.trim(), desc: desc.trim() || 'Sin descripción.', status: 0, fotos, created: 'Hoy', ref, ...(rec ? { motivo: mot, anon } : {}), log: ['Hoy, ' + hhmm()] }, ...s.reqs] }))
    replace('solOk', { id })
  }
  return (
    <>
      <Header title={rec ? 'Nuevo reclamo' : 'Nueva solicitud'} onBack={back} />
      <div className="scroll" style={{ paddingTop: 0, gap: 20 }}>
        <span className="chip on" style={{ alignSelf: 'flex-start' }}>{p.cat}</span>
        {rec && <div><span className="lbl" id="mo-l" style={{ marginBottom: 8, display: 'block' }}>Motivo</span>
          <div className="chips" role="radiogroup" aria-labelledby="mo-l">{MOTIVOS.map(m => <button key={m} role="radio" aria-checked={mot === m} className={'chip' + (mot === m ? ' on' : '')} onClick={() => { setMot(m); setEr(x => ({ ...x, mot: null })) }}>{m}</button>)}</div>
          <Hint id="mo-h" err={er.mot}>Así llega a quien corresponde</Hint></div>}
        <div><label className="lbl" htmlFor="as" style={{ marginBottom: 8 }}>Asunto</label><input id="as" className={'field' + (er.sub ? ' bad' : '')} aria-invalid={!!er.sub} aria-describedby="as-h" placeholder="Ej: Luz quemada en pasillo piso 3" value={sub} onChange={e => { setSub(e.target.value); setEr(x => ({ ...x, sub: null })) }} /><Hint id="as-h" err={er.sub}>Resume el problema en una frase</Hint></div>
        <div><label className="lbl" htmlFor="ds" style={{ marginBottom: 8 }}>Descripción</label><textarea id="ds" className={'field' + (er.desc ? ' bad' : '')} aria-invalid={!!er.desc} aria-describedby="ds-h" rows={4} placeholder="¿Qué pasó y dónde?" value={desc} onChange={e => { setDesc(e.target.value); setEr(x => ({ ...x, desc: null })) }} style={{ resize: 'none' }} /><Hint id="ds-h" err={er.desc}>Cuéntanos qué pasó y dónde.</Hint></div>
        {rec && <div className="card row" style={{ gap: 12 }}><div className="col" style={{ flex: 1 }}><span className="t-sm" style={{ fontWeight: 510 }}>Enviar de forma anónima</span><span className="t-xs mut">Los vecinos y el conserje no verán tu nombre. Administración sí, para poder responderte.</span></div><Switch on={anon} onChange={() => setAnon(a => !a)} label="Enviar de forma anónima" /></div>}
        <div><span className="lbl" style={{ marginBottom: 8, display: 'block' }}>Fotos <span className="mut">(opcional · hasta 3)</span></span>
          <input ref={fin} type="file" accept="image/*" multiple hidden onChange={async e => { const fs = [...e.target.files].slice(0, 3 - fotos.length); e.target.value = ''; const out = []; for (const f of fs) { try { out.push(await shrink(f)) } catch (x) {} } setFotos(a => [...a, ...out].slice(0, 3)) }} />
          <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
            {fotos.map((u, i) => <div key={i} style={{ position: 'relative', width: 88, height: 88 }}><img src={u} alt={'Foto ' + (i + 1)} style={{ width: 88, height: 88, objectFit: 'cover', borderRadius: 'var(--r-2xl)', display: 'block' }} /><button aria-label={'Quitar foto ' + (i + 1)} onClick={() => setFotos(a => a.filter((_, j) => j !== i))} style={{ position: 'absolute', top: -6, right: -6, width: 24, height: 24, borderRadius: 12, border: 0, background: 'var(--content)', color: 'var(--surface)', display: 'grid', placeItems: 'center' }}><X size={14} /></button></div>)}
            {fotos.length < 3 && <button onClick={() => fin.current && fin.current.click()} className="col" style={{ alignItems: 'center', justifyContent: 'center', gap: 4, width: fotos.length ? 88 : '100%', height: fotos.length ? 88 : 88, border: '1px dashed var(--border-strong)', borderRadius: 'var(--r-2xl)', background: 'none', fontSize: '0.875rem' }}><Camera size={20} />{fotos.length ? 'Agregar' : 'Tomar o subir foto'}</button>}
          </div></div>
      </div>
      <Foot><Btn onClick={send}>{rec ? 'Enviar reclamo' : 'Enviar solicitud'}</Btn></Foot></>)
}
function SolOk({ st, p, tab, under }) {
  const r = st.reqs.find(x => x.id === p.id)
  if (!r) return null
  return (
    <>
      <div className="scroll center" style={{ paddingTop: 'calc(env(safe-area-inset-top) + 48px)', gap: 12 }}>
        <Success /><h1 className="rt">{r.motivo ? 'Reclamo enviado' : 'Solicitud enviada'}</h1>
        <p className="t-xs mut" style={{ margin: 0 }}>Te avisaremos cuando cambie su estado.</p>
        <div className="card s" style={{ width: '100%', padding: '12px 24px', marginTop: 8 }}><KV k={r.motivo ? 'Folio del reclamo' : 'N° de solicitud'} v={r.ref} /><KV k="Categoría" v={SHORT[r.cat]} />{r.motivo ? <><KV k="Motivo" v={r.motivo} /><KV k="Envío" v={r.anon ? 'Anónimo' : 'Con tu nombre'} /></> : null}<KV k="Estado" v="Recibida" /><KV k="Plazo de respuesta" v="Hasta 20 días corridos" /></div>
      </div>
      <Foot nb><Btn v="inv" onClick={() => under(['gest', { tab: 'sol' }], 'sol', { id: r.id, fresh: true })}>{r.motivo ? 'Ver mi reclamo' : 'Ver mi solicitud'}</Btn><Btn v="dark" onClick={() => tab('gest', { tab: 'sol' })}>Volver a Gestión</Btn></Foot></>)
}
function SolDetalle({ st, up, p, back, tab, go }) {
  const r = st.reqs.find(x => x.id === p.id)
  if (!r) return null
  const I = CATICON[r.cat] || Wrench, SC = ['#f59e0b', 'var(--primary)', '#16a34a']
  const stepName = ['Recibida', 'En gestión', 'Resuelta']
  return (
    <>
      <Header title={r.ref.startsWith('ALT') ? `Reporte ${r.ref}` : `Solicitud ${r.ref}`} onBack={p.fresh ? () => tab('gest', { tab: 'sol' }) : back} />
      <div className="scroll" style={{ paddingTop: 4, gap: 16 }}>
        <div className="card s col" style={{ gap: 12 }}>
          <div className="row" style={{ gap: 12, alignItems: 'flex-start' }}><Tile icon={I} size={40} ico={18} /><div className="col" style={{ flex: 1 }}><span className="t-base" style={{ fontWeight: 400 }}>{r.title}</span><span className="t-xs mut">N° {r.ref} · {r.created}</span></div><Dot c={SC[r.status]} t={stepName[r.status]} /></div>
          {r.motivo && <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}><span className="tag">{r.motivo}</span><span className="tag">{r.anon ? 'Anónimo' : 'Con tu nombre'}</span></div>}
          <span className="t-xs mut">{r.desc}</span>
          {r.fotos && r.fotos.length > 0 && <div className="row" style={{ gap: 8 }}>{r.fotos.map((u, i) => <img key={i} src={u} alt={'Foto ' + (i + 1)} style={{ width: 88, height: 88, objectFit: 'cover', borderRadius: 'var(--r-2xl)' }} />)}</div>}</div>
        <div className="card"><span className="t-base" style={{ display: 'block', marginBottom: 16, fontWeight: 400 }}>Seguimiento</span>
          <div className="tl">{stepName.map((s, i) => <div key={s} className={'it ' + (i < r.status || (i === 2 && r.status === 2) ? 'done' : i === r.status ? 'cur' : '')}><b />
            <div className="t-sm" style={{ fontWeight: 510, color: i > r.status ? 'var(--content-muted)' : undefined }}>{s}</div>
            <div className="t-xs mut">{(r.log || [])[i] || 'Pendiente'}</div></div>)}</div></div>
        {r.status < 2 && st.sim && st.sim.avanzar && <button className="lnk" style={{ color: 'var(--content-subtle)', fontWeight: 400 }} onClick={() => up(s => ({ reqs: s.reqs.map(q => (q.id === r.id ? { ...q, status: q.status + 1, log: [...(q.log || []), 'Hoy, ' + hhmm()] } : q)) }))}>Demo: avanzar estado (moderador)</button>}
      </div>
      <Foot><Btn v="dark" onClick={() => go('correo', { id: r.id })}><Mail size={18} />Contactar con administrador</Btn></Foot></>)
}

/* ---------- Avisos / Perfil ---------- */
function Avisos({ st, up, go, p }) {
  const [t, setT] = useState(p.tab || 't')
  const rd = st.read || [], mark = id => up(s2 => ({ read: [...new Set([...(s2.read || []), id])] }))
  const unr = st.notices.filter(n => porLeer(n, rd))
  const mans = st.notices.filter(n => n.kind === 'man'), avs = st.notices.filter(n => n.kind !== 'man')
  const pend = pendCons(st)
  // Dos pestañas: lo que administración informa (avisos y mantenciones) y lo que pregunta (consultas)
  return (
    <>
      <TabHeader title="Avisos" right={<button className="tile ib" aria-label="Ajustes de notificaciones" onClick={() => go('ajustes')}><Settings size={20} /></button>} />
      <div className="scroll nav-pad" style={{ paddingTop: 4, gap: 16 }}>
        <Tabs items={[['t', 'Avisos', unr.length > 0 ? unr.length : undefined], ['c', 'Consultas', pend.length > 0 ? pend.length : undefined]]} value={t} onChange={setT} />
        {t === 'c' ? <Consultas st={st} go={go} /> : <>
        {st.notices.length === 0 && <div className="col center" style={{ gap: 12, paddingTop: 24 }}><span className="tile" style={{ width: 96, height: 96 }}><Bell size={40} strokeWidth={1.6} /></span><span className="t-lg" style={{ marginTop: 8 }}>No tienes avisos</span><span className="t-sm mut" style={{ textAlign: 'center' }}>Cuando administración publique algo, lo verás aquí. Los anteriores quedan guardados en esta sección.</span></div>}
        {avs.map(n => <Notice key={n.id} n={n} read={rd.includes(n.id)} onRead={() => mark(n.id)} />)}
        {mans.length > 0 && <p className="sec" style={{ marginBottom: -4 }}>Mantenciones</p>}
        {mans.map(n => <ManCard key={n.id} n={n} read={rd.includes(n.id)} onRead={() => mark(n.id)} />)}
        </>}
      </div></>)
}

/* ---------- Consultas y encuestas (las crea administración en Comunidad → Consultas) ---------- */
const CTIPO = { vinculante: [Vote, 'Votación oficial'], opinion: [ListChecks, 'Encuesta de opinión'], satisfaccion: [Star, 'Encuesta de satisfacción'] }
const pendCons = st => (st.consultas || []).filter(c => !c.cerrada && c.voto == null)
const coma = x => String(x).replace('.', ',')
const debe = st => !!(st.sim && st.sim.vencido) && st.bills.length > 0
function ConsultaCard({ c, onClick }) {
  const [I, tl] = CTIPO[c.tipo], hecha = c.voto != null
  return (
    <button onClick={onClick} className="card s col" style={{ gap: 12, border: 0, textAlign: 'left', width: '100%' }}>
      <div className="row" style={{ gap: 12, alignItems: 'flex-start' }}><Tile icon={I} size={40} ico={18} pri={!hecha && !c.cerrada} /><div className="col" style={{ flex: 1, gap: 4 }}><span className="t-base" style={{ fontWeight: 400 }}>{c.t}</span><span className="t-xs mut">{tl}</span></div><ChevronRight size={16} color="var(--content-muted)" style={{ marginTop: 4 }} /></div>
      <div className="row t-xs" style={{ gap: 6, color: 'var(--content-muted)' }}>
        {c.cerrada ? <>Cerró el {c.cierra} · {c.respuestas} respuestas</> : hecha ? <><Check size={16} aria-hidden="true" />Respondiste · cierra el {c.cierra}</> : <><Clock size={16} aria-hidden="true" /><span style={{ color: 'var(--content)', fontWeight: 510 }}>Cierra el {c.cierra}</span></>}
      </div>
    </button>)
}
function Consultas({ st, go }) {
  const all = st.consultas || [], pend = pendCons(st)
  const hechas = all.filter(c => !c.cerrada && c.voto != null), cerr = all.filter(c => c.cerrada)
  const L = (t, l) => l.length > 0 && <><p className="sec" style={{ marginBottom: -4 }}>{t}</p>{l.map(c => <ConsultaCard key={c.id} c={c} onClick={() => go('consulta', { id: c.id })} />)}</>
  return (<>
    <p className="t-xs mut" style={{ margin: 0 }}>Administración te pregunta tu opinión sobre el edificio. Las votaciones oficiales valen como una reunión de copropietarios.</p>
    {all.length === 0 && <div className="sum"><Tile icon={Vote} /><span className="b"><span className="t-lg">Sin consultas</span><span className="t-xs mut">Cuando administración haga una votación o encuesta, la verás aquí.</span></span></div>}
    {L('Por responder', pend)}{L('Respondidas', hechas)}{L('Cerradas', cerr)}
  </>)
}
function Opcion({ on, onClick, children, sub }) {
  return (
    <button role="radio" aria-checked={on} className={'opt' + (on ? ' on' : '')} onClick={onClick}>
      <span aria-hidden="true" style={{ width: 22, height: 22, borderRadius: 11, flex: 'none', border: '2px solid ' + (on ? 'var(--primary)' : 'var(--border-strong)'), display: 'grid', placeItems: 'center' }}>{on && <i style={{ width: 10, height: 10, borderRadius: 5, background: 'var(--primary)' }} />}</span>
      <span className="col" style={{ flex: 1 }}><span className="t-base" style={{ fontWeight: 400 }}>{children}</span>{sub && <span className="t-xs mut">{sub}</span>}</span>
    </button>)
}
function Barra({ t, n, total, mia }) {
  const pc = total ? Math.round(n / total * 100) : 0
  return (
    <div className="col" style={{ gap: 6 }}>
      <div className="row t-sm" style={{ gap: 8 }}><span style={{ flex: 1, fontWeight: mia ? 510 : 400 }}>{t}{mia && <span className="mut" style={{ fontWeight: 400 }}> · tu respuesta</span>}</span><span className="mut">{pc}%</span></div>
      <div style={{ height: 8, borderRadius: 4, background: 'var(--border)' }}><div style={{ width: pc + '%', height: '100%', borderRadius: 4, background: mia ? 'var(--primary)' : 'var(--content-muted)' }} /></div>
    </div>)
}
function ConsultaDetalle({ st, up, p, back, replace, toast, go }) {
  const c = (st.consultas || []).find(x => x.id === p.id)
  const [sel, setSel] = useState(null)
  const [txt, setTxt] = useState('')
  const [ask, setAsk] = useState(false)
  if (!c) return null
  const [I, tl] = CTIPO[c.tipo], hecha = c.voto != null, abierta = !c.cerrada && !hecha
  const bloq = c.tipo === 'vinculante' && debe(st)
  const send = () => {
    up(s => ({ consultas: s.consultas.map(x => (x.id === c.id ? { ...x, voto: sel, comentario: txt.trim(), fecha: 'Hoy, ' + hhmm() } : x)) }))
    replace('consultaOk', { id: c.id })
  }
  const opsV = ['Acepto', 'Rechazo']
  return (
    <>
      <Header title={c.tipo === 'vinculante' ? 'Votación' : 'Encuesta'} onBack={back} />
      <div className="scroll" style={{ paddingTop: 4, gap: 16 }}>
        <div className="col" style={{ gap: 8 }}>
          <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}><span className="tag"><I size={12} aria-hidden="true" />{tl}</span><span className="tag">{c.cerrada ? 'Cerrada' : hecha ? 'Respondida' : 'Abierta'}</span></div>
          <h2 className="t-lg" style={{ margin: 0, fontWeight: 400 }}>{c.t}</h2>
          <span className="t-xs mut">N° {c.id} · {c.cerrada ? 'Cerró' : 'Cierra'} el {c.cierra}</span>
        </div>

        {c.tipo === 'vinculante' && <>
          <div className="card s col" style={{ gap: 4 }}><KV k="Reunión informativa" v={c.reunion} /><KV k="Plazo para votar" v={'Hasta el ' + c.cierra} /><KV k="Ya votaron" v={`${c.votaron + (hecha ? 1 : 0)} de ${c.habiles} deptos`} /></div>
          <button className="sum" onClick={() => toast('Documento de ejemplo: en la demo no se abre')}><Tile icon={FileText} size={40} ico={18} /><span className="b"><span className="t-xs mut">Antecedentes</span><span className="t-sm">{c.archivo}</span></span><ChevronRight size={16} color="var(--content-muted)" /></button>
          <div className="row t-xs mut" style={{ gap: 8, alignItems: 'flex-start' }}><Info size={16} style={{ flex: 'none' }} />Votan los propietarios al día en sus gastos comunes, un voto por departamento. Tu voto lleva tu nombre porque el acuerdo debe quedar registrado.</div>
        </>}
        {c.tipo === 'opinion' && <div className="row t-xs mut" style={{ gap: 8, alignItems: 'flex-start' }}><Info size={16} style={{ flex: 'none' }} />Sirve para conocer la opinión del edificio. No obliga a la administración.</div>}
        {c.tipo === 'satisfaccion' && !c.cerrada && <div className="row t-xs mut" style={{ gap: 8, alignItems: 'flex-start' }}><ShieldCheck size={16} style={{ flex: 'none' }} />Es anónima: administración ve el puntaje y el comentario, sin tu nombre.</div>}

        {abierta && bloq && <div className="card s col" style={{ gap: 12 }}><span className="t-sm" style={{ fontWeight: 510 }}>Para votar, ponte al día</span><span className="t-xs mut">Tienes gastos comunes vencidos. Cuando pagues, podrás votar hasta el {c.cierra}.</span><Btn v="dark" onClick={() => go('pagar')}>Ir a pagar</Btn></div>}
        {abierta && !bloq && <div className="col" role="radiogroup" aria-label="Tu respuesta" style={{ gap: 8 }}>
          {c.tipo === 'vinculante' && <><span className="lbl">Tu voto</span>{opsV.map(o => <Opcion key={o} on={sel === o} onClick={() => setSel(o)}>{o}</Opcion>)}</>}
          {c.tipo === 'opinion' && <><span className="lbl">Elige una opción</span>{c.opciones.map((o, i) => <Opcion key={o} on={sel === i} onClick={() => setSel(i)}>{o}</Opcion>)}</>}
          {c.tipo === 'satisfaccion' && <>
            <span className="lbl" style={{ textAlign: 'center' }}>¿Cómo evalúas el servicio de {c.servicio.toLowerCase()}?</span><Stars v={sel || 0} onChange={setSel} />
            <div style={{ marginTop: 8 }}><label className="lbl" htmlFor="cs-c" style={{ marginBottom: 8 }}>Comentario <span className="mut">(opcional)</span></label><textarea id="cs-c" className="field" rows={3} placeholder="¿Qué salió bien o qué mejorarías?" value={txt} onChange={e => setTxt(e.target.value)} /></div></>}
        </div>}

        {hecha && <div className="card s col" style={{ gap: 12 }}>
          <div className="row" style={{ gap: 8 }}><CircleCheck size={20} color="var(--primary)" aria-hidden="true" /><span className="t-sm" style={{ fontWeight: 510, flex: 1 }}>{c.tipo === 'vinculante' ? `Votaste: ${c.voto}` : c.tipo === 'opinion' ? 'Ya respondiste' : `Tu evaluación: ${c.voto} de 5`}</span><span className="t-xs mut">{c.fecha}</span></div>
          {c.tipo === 'vinculante' && <span className="t-xs mut">El resultado se informa cuando cierre la votación, el {c.cierra}.</span>}
          {c.tipo === 'opinion' && <div className="col" style={{ gap: 12 }}><span className="t-xs mut">Así van las respuestas ({c.votos.reduce((a, b) => a + b, 0) + 1} de {c.total} deptos)</span>{c.opciones.map((o, i) => <Barra key={o} t={o} n={c.votos[i] + (c.voto === i ? 1 : 0)} total={c.votos.reduce((a, b) => a + b, 0) + 1} mia={c.voto === i} />)}</div>}
          {c.tipo === 'satisfaccion' && <span className="t-xs mut">Gracias. Administración verá los resultados cuando cierre la encuesta, el {c.cierra}.</span>}
        </div>}

        {c.cerrada && c.tipo === 'satisfaccion' && <div className="card s col" style={{ gap: 12 }}>
          <span className="t-xs mut">Resultado</span>
          <div className="row" style={{ gap: 12, alignItems: 'baseline' }}><span style={{ fontFamily: 'var(--font-display)', fontSize: '2.25rem', lineHeight: 1 }}>{coma(c.promedio)}</span><span className="t-sm mut">de 5 · {c.respuestas} respuestas</span></div>
          {(c.comentarios || []).length > 0 && <div className="col" style={{ gap: 8 }}><span className="t-xs mut">Algunos comentarios</span>{c.comentarios.map(x => <span key={x} className="t-sm">“{x}”</span>)}</div>}
        </div>}
      </div>
      {abierta && !bloq && <Foot><Btn disabled={sel == null || (c.tipo === 'satisfaccion' && !sel)} onClick={() => (c.tipo === 'vinculante' ? setAsk(true) : send())}>{c.tipo === 'vinculante' ? 'Votar' : 'Enviar respuesta'}</Btn></Foot>}
      {ask && <Sheet onClose={() => setAsk(false)}>
        <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 510 }}>¿Votar «{sel}»?</h2>
        <p className="t-xs mut" style={{ margin: '0 0 8px' }}>Tu voto queda registrado con tu nombre y no se puede cambiar.</p>
        <Btn onClick={() => { setAsk(false); send() }}>Sí, votar</Btn><Btn v="dark" onClick={() => setAsk(false)}>Revisar de nuevo</Btn></Sheet>}
    </>)
}
function ConsultaOk({ st, p, tab, under }) {
  const c = (st.consultas || []).find(x => x.id === p.id)
  if (!c) return null
  const v = c.tipo === 'vinculante'
  return (
    <>
      <div className="scroll center" style={{ paddingTop: 'calc(env(safe-area-inset-top) + 48px)', gap: 12 }}>
        <Success /><h1 className="rt">{v ? 'Voto registrado' : 'Respuesta enviada'}</h1>
        <p className="t-xs mut" style={{ margin: 0 }}>{v ? 'Gracias por participar en la decisión del edificio.' : 'Gracias por darnos tu opinión.'}</p>
        <div className="card s" style={{ width: '100%', padding: '12px 24px', marginTop: 8 }}>
          <KV k="N° de consulta" v={c.id} />
          <KV k="Tu respuesta" v={c.tipo === 'opinion' ? c.opciones[c.voto] : c.tipo === 'satisfaccion' ? `${c.voto} de 5` : c.voto} />
          <KV k="Fecha" v={c.fecha} />
          <KV k={v ? 'Resultado' : 'Cierra'} v={v ? `Se informa el ${c.cierra}` : `El ${c.cierra}`} />
        </div>
      </div>
      <Foot nb><Btn v="inv" onClick={() => under(['avisos', { tab: 'c' }], 'consulta', { id: c.id })}>Ver mi respuesta</Btn><Btn v="dark" onClick={() => tab('avisos', { tab: 'c' })}>Volver a consultas</Btn></Foot></>)
}
function Ajustes({ st, up, back }) {
  const rows = [['avisos', 'Avisos del edificio', 'Comunicados y consultas'], ['pases', 'Pases y visitas', 'Cuando llega o sale una visita'], ['paq', 'Paquetes', sinLocker(st) ? 'En conserjería' : 'En el locker o en conserjería'], ['fin', 'Gastos comunes', 'Vencimientos y comprobantes']]
  return (
    <>
      <Header title="Notificaciones" onBack={back} />
      <div className="scroll" style={{ paddingTop: 0 }}>
        <div className="card s" style={{ padding: '0 16px' }}>{rows.map(([k, l, s], i) => <div key={k} className="row" style={{ minHeight: 68, gap: 12, borderTop: i ? '1px solid var(--border)' : 0 }}><div className="col" style={{ flex: 1 }}><span className="t-base" style={{ fontWeight: 400 }}>{l}</span><span className="t-xs mut">{s}</span></div><Switch label={l} on={st.sw[k] !== false} onChange={() => up(s => ({ sw: { ...s.sw, [k]: s.sw[k] === false } }))} /></div>)}</div>
      </div></>)
}
function Perfil({ st, up, back, go, reset, toast }) {
  const [taps, setTaps] = useState(0)
  const mod = taps >= 5
  const [ask, setAsk] = useState(false)
  const [salir, setSalir] = useState(false)
  const pick = e => {
    const f = e.target.files && e.target.files[0]; e.target.value = ''
    if (!f) return
    const img = new Image(), url = URL.createObjectURL(f)
    img.onload = () => {
      const S = 256, c = document.createElement('canvas'); c.width = c.height = S
      const m = Math.min(img.width, img.height), sx = (img.width - m) / 2, sy = (img.height - m) / 2
      c.getContext('2d').drawImage(img, sx, sy, m, m, 0, 0, S, S)
      URL.revokeObjectURL(url)
      up(() => ({ photo: c.toDataURL('image/jpeg', 0.85) })); setAsk(false); toast('Foto actualizada')
    }
    img.src = url
  }
  const R = ({ icon, t, onClick, last }) => <button onClick={onClick} className="row" style={{ gap: 12, background: 'none', border: 0, borderTop: last === 0 ? 0 : '1px solid var(--border)', padding: '0 4px', minHeight: 60, width: '100%', textAlign: 'left' }}><Tile icon={icon} size={36} ico={18} /><span className="t-base" style={{ flex: 1, fontWeight: 400 }}>{t}</span><ChevronRight size={18} color="var(--content-muted)" /></button>
  const sim = k => () => up(s => ({ sim: { ...(s.sim || {}), [k]: !(s.sim && s.sim[k]) } }))
  return (
    <>
      <Header title="Perfil" onBack={back} />
      <div className="scroll" style={{ paddingTop: 8, gap: 24 }}>
        <div className="row" style={{ gap: 16, padding: '0 4px' }}>
          <button aria-label="Cambiar foto de perfil" onClick={() => setAsk(true)} style={{ position: 'relative', width: 72, height: 72, background: 'none', border: 0, flex: 'none' }}>
            <span className="av" style={{ width: 72, height: 72, overflow: 'hidden', fontSize: '1.125rem' }}>{st.photo ? <img src={st.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : 'CR'}</span>
            <span style={{ position: 'absolute', right: -2, bottom: -2, width: 28, height: 28, borderRadius: 14, background: 'var(--primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--surface)' }}><Camera size={14} /></span>
          </button>
          <div className="col" style={{ gap: 2 }}><span className="t-lg">Camila Rojas</span><span className="t-sm mut">Los Aromos · Depto 304</span><button className="lnk" style={{ alignSelf: 'flex-start', minHeight: 28, textAlign: 'left' }} onClick={() => setAsk(true)}>Editar foto</button></div>
        </div>
        <div className="card" style={{ padding: '0 12px' }}>
          <R last={0} icon={UserRound} t="Mis datos" onClick={() => go('datos')} />
          <R icon={Bell} t="Notificaciones" onClick={() => go('ajustes')} />
          <R icon={Accessibility} t="Apariencia y accesibilidad" onClick={() => go('a11y')} />
          <R icon={ScrollText} t="Reglamento del edificio" onClick={() => go('reglamento')} />
          <R icon={Info} t="Ayuda" onClick={() => go('ayuda')} />
        </div>
        <button className="sum" onClick={() => go('evalCon', {})} style={{ border: '1px solid var(--primary)' }}>
          <Tile icon={Star} pri />
          <span className="col" style={{ flex: 1, textAlign: 'left' }}><span className="t-base">Evalúa a tu conserje</span><span className="t-xs mut">Cuéntanos cómo fue su atención</span></span>
          <ChevronRight size={20} />
        </button>
        <button className="lnk" style={{ alignSelf: 'center', color: 'var(--err)', minHeight: 44 }} onClick={() => setSalir(true)}>Cerrar sesión</button>
        <button className="t-xs sub" style={{ background: 'none', border: 0, alignSelf: 'center', minHeight: 44 }} onClick={() => setTaps(t => t + 1)}>Komón APP · Prototipo v2.0</button>
        {mod && <div className="card col" style={{ gap: 4, padding: '12px 16px' }}>
          <span className="t-xs sub row" style={{ gap: 6 }}><FlaskConical size={14} />Modo moderador</span>
          <div className="row" style={{ minHeight: 52, gap: 12 }}><span className="t-sm" style={{ flex: 1 }}>El próximo pago falla</span><Switch label="El próximo pago falla" on={!!(st.sim && st.sim.fail)} onChange={sim('fail')} /></div>
          <div className="row" style={{ minHeight: 52, gap: 12, borderTop: '1px solid var(--border)' }}><span className="t-sm" style={{ flex: 1 }}>Edificio sin lockers (paquetes en conserjería)</span><Switch label="Edificio sin lockers" on={sinLocker(st)} onChange={sim('sinLocker')} /></div>
          {!sinLocker(st) && <div className="row" style={{ minHeight: 52, gap: 12, borderTop: '1px solid var(--border)' }}><span className="t-sm" style={{ flex: 1 }}>El locker no abre</span><Switch label="El locker no abre" on={!!(st.sim && st.sim.lock)} onChange={sim('lock')} /></div>}
          <div className="row" style={{ minHeight: 52, gap: 12, borderTop: '1px solid var(--border)' }}><span className="t-sm" style={{ flex: 1 }}>Gasto común vencido</span><Switch label="Gasto común vencido" on={!!(st.sim && st.sim.vencido)} onChange={sim('vencido')} /></div>
          <div className="row" style={{ minHeight: 52, gap: 12, borderTop: '1px solid var(--border)' }}><span className="t-sm" style={{ flex: 1 }}>Botones de demo (solicitudes, visitas y retiros)</span><Switch label="Botones de demo (solicitudes, visitas y retiros)" on={!!(st.sim && st.sim.avanzar)} onChange={sim('avanzar')} /></div>
          <span className="t-xs sub">«Cerrar sesión» reinicia la demo para el siguiente participante.</span>
        </div>}
      </div>
      {salir && <Sheet onClose={() => setSalir(false)}>
        <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 510 }}>¿Cerrar sesión?</h2>
        <p className="t-xs mut" style={{ margin: '0 0 8px' }}>Volverás a la bienvenida y se borrarán los cambios de esta demo.</p>
        <Btn v="danger" onClick={reset}>Sí, cerrar sesión</Btn><Btn v="dark" onClick={() => setSalir(false)}>Cancelar</Btn></Sheet>}
      {ask && <Sheet onClose={() => setAsk(false)}>
        <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 510 }}>Foto de perfil</h2>
        <input id="cam" type="file" accept="image/*" capture="user" hidden onChange={pick} />
        <input id="gal" type="file" accept="image/*" hidden onChange={pick} />
        <label htmlFor="cam" className="btn inv" role="button" tabIndex={0} onKeyDown={e => e.key === 'Enter' && document.getElementById('cam').click()}><Camera size={18} />Tomar foto</label>
        <label htmlFor="gal" className="btn dark" role="button" tabIndex={0} onKeyDown={e => e.key === 'Enter' && document.getElementById('gal').click()}><ImageIcon size={18} />Elegir de la galería</label>
        {st.photo && <Btn v="dark" onClick={() => { up(() => ({ photo: null })); setAsk(false); toast('Foto eliminada') }}><Trash2 size={18} />Quitar foto</Btn>}
        <button className="lnk" style={{ minHeight: 44 }} onClick={() => setAsk(false)}>Cancelar</button>
      </Sheet>}
    </>)
}

function Reglamento({ back, toast }) {
  const T = [['Bienes comunes y de uso exclusivo', 'Qué es de todos y qué corresponde a cada unidad.'], ['Gastos comunes y fondo de reserva', 'Cómo se cobran, cuándo vencen y para qué se ahorra.'], ['Convivencia y uso de espacios', 'Ruidos, mascotas, mudanzas, obras y espacios comunes.'], ['Asambleas y quórums', 'Quién vota y cuántos se necesitan para decidir.'], ['Comité y administración', 'Funciones, duración del cargo y rendición de cuentas.'], ['Infracciones y reclamos', 'Qué pasa si no se cumple y dónde reclamar.']]
  return (
    <>
      <Header title="Reglamento" onBack={back} />
      <div className="scroll" style={{ paddingTop: 0, gap: 20 }}>
        <p className="t-sm mut" style={{ margin: 0 }}>Las reglas que rigen para todo el edificio. No cambian cuando se renueva el comité.</p>
        <div className="card col" style={{ gap: 12 }}>
          <div className="row" style={{ gap: 12 }}><Tile icon={ScrollText} size={40} ico={18} /><div className="col" style={{ flex: 1, minWidth: 0 }}><span className="t-base" style={{ fontWeight: 510 }}>Reglamento de copropiedad</span><span className="t-xs mut">Edificio Los Aromos</span></div><span className="tag">En vigencia</span></div>
          <div style={{ borderTop: '1px solid var(--border)' }}><KV k="Vigente desde" v="14 ago 2023" /><KV k="Inscripción" v="Fojas 1.248, N.º 912" /></div>
          <Btn onClick={() => toast('Abriendo el reglamento (PDF)')}><FileText size={18} />Abrir documento</Btn>
        </div>
        <div className="col" style={{ gap: 12 }}>
          <span className="sec">Qué regula</span>
          <div className="card" style={{ padding: '0 16px' }}>
            {T.map(([t, d], i) => <div key={t} className="row" style={{ gap: 12, alignItems: 'flex-start', padding: '14px 0', borderTop: i ? '1px solid var(--border)' : 0 }}>
              <span aria-hidden="true" style={{ flex: 'none', width: 28, height: 28, borderRadius: 14, background: 'var(--muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8125rem', fontWeight: 510 }}>{i + 1}</span>
              <div className="col" style={{ flex: 1, gap: 2 }}><span className="t-base" style={{ fontWeight: 510 }}>{t}</span><span className="t-xs mut">{d}</span></div></div>)}
          </div>
        </div>
        <p className="t-xs mut" style={{ margin: 0 }}>Esto es un resumen. Ante cualquier duda, manda el texto del documento.</p>
      </div></>)
}

function Accesib({ st, up, back }) {
  const A = { size: 'n', contrast: 'normal', motion: 'normal', theme: 'oscuro', ...(st.a11y || {}) }
  const set = o => up(s => ({ a11y: { ...(s.a11y || {}), ...o } }))
  const sizes = [['s', 'Pequeño', 14], ['n', 'Normal', 16], ['l', 'Grande', 18], ['xl', 'Muy grande', 20]]
  return (
    <>
      <Header title="Apariencia" onBack={back} />
      <div className="scroll" style={{ paddingTop: 0, gap: 20 }}>
        <div role="radiogroup" aria-label="Tema" className="col" style={{ gap: 12 }}>
          <span className="t-sm mut">Tema</span>
          <div className="tabs" style={{ marginBottom: 0 }}>
            <i className="tabs-ind" aria-hidden="true" style={{ '--n': 3, '--i': Math.max(0, ['oscuro', 'claro', 'auto'].indexOf(A.theme)) }} />
            {[['oscuro', 'Oscuro'], ['claro', 'Claro'], ['auto', 'Automático']].map(([k, l]) => <button key={k} role="radio" aria-checked={A.theme === k} className={A.theme === k ? 'on' : ''} style={{ flex: 1 }} onClick={() => set({ theme: k })}>{l}</button>)}
          </div>
          <span className="t-xs mut">Automático sigue la configuración de tu teléfono.</span>
        </div>
        <div role="radiogroup" aria-label="Tamaño del texto" className="col" style={{ gap: 12 }}>
          <span className="t-sm mut">Tamaño del texto</span>
          {sizes.map(([k, l, px]) => (
            <button key={k} role="radio" aria-checked={A.size === k} className={'opt' + (A.size === k ? ' on' : '')} onClick={() => set({ size: k })}>
              <span style={{ fontSize: px / 16 + 'rem', width: 44, textAlign: 'center', fontWeight: 510 }}>Aa</span>
              <span className="t-base" style={{ flex: 1, fontWeight: 400 }}>{l}</span><span className={'radio' + (A.size === k ? ' on' : '')} />
            </button>))}
        </div>
        <div className="card s" style={{ padding: '0 16px' }}>
          <div className="row" style={{ minHeight: 68, gap: 12 }}><div className="col" style={{ flex: 1 }}><span className="t-base" style={{ fontWeight: 400 }}>Alto contraste</span><span className="t-xs mut">Textos y bordes más marcados</span></div><Switch label="Alto contraste" on={A.contrast === 'alto'} onChange={() => set({ contrast: A.contrast === 'alto' ? 'normal' : 'alto' })} /></div>
          <div className="row" style={{ minHeight: 68, gap: 12, borderTop: '1px solid var(--border)' }}><div className="col" style={{ flex: 1 }}><span className="t-base" style={{ fontWeight: 400 }}>Reducir movimiento</span><span className="t-xs mut">Menos animaciones</span></div><Switch label="Reducir movimiento" on={A.motion === 'reducir'} onChange={() => set({ motion: A.motion === 'reducir' ? 'normal' : 'reducir' })} /></div>
          <div className="row" style={{ minHeight: 68, gap: 12, borderTop: '1px solid var(--border)' }}><div className="col" style={{ flex: 1 }}><span className="t-base" style={{ fontWeight: 400 }}>Vibración</span><span className="t-xs mut">Al confirmar o si algo falla. En iPhone no está disponible.</span></div><Switch label="Vibración" on={A.vib !== 'no'} onChange={() => { const encender = A.vib === 'no'; set({ vib: encender ? 'si' : 'no' }); if (encender && navigator.vibrate) navigator.vibrate(40) }} /></div>
        </div>
        <p className="t-xs mut" style={{ margin: 0 }}>También respetamos la configuración de tu teléfono.</p>
      </div></>)
}

function FilledIcon({ k }) {
  const bg = 'var(--muted)'
  const P = {
    home: <><path d="M12 2.6 3.6 9.4a1.5 1.5 0 0 0-.6 1.2V20a1.5 1.5 0 0 0 1.5 1.5H9V15.5h6v6h4.5A1.5 1.5 0 0 0 21 20v-9.4a1.5 1.5 0 0 0-.6-1.2Z" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" /></>,
    accesos: <><path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /><rect x="7" y="7" width="4" height="4" rx="1" fill="currentColor" /><rect x="13" y="7" width="4" height="4" rx="1" fill="currentColor" /><rect x="7" y="13" width="4" height="4" rx="1" fill="currentColor" /><rect x="13" y="13" width="4" height="4" rx="1" fill="currentColor" /></>,
    enc: <><path d="M12 2.4 3.9 6.7a1.5 1.5 0 0 0-.8 1.3v8.1a1.5 1.5 0 0 0 .8 1.3l8.1 4.4a1.5 1.5 0 0 0 1.4 0l7.8-4.3a1.5 1.5 0 0 0 .8-1.3V8a1.5 1.5 0 0 0-.8-1.3L13.4 2.4a1.5 1.5 0 0 0-1.4 0Z" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" /><path d="M3.4 7.2 12 12l8.6-4.8M12 12v9.6" fill="none" stroke={bg} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></>,
    fin: <><path d="M5.5 3.5H17a1.5 1.5 0 0 1 0 3H5.5a1 1 0 0 1 0-3Z" fill="currentColor" /><rect x="2.5" y="6" width="19" height="15" rx="3" fill="currentColor" /><circle cx="16.8" cy="13.5" r="1.6" fill={bg} /></>,
    avisos: <><path d="M12 2.5a6.5 6.5 0 0 0-6.5 6.5v3.6c0 .7-.3 1.4-.8 1.9L3.3 16a1 1 0 0 0 .7 1.7h16a1 1 0 0 0 .7-1.7l-1.4-1.5a2.7 2.7 0 0 1-.8-1.9V9A6.5 6.5 0 0 0 12 2.5Z" fill="currentColor" /><path d="M9.6 19.2a2.5 2.5 0 0 0 4.8 0Z" fill="currentColor" /></>,
    gest: <><path d="M5.5 3.5H17a1.5 1.5 0 0 1 0 3H5.5a1 1 0 0 1 0-3Z" fill="currentColor" /><rect x="2.5" y="6" width="19" height="15" rx="3" fill="currentColor" /><circle cx="16.8" cy="13.5" r="1.6" fill={bg} /></>,
    serv: <><rect x="3" y="3" width="8" height="8" rx="2" fill="currentColor" /><rect x="13" y="3" width="8" height="8" rx="2" fill="currentColor" /><rect x="3" y="13" width="8" height="8" rx="2" fill="currentColor" /><rect x="13" y="13" width="8" height="8" rx="2" fill="currentColor" /></>,
  }
  return <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">{P[k]}</svg>
}

function Hint({ id, err, children }) {
  return err ? <p id={id} className="errtxt" role="alert"><CircleAlert size={14} />{err}</p> : <p id={id} className="help">{children}</p>
}

function PagoFallido({ st, p, go, replace, tab, back }) {
  return (
    <>
      <div className="scroll center" style={{ paddingTop: 'calc(env(safe-area-inset-top) + 48px)', gap: 12 }}>
        <div className="ok" style={{ width: 96, height: 96, background: 'var(--danger)' }}><CircleX size={48} strokeWidth={1.6} color="#fff" /></div>
        <h1 className="rt">No pudimos procesar tu pago</h1>
        <p className="t-sm mut" style={{ margin: 0, maxWidth: 300 }}>Tu banco rechazó la operación. No se hizo ningún cargo a tu {p.method.startsWith('Tarjeta') ? 'tarjeta' : 'cuenta'}.</p>
        <div className="card s" style={{ width: '100%', padding: '12px 24px', marginTop: 8 }}><KV k="Método" v={p.method} /><KV k="Motivo" v="Rechazado por el emisor" /></div>
      </div>
      <Foot nb><Btn onClick={() => replace('confPago', { method: p.method })}>Reintentar pago</Btn><Btn v="dark" onClick={back}>Usar otro método</Btn><button className="lnk" style={{ height: 28 }} onClick={() => tab('gest')}>Volver a Finanzas</button></Foot></>)
}

function Datos({ back }) {
  const rows = [['Nombre', 'Camila Rojas'], ['RUT', '12.345.678-9'], ['Correo', 'camila.rojas@correo.cl'], ['Teléfono', '+56 9 5592 2456'], ['Edificio', 'Edificio Los Aromos · Ñuñoa'], ['Departamento', '304'], ['Estacionamiento', 'E-45']]
  return (
    <>
      <Header title="Mis datos" onBack={back} />
      <div className="scroll" style={{ paddingTop: 0, gap: 16 }}>
        <div className="card">{rows.map(([k, v]) => <KV key={k} k={k} v={v} />)}</div>
        <p className="t-xs mut" style={{ margin: 0 }}>Para cambiar tus datos, contacta a la administración.</p>
      </div></>)
}

function Ayuda({ back, go }) {
  const C = ({ icon, t, s, onClick, href }) => { const El = href ? 'a' : 'div'; return <El className="card row" href={href} style={{ gap: 12, cursor: onClick || href ? 'pointer' : undefined, color: 'inherit', textDecoration: 'none' }} onClick={onClick} role={onClick ? 'button' : undefined} tabIndex={onClick ? 0 : undefined}><Tile icon={icon} size={40} ico={18} /><div className="col" style={{ flex: 1 }}><span className="t-sm" style={{ fontWeight: 510 }}>{t}</span><span className="t-xs mut">{s}</span></div>{href && <span className="lnk">Llamar</span>}</El> }
  const F = [['¿Cómo creo un pase de visita?', 'En Servicios, entra a Accesos, toca "Nuevo pase", completa el nombre y elige la duración.'], ['¿Cómo pago los gastos comunes?', 'En Gestión, entra a Finanzas y toca "Pagar con tarjeta" o "Usar otro método" (por ejemplo, transferencia).'], ['¿Cuándo llega mi paquete?', 'Te avisamos cuando llegue. En Servicios, entra a Paquetes para ver el código y retirarlo en el locker o en conserjería.']]
  return (
    <>
      <Header title="Ayuda" onBack={back} />
      <div className="scroll" style={{ paddingTop: 0, gap: 12 }}>
        <C icon={Phone} t="Conserjería" s="+56 2 2345 6789 · 24 horas" href="tel:+56223456789" />
        <C icon={Mail} t="Escribir a administración" s="claudia.vergara@ejemplo.cl · Lun a Vie, 9:00 a 18:00" onClick={() => go('correo', {})} />
        <span className="sec" style={{ marginTop: 8 }}>Preguntas frecuentes</span>
        {F.map(([q, r]) => <div key={q} className="card col" style={{ gap: 4 }}><span className="t-sm" style={{ fontWeight: 510 }}>{q}</span><span className="t-xs mut">{r}</span></div>)}
      </div></>)
}

function Correo({ st, p, back, replace, toast }) {
  const r = p.id && st.reqs.find(x => x.id === p.id)
  const [subj, setSubj] = useState(r ? `Solicitud N° ${r.ref}: ${r.title}` : '')
  const [msg, setMsg] = useState('')
  const [er, setEr] = useState({})
  const send = () => {
    const e = {}
    if (subj.trim().length < 3) e.subj = 'Escribe un asunto'
    if (msg.trim().length < 10) e.msg = 'Cuéntale a la administración qué necesitas (mínimo 10 letras)'
    setEr(e)
    if (Object.keys(e).length) { setTimeout(() => document.querySelector('[aria-invalid="true"]')?.focus(), 60); return }
    replace('correoOk', { id: p.id })
  }
  return (
    <>
      <Header title="Contactar con administrador" onBack={back} />
      <div className="scroll" style={{ paddingTop: 0, gap: 20 }}>
        <div><span className="lbl" style={{ marginBottom: 8 }}>Para</span>
          <div className="card row" style={{ gap: 12, padding: 12, borderRadius: 'var(--r-2xl)' }}><Tile icon={Building2} size={36} ico={18} /><div className="col"><span className="t-sm" style={{ fontWeight: 510 }}>Administración</span><span className="t-xs mut">claudia.vergara@ejemplo.cl</span></div></div></div>
        <div><label className="lbl" htmlFor="cs" style={{ marginBottom: 8 }}>Asunto</label><input id="cs" className={'field' + (er.subj ? ' bad' : '')} aria-invalid={!!er.subj} aria-describedby="cs-h" placeholder="Ej: Consulta sobre mi solicitud" value={subj} onChange={e => { setSubj(e.target.value); setEr(x => ({ ...x, subj: null })) }} /><Hint id="cs-h" err={er.subj}>Resume el motivo de tu correo</Hint></div>
        <div><label className="lbl" htmlFor="cm" style={{ marginBottom: 8 }}>Mensaje</label><textarea id="cm" className={'field' + (er.msg ? ' bad' : '')} aria-invalid={!!er.msg} aria-describedby="cm-h" rows={6} placeholder="Escribe tu mensaje" value={msg} onChange={e => { setMsg(e.target.value); setEr(x => ({ ...x, msg: null })) }} style={{ resize: 'none' }} /><Hint id="cm-h" err={er.msg}>Responderán a tu correo registrado.</Hint></div>
      </div>
      <Foot><Btn onClick={send}>Enviar correo</Btn></Foot></>)
}

function CorreoOk({ st, p, tab, under }) {
  const r = p.id && st.reqs.find(x => x.id === p.id)
  return (
    <>
      <div className="scroll center" style={{ paddingTop: 'calc(env(safe-area-inset-top) + 48px)', gap: 12 }}>
        <Success /><h1 className="rt">Correo enviado</h1>
        <p className="t-sm mut" style={{ margin: 0, maxWidth: 300 }}>La administración te responderá a camila.rojas@correo.cl en un plazo de 48 horas hábiles.</p>
      </div>
      <Foot nb>{r && <Btn v="inv" onClick={() => under(['gest', { tab: 'sol' }], 'sol', { id: r.id, fresh: true })}>Volver a mi solicitud</Btn>}<Btn v={r ? 'dark' : 'inv'} onClick={() => tab('home')}>Volver al inicio</Btn></Foot></>)
}
