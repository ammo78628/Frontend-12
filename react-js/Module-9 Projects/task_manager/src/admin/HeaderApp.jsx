import React from 'react'
import { useLocation } from 'react-router-dom'

export default function HeaderApp() {
  const location = useLocation()
  const pageTitle = location.pathname.includes('admin-managetask') ? 'Manage Tasks' : location.pathname.includes('addemployee') ? 'Team Members' : 'Dashboard'
  const toggleSidebar = () => {
    document.getElementById('sidebar')?.classList.toggle('show')
    document.getElementById('sidebarBackdrop')?.classList.toggle('show')
  }
  return <header className="topbar"><button className="btn sidebar-toggle" id="sidebarToggle" type="button" aria-label="Toggle navigation" onClick={toggleSidebar}><i className="bi bi-list" /></button><div className="topbar-title">{pageTitle}</div><div className="topbar-actions"><span className="admin-topbar-label"><i className="bi bi-shield-check me-2" />Admin workspace</span><div className="admin-profile"><div className="avatar">A</div><div className="d-none d-sm-block"><strong>Admin</strong><small>Workspace manager</small></div></div></div></header>
}
