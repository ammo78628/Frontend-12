import { Link } from 'react-router-dom'

export default function FooterApp() {
  return <footer className="task-footer"><div className="container"><div className="row align-items-start"><div className="col-md-7"><Link to="/" className="task-footer-brand"><i className="bi bi-check2-square"/>Task Manager</Link><p>A clear place to collect your tasks, set priorities, and keep the day moving.</p></div><nav className="col-md-5 task-footer-nav" aria-label="Footer navigation"><Link to="/add-task">Add task</Link><Link to="/manage-task">Manage tasks</Link></nav></div><div className="task-footer-bottom">© 2026 Task Manager</div></div></footer>
}
