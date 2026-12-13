import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import SidebarApp from './SidebarApp'
import HeaderApp from './HeaderApp'

const API = 'http://localhost:8000/tasks'
const blankTask = { title: '', taskAssign: '', taskCategory: 'Work', taskPriority: 'Medium', taskStatus: 'Pending', dueDate: '', taskDescription: '' }

export default function AdminManageTask() {
  const [tasks, setTasks] = useState([])
  const [employees, setEmployees] = useState([])
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All')
  const [form, setForm] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    axios.get(API).then(({ data }) => {
      if (!active) return
      setTasks(data)
      setError('')
    }).catch(() => {
      if (active) setError('Can’t reach the task database. Start it with npm run json-server, then reload this page.')
    }).finally(() => { if (active) setLoading(false) })
    axios.get('http://localhost:8000/add-employee').then(({ data }) => { if (active) setEmployees(data) }).catch(() => { if (active) setEmployees([]) })
    return () => { active = false }
  }, [])

  const filtered = useMemo(() => tasks.filter((task) => {
    const text = [task.title, task.taskAssign, task.taskCategory].join(' ').toLowerCase()
    return text.includes(query.trim().toLowerCase()) && (status === 'All' || task.taskStatus === status)
  }), [tasks, query, status])

  const change = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  const saveTask = async (event) => {
    event.preventDefault()
    setError('')
    try {
      if (form.id) {
        const { data } = await axios.put(`${API}/${form.id}`, form)
        setTasks((current) => current.map((task) => task.id === form.id ? data : task))
      } else {
        const { data } = await axios.post(API, form)
        setTasks((current) => [data, ...current])
      }
      setForm(null)
    } catch {
      setError('Could not save the task. Check that the JSON server is running and try again.')
    }
  }

  const deleteTask = async (task) => {
    if (!window.confirm(`Delete “${task.title}”? This cannot be undone.`)) return
    setError('')
    try {
      await axios.delete(`${API}/${task.id}`)
      setTasks((current) => current.filter((item) => item.id !== task.id))
    } catch {
      setError('Could not delete the task. Check that the JSON server is running and try again.')
    }
  }

  return <div className="admin-layout admin-redesign">
    <SidebarApp />
    <div className="main-area"><HeaderApp />
      <main className="content-area">
        <div className="page-heading d-flex flex-wrap justify-content-between align-items-end gap-3">
          <div><span className="eyebrow">TEAM WORKSPACE</span><h1>Manage tasks</h1><p>Review assignments and keep the team moving forward.</p></div>
          <button type="button" className="btn btn-primary admin-add-button" onClick={() => { setError(''); setForm({ ...blankTask }) }}><i className="bi bi-plus-lg me-2" />Add task</button>
        </div>
        {error && <div className="alert alert-danger" role="alert">{error}</div>}
        {form && <section className="panel-card admin-task-editor mb-4"><div className="panel-heading"><div><h5>{form.id ? 'Edit task' : 'Create a task'}</h5><p>Enter the details below and save your changes.</p></div><button type="button" className="btn-close" aria-label="Close form" onClick={() => setForm(null)} /></div><form onSubmit={saveTask}><div className="row g-3"><div className="col-md-6"><label className="form-label" htmlFor="admin-title">Task title</label><input id="admin-title" name="title" className="form-control" value={form.title} onChange={change} required /></div><div className="col-md-6"><label className="form-label" htmlFor="admin-assignee">Assign to</label><select id="admin-assignee" name="taskAssign" className="form-select" value={form.taskAssign} onChange={change}><option value="">Unassigned</option>{employees.map((employee) => <option key={employee.id} value={employee.empname}>{employee.empname}</option>)}</select></div><div className="col-md-3"><label className="form-label" htmlFor="admin-category">Category</label><select id="admin-category" name="taskCategory" className="form-select" value={form.taskCategory} onChange={change}><option>Work</option><option>Personal</option><option>Urgent</option><option>Meeting</option></select></div><div className="col-md-3"><label className="form-label" htmlFor="admin-priority">Priority</label><select id="admin-priority" name="taskPriority" className="form-select" value={form.taskPriority} onChange={change}><option>High</option><option>Medium</option><option>Low</option></select></div><div className="col-md-3"><label className="form-label" htmlFor="admin-status">Status</label><select id="admin-status" name="taskStatus" className="form-select" value={form.taskStatus} onChange={change}><option>Pending</option><option>In Progress</option><option>Completed</option></select></div><div className="col-md-3"><label className="form-label" htmlFor="admin-due">Due date</label><input id="admin-due" name="dueDate" type="date" className="form-control" value={form.dueDate} onChange={change} required /></div><div className="col-12"><label className="form-label" htmlFor="admin-description">Description</label><textarea id="admin-description" name="taskDescription" className="form-control" rows="2" value={form.taskDescription} onChange={change} /></div><div className="col-12 d-flex gap-2"><button className="btn btn-primary" type="submit">{form.id ? 'Save changes' : 'Create task'}</button><button className="btn btn-light" type="button" onClick={() => setForm(null)}>Cancel</button></div></div></form></section>}
        <section className="panel-card admin-filter-card mb-4"><div className="row g-3 align-items-center"><div className="col-md-6"><div className="search-box"><i className="bi bi-search" /><input className="form-control" placeholder="Search tasks or assignees…" aria-label="Search tasks" value={query} onChange={(event) => setQuery(event.target.value)} /></div></div><div className="col-md-3"><select className="form-select" aria-label="Filter tasks by status" value={status} onChange={(event) => setStatus(event.target.value)}><option>All</option><option>Pending</option><option>In Progress</option><option>Completed</option></select></div><div className="col-md-3 text-md-end"><span className="admin-result-count">Showing {filtered.length} of {tasks.length}</span></div></div></section>
        <section className="panel-card admin-task-table"><div className="panel-heading"><div><span className="admin-section-mark"><i className="bi bi-kanban-fill" /></span><div className="admin-section-title"><h5>All tasks</h5><p>Update, review or remove a task.</p></div></div><span className="admin-task-count">{tasks.length} tasks</span></div><div className="table-responsive"><table className="table align-middle admin-table"><thead><tr><th>Task</th><th>Assignee</th><th>Priority</th><th>Status</th><th>Due date</th><th className="text-end">Actions</th></tr></thead><tbody>{loading ? <tr><td colSpan="6" className="text-center py-5">Loading tasks…</td></tr> : filtered.length ? filtered.map((task) => <tr key={task.id}><td><strong>{task.title}</strong><small>{task.taskCategory || 'Uncategorized'}</small></td><td>{task.taskAssign || 'Unassigned'}</td><td><span className={`priority ${String(task.taskPriority || 'medium').toLowerCase()}`}>{task.taskPriority || 'Medium'}</span></td><td><span className={`status ${task.taskStatus === 'In Progress' ? 'progress' : String(task.taskStatus || 'pending').toLowerCase()}`}>{task.taskStatus || 'Pending'}</span></td><td>{task.dueDate || '—'}</td><td><div className="admin-row-actions"><button type="button" className="admin-icon-button edit" title="Edit task" aria-label={`Edit ${task.title}`} onClick={() => { setError(''); setForm({ ...blankTask, ...task }) }}><i className="bi bi-pencil-square" /></button><button type="button" className="admin-icon-button delete" title="Delete task" aria-label={`Delete ${task.title}`} onClick={() => deleteTask(task)}><i className="bi bi-trash3" /></button></div></td></tr>) : <tr><td colSpan="6" className="admin-empty"><i className="bi bi-inbox"/><strong>No tasks found</strong><span>{tasks.length ? 'Try another search or status.' : 'Use Add task to create the first task.'}</span></td></tr>}</tbody></table></div></section>
      </main>
      <footer className="admin-footer"><span>© 2026 <strong>Task Manager</strong></span><span>Team workspace</span></footer>
    </div>
    <div className="sidebar-backdrop" id="sidebarBackdrop" />
  </div>
}


