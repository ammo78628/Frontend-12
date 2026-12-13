import { Link } from 'react-router-dom'
import AdminCountData from './AdminCountData'

export default function SidebarApp() {
  return <aside className="sidebar" id="sidebar">
    <Link className="brand sidebar-brand" to="/admin-login/dashboard"><span className="brand-mark"><i className="bi bi-check2-square" /></span><span>Task Manager</span></Link>
    <div className="sidebar-caption">MAIN MENU</div>
    <nav className="nav flex-column">
      <Link to="/admin-login/dashboard" className="nav-link"><i className="bi bi-grid-1x2" />Dashboard</Link>
      <Link to="/admin-login/addemployee" className="nav-link"><i className="bi bi-person-plus" />Add Employee</Link>
      <Link to="/admin-login/admin-managetask" className="nav-link"><i className="bi bi-list-check" />Manage Tasks<span className="nav-count" id="taskNavCount"><AdminCountData /></span></Link>
    </nav>
    <div className="sidebar-bottom"><div className="support-card"><i className="bi bi-headset" /><strong>Need help?</strong><small>Contact our support team.</small><a href="mailto:support@taskmanagerapp.com">Get support <i className="bi bi-arrow-up-right" /></a></div><Link className="nav-link logout-link" to="/admin-login"><i className="bi bi-box-arrow-left" />Back to login</Link></div>
  </aside>
}
