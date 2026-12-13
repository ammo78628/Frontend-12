import { Link } from 'react-router-dom'
import CountData from './CountData'

export default function HeaderApp() {
  return <nav className="navbar navbar-expand-lg task-navbar"><div className="container"><Link to="/" className="navbar-brand task-brand"><span className="task-brand-icon"><i className="bi bi-check2"/></span>Task Manager</Link><button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#taskManagerNavbar" aria-controls="taskManagerNavbar" aria-expanded="false" aria-label="Toggle navigation"><span className="navbar-toggler-icon"/></button><div className="collapse navbar-collapse" id="taskManagerNavbar"><ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2"><li className="nav-item"><Link to="/add-task" className="nav-link">Add task</Link></li><li className="nav-item"><Link to="/manage-task" className="nav-link">Manage tasks</Link></li><li className="nav-item"><Link to="/manage-task" className="nav-link task-count-link">Tasks <span><CountData/></span></Link></li></ul></div></div></nav>
}
