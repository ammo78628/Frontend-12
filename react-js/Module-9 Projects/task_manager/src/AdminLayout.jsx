import React from 'react'
import SidebarApp from './admin/SidebarApp'
import HeaderApp from './admin/HeaderApp'
import DashboardApp from './admin/DashboardApp'
export default function AdminLayout() {
  return (
    
    <>
  <div className="admin-layout">
    {/* sidebar here */}
    <SidebarApp />
    <div className="main-area">
     {/* header here */}
     <HeaderApp />
     {/* dashboard */}
     <DashboardApp />
     
    </div>
    </div>
  <div className="sidebar-backdrop" id="sidebarBackdrop" />

</>

  )
}
