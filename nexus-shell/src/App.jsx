import React from 'react'

export default function App() {
  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      background: 'var(--bg-base)',
      display: 'grid',
      gridTemplateColumns: '260px 1fr',
      gridTemplateRows: '40px 1fr 28px',
      gridTemplateAreas: `
        "titlebar titlebar"
        "sidebar  content"
        "statusbar statusbar"
      `,
      gap: '1px',
      overflow: 'hidden',
    }}>

      {/* Titlebar draggable */}
      <div style={{
        gridArea: 'titlebar',
        WebkitAppRegion: 'drag',
        background: 'var(--bg-panel)',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 16px',
        gap: '8px',
      }}>
        <span style={{ color: 'var(--accent)', fontSize: '11px', letterSpacing: '3px' }}>
          NEXUS SHELL
        </span>
      </div>

      {/* Sidebar placeholder */}
      <div style={{
        gridArea: 'sidebar',
        background: 'var(--bg-panel)',
        borderRight: '1px solid var(--border)',
        backdropFilter: 'var(--blur)',
      }}>
        <div style={{ padding: '16px', color: 'var(--text-muted)', fontSize: '11px' }}>
          FILESYSTEM
        </div>
      </div>

      {/* Content placeholder */}
      <div style={{
        gridArea: 'content',
        background: 'rgba(0,0,0,0.3)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--text-muted)',
        fontSize: '11px',
        letterSpacing: '2px',
      }}>
        WORKSPACE
      </div>

      {/* Statusbar */}
      <div style={{
        gridArea: 'statusbar',
        background: 'var(--accent-dim)',
        borderTop: '1px solid var(--border-active)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 16px',
        fontSize: '10px',
        color: 'var(--accent)',
        letterSpacing: '1px',
      }}>
        ● READY
      </div>

    </div>
  )
}