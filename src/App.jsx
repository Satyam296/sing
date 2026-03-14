import { useState } from 'react'
import './index.css'

const videos = [
  {
    id: 1,
    title: "Birds of a Feather",
    subtitle: "Karaoke Production — Billie Eilish",
    category: "production",
    thumbnail: "/videos/thumbnails/billie-eilish-birds-of-a-feather.jpg",
    videoUrl: "/videos/birds-of-a-feather-production.mp4"
  },
  {
    id: 2,
    title: "Kaise Hua × Pehle Bhi Main",
    subtitle: "Live Stage Performance",
    category: "performance",
    thumbnail: "/videos/thumbnails/kaise-hua-performance.png",
    videoUrl: "/videos/performance-1.mp4"
  },
  {
    id: 3,
    title: "Singing Session",
    subtitle: "Original Vocal Recording",
    category: "singing",
    thumbnail: "/videos/thumbnails/singing-thumbnail.png",
    videoUrl: "/videos/singing-1.mp4"
  },
]

const categories = [
  { id: 'all', label: 'All' },
  { id: 'production', label: 'Production' },
  { id: 'singing', label: 'Singing' },
  { id: 'performance', label: 'Performance' },
]

export default function App() {
  const [filter, setFilter] = useState('all')
  const [selectedVideo, setSelectedVideo] = useState(null)

  const filtered = filter === 'all' ? videos : videos.filter(v => v.category === filter)

  return (
    <div style={{ background: '#09090b', minHeight: '100vh', color: '#fafafa' }}>

      {/* NAV */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        background: 'rgba(9,9,11,0.85)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 32px', height: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 13, fontWeight: 500, letterSpacing: '0.2em', color: '#fff' }}>PORTFOLIO</span>
          <div style={{ display: 'flex', gap: 40 }}>
            {['HOME','WORK','ABOUT','CONTACT'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} style={{ fontSize: 11, letterSpacing: '0.18em', color: '#71717a', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#fff'}
                onMouseLeave={e => e.target.style.color = '#71717a'}>
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 32px 0' }}>
        <div style={{ maxWidth: 900 }}>
          <p style={{ fontSize: 11, letterSpacing: '0.35em', color: '#52525b', marginBottom: 32, fontWeight: 500 }}>
            MUSIC PRODUCER · SINGER · PERFORMER
          </p>
          <h1 style={{ fontSize: 'clamp(64px, 12vw, 140px)', fontWeight: 200, letterSpacing: '-0.03em', lineHeight: 1, margin: '0 0 32px', background: 'linear-gradient(135deg, #fff 0%, #71717a 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Voice Artist
          </h1>
          <p style={{ fontSize: 15, color: '#52525b', marginBottom: 56, letterSpacing: '0.05em', fontWeight: 300 }}>
            Crafting sound from silence.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#work" style={{ padding: '14px 40px', background: '#fff', color: '#000', fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textDecoration: 'none', transition: 'background 0.2s' }}
              onMouseEnter={e => e.target.style.background = '#e4e4e7'}
              onMouseLeave={e => e.target.style.background = '#fff'}>
              VIEW WORK
            </a>
            <a href="#contact" style={{ padding: '14px 40px', border: '1px solid #3f3f46', color: '#a1a1aa', fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textDecoration: 'none', transition: 'all 0.2s' }}
              onMouseEnter={e => { e.target.style.borderColor = '#fff'; e.target.style.color = '#fff' }}
              onMouseLeave={e => { e.target.style.borderColor = '#3f3f46'; e.target.style.color = '#a1a1aa' }}>
              GET IN TOUCH
            </a>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" style={{ padding: '140px 32px', textAlign: 'center' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <p style={{ fontSize: 11, letterSpacing: '0.3em', color: '#52525b', marginBottom: 16, fontWeight: 500 }}>SELECTED WORK</p>
          <h2 style={{ fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: 200, letterSpacing: '-0.02em', marginBottom: 80, color: '#fafafa' }}>
            My Projects
          </h2>

          {/* Filters */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginBottom: 64, flexWrap: 'wrap' }}>
            {categories.map(cat => (
              <button key={cat.id} onClick={() => setFilter(cat.id)} style={{
                padding: '10px 28px', fontSize: 11, letterSpacing: '0.18em', fontWeight: 500,
                background: filter === cat.id ? '#fff' : 'transparent',
                color: filter === cat.id ? '#000' : '#52525b',
                border: `1px solid ${filter === cat.id ? '#fff' : '#27272a'}`,
                cursor: 'pointer', transition: 'all 0.2s'
              }}>
                {cat.label.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 24 }}>
            {filtered.map(video => (
              <div key={video.id} onClick={() => setSelectedVideo(video)} style={{ cursor: 'pointer', border: '1px solid #1c1c1e', background: '#111113', overflow: 'hidden', transition: 'border-color 0.3s, transform 0.3s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#3f3f46'; e.currentTarget.style.transform = 'translateY(-4px)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#1c1c1e'; e.currentTarget.style.transform = 'translateY(0)' }}>
                <div style={{ position: 'relative', aspectRatio: '16/9', overflow: 'hidden', background: '#18181b' }}>
                  <img src={video.thumbnail} alt={video.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.6s' }}
                    onMouseEnter={e => e.target.style.transform = 'scale(1.04)'}
                    onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                    onError={e => { e.target.style.display = 'none' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0, transition: 'opacity 0.3s' }}
                    onMouseEnter={e => e.currentTarget.style.opacity = 1}
                    onMouseLeave={e => e.currentTarget.style.opacity = 0}>
                    <div style={{ width: 60, height: 60, borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="#000" style={{ marginLeft: 3 }}>
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div style={{ padding: '20px 24px 24px' }}>
                  <p style={{ fontSize: 10, letterSpacing: '0.22em', color: '#52525b', marginBottom: 8, fontWeight: 500 }}>
                    {video.category.toUpperCase()}
                  </p>
                  <h3 style={{ fontSize: 18, fontWeight: 300, color: '#fafafa', margin: '0 0 4px', letterSpacing: '-0.01em' }}>
                    {video.title}
                  </h3>
                  <p style={{ fontSize: 13, color: '#52525b', fontWeight: 300 }}>{video.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: '140px 32px', textAlign: 'center', borderTop: '1px solid #1c1c1e' }}>
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          <p style={{ fontSize: 11, letterSpacing: '0.3em', color: '#52525b', marginBottom: 16, fontWeight: 500 }}>ABOUT ME</p>
          <h2 style={{ fontSize: 'clamp(36px, 6vw, 64px)', fontWeight: 200, letterSpacing: '-0.02em', marginBottom: 48 }}>
            The Artist
          </h2>
          <p style={{ fontSize: 16, color: '#71717a', lineHeight: 1.9, fontWeight: 300, marginBottom: 24 }}>
            A passionate voice artist, music producer, and performer dedicated to creating compelling audio experiences.
          </p>
          <p style={{ fontSize: 16, color: '#71717a', lineHeight: 1.9, fontWeight: 300 }}>
            From studio recordings to live performances — bringing musical visions to life across multiple genres with a commitment to quality and artistic expression.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: '140px 32px', textAlign: 'center', borderTop: '1px solid #1c1c1e' }}>
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          <p style={{ fontSize: 11, letterSpacing: '0.3em', color: '#52525b', marginBottom: 16, fontWeight: 500 }}>GET IN TOUCH</p>
          <h2 style={{ fontSize: 'clamp(36px, 6vw, 64px)', fontWeight: 200, letterSpacing: '-0.02em', marginBottom: 48 }}>
            Let's Collaborate
          </h2>
          <p style={{ fontSize: 15, color: '#71717a', marginBottom: 56, fontWeight: 300, lineHeight: 1.7 }}>
            Interested in working together? Reach out and let's create something memorable.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="mailto:satyamchhetri629@gmail.com" style={{ padding: '14px 40px', background: '#fff', color: '#000', fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textDecoration: 'none' }}
              onMouseEnter={e => e.target.style.background = '#e4e4e7'}
              onMouseLeave={e => e.target.style.background = '#fff'}>
              EMAIL ME
            </a>
          </div>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: 48 }}>
            <a href="https://www.instagram.com/satyam296_sings" target="_blank" rel="noreferrer" style={{ width: 44, height: 44, borderRadius: 8, background: '#18181b', border: '1px solid #27272a', color: '#71717a', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#fff'; e.currentTarget.style.color = '#fff' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#27272a'; e.currentTarget.style.color = '#71717a' }}>
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a href="mailto:satyamchhetri629@gmail.com" style={{ width: 44, height: 44, borderRadius: 8, background: '#18181b', border: '1px solid #27272a', color: '#71717a', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#fff'; e.currentTarget.style.color = '#fff' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#27272a'; e.currentTarget.style.color = '#71717a' }}>
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: '40px 32px', borderTop: '1px solid #1c1c1e', textAlign: 'center' }}>
        <p style={{ fontSize: 12, color: '#3f3f46', letterSpacing: '0.1em' }}>© 2026 Voice Artist Portfolio</p>
      </footer>

      {/* VIDEO MODAL */}
      {selectedVideo && (
        <div onClick={() => setSelectedVideo(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(16px)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div onClick={e => e.stopPropagation()} style={{ width: '100%', maxWidth: 960, background: '#111113', border: '1px solid #27272a', borderRadius: 16, overflow: 'hidden' }}>
            <div style={{ padding: '20px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #1c1c1e' }}>
              <div>
                <p style={{ fontSize: 10, letterSpacing: '0.22em', color: '#52525b', marginBottom: 4, fontWeight: 500 }}>
                  {selectedVideo.category.toUpperCase()}
                </p>
                <h3 style={{ fontSize: 20, fontWeight: 300, margin: 0, letterSpacing: '-0.01em' }}>
                  {selectedVideo.title}
                </h3>
              </div>
              <button onClick={() => setSelectedVideo(null)} style={{ width: 40, height: 40, borderRadius: 8, background: '#1c1c1e', border: '1px solid #27272a', color: '#a1a1aa', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, transition: 'all 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.background = '#27272a'; e.currentTarget.style.color = '#fff' }}
                onMouseLeave={e => { e.currentTarget.style.background = '#1c1c1e'; e.currentTarget.style.color = '#a1a1aa' }}>
                ✕
              </button>
            </div>
            <div style={{ background: '#000', aspectRatio: '16/9' }}>
              <video src={selectedVideo.videoUrl} controls autoPlay style={{ width: '100%', height: '100%', display: 'block' }} controlsList="nodownload" />
            </div>
            <div style={{ padding: '16px 28px' }}>
              <p style={{ fontSize: 13, color: '#52525b', fontWeight: 300 }}>{selectedVideo.subtitle}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
