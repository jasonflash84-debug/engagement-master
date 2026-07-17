import { useState, useEffect, useRef } from 'react'
import './App.css'

// ===================== INLINE SVG ICONS =====================
const Icon = ({ name, size = 20, color = 'currentColor' }) => {
  const icons = {
    sparkles: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>,
    plus: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>,
    qrCode: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M15 21v.01"/><path d="M3 9v.01"/><path d="M9 3v.01"/><path d="M9 9h.01"/></svg>,
    shield: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>,
    users: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    trendingUp: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>,
    chevronLeft: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>,
    arrowRight: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>,
    calendar: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>,
    clock: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
    mapPin: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>,
    partyPopper: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5.8 11.3 2 22l10.7-3.79"/><path d="M4 3h.01"/><path d="M22 8h.01"/><path d="M15 2h.01"/><path d="M22 20h.01"/><path d="m22 2-2.24.75a2.9 2.9 0 0 1-1.96.77 2.9 2.9 0 0 0-1.96.77L14.5 6.5a2.9 2.9 0 0 1-1.96.77 2.9 2.9 0 0 0-1.96.77L8 10.5a2.9 2.9 0 0 1-1.96.77 2.9 2.9 0 0 0-1.96.77L2 14.5V22l10.7-3.79a2.9 2.9 0 0 0 1.96-.77 2.9 2.9 0 0 1 1.96-.77l2.58-.96a2.9 2.9 0 0 0 1.96-.77 2.9 2.9 0 0 1 1.96-.77L22 14V2Z"/></svg>,
    copy: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>,
    check: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>,
    bell: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>,
    send: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4 20-7z"/><path d="M22 2 11 13"/></svg>,
    messageCircle: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>,
  }
  return icons[name] || null
}

// ===================== UTILS =====================
const generateCode = () => Math.random().toString(36).substring(2, 8).toUpperCase()

// ===================== INITIAL DATA =====================
const initialEvents = [
  {
    id: 'evt-1',
    title: 'Summer Gala 2026',
    date: '2026-08-15',
    time: '18:00',
    location: 'Rooftop Garden, Downtown',
    description: 'An evening of networking, music, and fine dining under the stars.',
    hostName: 'Alex Rivera',
    code: 'GALA26',
    guests: [
      { id: 'g1', name: 'Sarah Chen', status: 'confirmed', joinedAt: '2026-07-10' },
      { id: 'g2', name: 'Marcus Johnson', status: 'pending', joinedAt: '2026-07-12' },
      { id: 'g3', name: 'Emma Wilson', status: 'confirmed', joinedAt: '2026-07-14' }
    ],
    messages: [
      { id: 'm1', sender: 'host', text: 'Welcome everyone! Looking forward to seeing you all.', time: '10:30 AM' },
      { id: 'm2', sender: 'guest', guestId: 'g1', text: "Thanks for the invite! Can't wait.", time: '10:32 AM' },
      { id: 'm3', sender: 'host', text: 'Dress code is smart casual.', time: '10:35 AM' }
    ]
  },
  {
    id: 'evt-2',
    title: 'Tech Meetup: AI Future',
    date: '2026-09-02',
    time: '14:00',
    location: 'Innovation Hub, Sector 4',
    description: 'Discussing the next frontier in artificial intelligence and ethics.',
    hostName: 'Alex Rivera',
    code: 'TECH42',
    guests: [
      { id: 'g4', name: 'David Park', status: 'confirmed', joinedAt: '2026-07-08' }
    ],
    messages: [
      { id: 'm4', sender: 'host', text: 'Please bring your laptops for the workshop session.', time: '2:00 PM' }
    ]
  }
]

// ===================== COMPONENTS =====================

const Particles = () => {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 20}s`,
    duration: `${15 + Math.random() * 10}s`
  }))
  return (
    <div className="particles">
      {particles.map(p => (
        <div key={p.id} className="particle" style={{ left: p.left, animationDelay: p.delay, animationDuration: p.duration }} />
      ))}
    </div>
  )
}

const LandingPage = ({ onHost, onJoin }) => (
  <div className="animate-fade-in landing-container">
    <div className="landing-header">
      <div className="logo-row">
        <div className="logo-box">
          <Icon name="sparkles" size={28} color="white" />
        </div>
        <h1 className="app-title">EventEngage</h1>
      </div>
      <p className="app-subtitle">Seamless event registration, invites, and guest management in one powerful platform.</p>
    </div>
    
    <div className="action-buttons">
      <button onClick={onHost} className="btn-primary btn-large">
        <Icon name="plus" size={20} />
        Host an Event
      </button>
      <button onClick={onJoin} className="btn-secondary btn-large">
        <Icon name="qrCode" size={20} />
        Join with Code
      </button>
    </div>
    
    <div className="trust-badges">
      <span><Icon name="shield" size={14} /> Secure</span>
      <span><Icon name="users" size={14} /> 10k+ Users</span>
      <span><Icon name="trendingUp" size={14} /> Real-time</span>
    </div>
  </div>
)

const HostEventForm = ({ onBack, onSubmit }) => {
  const [form, setForm] = useState({ title: '', date: '', time: '', location: '', description: '', hostName: '' })
  const [submitted, setSubmitted] = useState(false)
  const [eventCode, setEventCode] = useState('')
  const [copied, setCopied] = useState(false)

  const handleSubmit = () => {
    if (!form.title || !form.date || !form.hostName) return
    const code = generateCode()
    setEventCode(code)
    onSubmit({ ...form, code })
    setSubmitted(true)
  }

  const copyCode = () => {
    navigator.clipboard?.writeText(eventCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (submitted) {
    return (
      <div className="animate-scale-in success-container">
        <div className="glass-card success-card">
          <div className="success-icon">
            <Icon name="partyPopper" size={36} color="white" />
          </div>
          <h2>Event Created!</h2>
          <p>Your event is live. Share this unique code with your guests.</p>
          
          <div className="code-box">
            <p className="code-label">Guest Access Code</p>
            <p className="code-display">{eventCode}</p>
          </div>
          
          <button onClick={copyCode} className="btn-secondary copy-btn">
            {copied ? <Icon name="check" size={18} /> : <Icon name="copy" size={18} />}
            {copied ? 'Copied!' : 'Copy Code'}
          </button>
          <button onClick={onBack} className="btn-primary dashboard-btn">
            Go to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="animate-fade-in form-container">
      <div className="form-wrapper">
        <button onClick={onBack} className="back-btn">
          <Icon name="chevronLeft" size={20} /> Back
        </button>
        <h2>Create Event</h2>
        <p className="form-desc">Fill in the details to generate your unique guest code.</p>
        
        <div className="form-fields">
          <input className="input-field" placeholder="Event Title *" value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
          <input className="input-field" placeholder="Your Name (Host) *" value={form.hostName} onChange={e => setForm({...form, hostName: e.target.value})} />
          <div className="form-row">
            <input className="input-field" type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} />
            <input className="input-field" type="time" value={form.time} onChange={e => setForm({...form, time: e.target.value})} />
          </div>
          <input className="input-field" placeholder="Location" value={form.location} onChange={e => setForm({...form, location: e.target.value})} />
          <textarea className="input-field" placeholder="Description" rows="3" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
          <button onClick={handleSubmit} className="btn-primary submit-btn">
            Create Event <Icon name="arrowRight" size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

const JoinEvent = ({ onBack, events, onJoinSuccess }) => {
  const [code, setCode] = useState('')
  const [guestName, setGuestName] = useState('')
  const [step, setStep] = useState('code')
  const [foundEvent, setFoundEvent] = useState(null)
  const [error, setError] = useState('')

  const verifyCode = () => {
    const event = events.find(e => e.code === code.toUpperCase())
    if (event) {
      setFoundEvent(event)
      setStep('name')
      setError('')
    } else {
      setError('Invalid code. Please check with your host.')
    }
  }

  const join = () => {
    if (!guestName.trim()) return
    onJoinSuccess(foundEvent.id, guestName)
    setStep('success')
  }

  if (step === 'success') {
    return (
      <div className="animate-scale-in success-container">
        <div className="glass-card success-card">
          <div className="invite-icon">
            <Icon name="bell" size={36} color="white" />
          </div>
          <h2>You're Invited!</h2>
          <p className="welcome-text">Welcome to</p>
          <h3 className="event-name">{foundEvent.title}</h3>
          <div className="event-info-box">
            <p><Icon name="calendar" size={16} color="#818cf8" /> {foundEvent.date} at {foundEvent.time}</p>
            <p><Icon name="mapPin" size={16} color="#818cf8" /> {foundEvent.location}</p>
          </div>
          <button onClick={onBack} className="btn-primary dashboard-btn">
            Enter Event Space
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="animate-fade-in form-container">
      <div className="form-wrapper">
        <button onClick={onBack} className="back-btn">
          <Icon name="chevronLeft" size={20} /> Back
        </button>
        
        {step === 'code' ? (
          <>
            <h2>Join Event</h2>
            <p className="form-desc">Enter the special code provided by your host.</p>
            <div className="form-fields">
              <input 
                className="input-field code-input" 
                placeholder="Enter Event Code" 
                value={code} 
                onChange={e => setCode(e.target.value.toUpperCase())}
                maxLength={8}
              />
              {error && <p className="error-text">{error}</p>}
              <button onClick={verifyCode} className="btn-primary submit-btn">
                Verify Code <Icon name="arrowRight" size={18} />
              </button>
            </div>
          </>
        ) : (
          <>
            <h2>Almost There</h2>
            <p className="form-desc">Event found: <span className="highlight">{foundEvent.title}</span></p>
            <div className="form-fields">
              <input className="input-field" placeholder="Your Full Name" value={guestName} onChange={e => setGuestName(e.target.value)} />
              <button onClick={join} className="btn-primary submit-btn">
                Join Event <Icon name="arrowRight" size={18} />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

const Dashboard = ({ events, activeEvent, setActiveEvent, onBack, userRole }) => {
  const [view, setView] = useState('events')
  const [messageText, setMessageText] = useState('')
  const chatEndRef = useRef(null)

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [activeEvent?.messages])

  const sendMessage = () => {
    if (!messageText.trim() || !activeEvent) return
    const newMsg = {
      id: `m-${Date.now()}`,
      sender: userRole === 'host' ? 'host' : 'guest',
      text: messageText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
    activeEvent.messages.push(newMsg)
    setMessageText('')
  }

  if (!activeEvent) {
    return (
      <div className="animate-fade-in dashboard-container">
        <div className="dashboard-wrapper">
          <div className="dashboard-header">
            <div>
              <h2>My Events</h2>
              <p>Manage your events and guests</p>
            </div>
            <button onClick={onBack} className="btn-secondary exit-btn">
              <Icon name="chevronLeft" size={16} /> Exit
            </button>
          </div>
          
          <div className="events-grid">
            {events.map((event) => (
              <div key={event.id} className="glass-card event-card" onClick={() => setActiveEvent(event)}>
                <div className="event-card-header">
                  <div>
                    <h3>{event.title}</h3>
                    <p>Code: <span className="code-highlight">{event.code}</span></p>
                  </div>
                  <span className="badge-confirmed">{event.guests.length} Guests</span>
                </div>
                <div className="event-meta">
                  <span><Icon name="calendar" size={14} /> {event.date}</span>
                  <span><Icon name="clock" size={14} /> {event.time}</span>
                  <span><Icon name="mapPin" size={14} /> {event.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="animate-fade-in dashboard-container">
      <div className="dashboard-wrapper">
        <div className="event-nav">
          <button onClick={() => setActiveEvent(null)} className="back-btn">
            <Icon name="chevronLeft" size={24} />
          </button>
          <div>
            <h2>{activeEvent.title}</h2>
            <p>{activeEvent.date} &middot; {activeEvent.location}</p>
          </div>
        </div>

        <div className="tabs">
          {['events', 'guests', 'chat'].map(tab => (
            <button 
              key={tab}
              onClick={() => setView(tab)}
              className={`tab-btn ${view === tab ? 'active' : ''}`}
            >
              {tab === 'events' ? 'Overview' : tab}
            </button>
          ))}
        </div>

        {view === 'events' && (
          <div className="glass-card detail-card">
            <h3 className="section-title">Event Details</h3>
            <div className="details-list">
              {[
                { label: 'Host', value: activeEvent.hostName },
                { label: 'Date', value: activeEvent.date },
                { label: 'Time', value: activeEvent.time },
                { label: 'Location', value: activeEvent.location },
                { label: 'Guest Code', value: activeEvent.code, isCode: true },
              ].map((item, idx) => (
                <div key={idx} className="detail-row">
                  <span className="detail-label">{item.label}</span>
                  <span className={`detail-value ${item.isCode ? 'code-value' : ''}`}>{item.value}</span>
                </div>
              ))}
              <div className="detail-row description">
                <span className="detail-label">Description</span>
                <span className="detail-value">{activeEvent.description}</span>
              </div>
            </div>
          </div>
        )}

        {view === 'guests' && (
          <div className="guests-view">
            <div className="glass-card stats-card">
              <div>
                <p className="stat-number">{activeEvent.guests.length}</p>
                <p className="stat-label">Total Guests</p>
              </div>
              <div>
                <p className="stat-number confirmed">{activeEvent.guests.filter(g => g.status === 'confirmed').length}</p>
                <p className="stat-label">Confirmed</p>
              </div>
            </div>
            {activeEvent.guests.map((guest) => (
              <div key={guest.id} className="glass-card guest-card">
                <div className="guest-info">
                  <div className="guest-avatar">
                    {guest.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="guest-name">{guest.name}</p>
                    <p className="guest-date">Joined {guest.joinedAt}</p>
                  </div>
                </div>
                <span className={guest.status === 'confirmed' ? 'badge-confirmed' : 'badge-pending'}>
                  {guest.status === 'confirmed' ? 'Confirmed' : 'Pending'}
                </span>
              </div>
            ))}
          </div>
        )}

        {view === 'chat' && (
          <div className="chat-container">
            <div className="chat-messages">
              {activeEvent.messages.map((msg) => (
                <div key={msg.id} className={`message-wrapper ${msg.sender === 'host' ? 'host' : 'guest'}`}>
                  <div className={msg.sender === 'host' ? 'chat-bubble-host' : 'chat-bubble-guest'}>
                    {msg.text}
                  </div>
                  <p className="message-time">{msg.time}</p>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>
            <div className="chat-input-area">
              <input 
                className="input-field" 
                placeholder="Type a message..." 
                value={messageText}
                onChange={e => setMessageText(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && sendMessage()}
              />
              <button onClick={sendMessage} className="btn-primary send-btn">
                <Icon name="send" size={18} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ===================== MAIN APP =====================
function App() {
  const [page, setPage] = useState('landing')
  const [events, setEvents] = useState(initialEvents)
  const [activeEvent, setActiveEvent] = useState(null)
  const [userRole, setUserRole] = useState('host')

  const handleCreateEvent = (eventData) => {
    const newEvent = {
      id: `evt-${Date.now()}`,
      ...eventData,
      guests: [],
      messages: []
    }
    setEvents([newEvent, ...events])
  }

  const handleJoinSuccess = (eventId, guestName) => {
    setEvents(events.map(e => {
      if (e.id === eventId) {
        return {
          ...e,
          guests: [...e.guests, { 
            id: `g-${Date.now()}`, 
            name: guestName, 
            status: 'confirmed', 
            joinedAt: new Date().toISOString().split('T')[0] 
          }]
        }
      }
      return e
    }))
  }

  return (
    <div className="event-app">
      <Particles />
      
      {page === 'landing' && (
        <LandingPage 
          onHost={() => { setPage('host'); setUserRole('host'); }}
          onJoin={() => { setPage('join'); setUserRole('guest'); }}
        />
      )}
      
      {page === 'host' && (
        <HostEventForm 
          onBack={() => setPage('dashboard')}
          onSubmit={handleCreateEvent}
        />
      )}
      
      {page === 'join' && (
        <JoinEvent 
          onBack={() => setPage('dashboard')}
          events={events}
          onJoinSuccess={handleJoinSuccess}
        />
      )}
      
      {page === 'dashboard' && (
        <Dashboard 
          events={events}
          activeEvent={activeEvent}
          setActiveEvent={setActiveEvent}
          onBack={() => setPage('landing')}
          userRole={userRole}
        />
      )}
    </div>
  )
}

export default App