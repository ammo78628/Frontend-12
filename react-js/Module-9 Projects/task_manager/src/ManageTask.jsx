import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import HeaderApp from './HeaderApp'
import FooterApp from './FooterApp'

const API_URL = 'http://localhost:8000/tasks'

export default function ManageTask() {
  const [data, setData] = useState([])
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')
  const navigate = useNavigate()

  useEffect(() => {
    axios.get(API_URL).then(({ data: tasks }) => setData(tasks)).catch(() => setData([]))
  }, [])

  const visibleTasks = useMemo(() => data.filter((task) => {
    const query = search.trim().toLowerCase()
    const matchesSearch = !query || [task.title, task.taskCategory, task.taskAssign, task.taskDescription]
      .some((value) => String(value || '').toLowerCase().includes(query))
    return matchesSearch && (status === 'All' || task.taskStatus === status)
  }), [data, search, status])

  const updateTaskStatus = async (task) => {
    try {
      const { data: updated } = await axios.patch(`${API_URL}/${task.id}`, { taskStatus: 'Completed' })
      setData((current) => current.map((item) => item.id === task.id ? updated : item))
    } catch {
      window.alert('Could not update this task. Check that the task server is running.')
    }
  }

  const deleteTask = async (task) => {
    if (!window.confirm(`Delete “${task.title}”?`)) return
    try {
      await axios.delete(`${API_URL}/${task.id}`)
      setData((current) => current.filter((item) => item.id !== task.id))
    } catch {
      window.alert('Could not delete this task. Check that the task server is running.')
    }
  }

  return (
    <>
      <HeaderApp />
      <main className="task-page container py-5">
        <div className="task-page-heading d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
          <div><span className="task-eyebrow">YOUR WORKSPACE</span><h1>Manage tasks</h1><p>Keep your priorities clear and your work moving.</p></div>
          <Link to="/add-task" className="btn task-primary"><i className="bi bi-plus-lg me-2" />Add a task</Link>
        </div>
        <section className="task-panel">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
            <div><h2 className="h5 mb-1">All tasks</h2><p className="text-secondary small mb-0">{visibleTasks.length} of {data.length} tasks</p></div>
            <span className="task-total"><i className="bi bi-check2-square me-2" />{data.length} total</span>
          </div>
          <div className="row g-3 mb-4">
            <div className="col-md-8"><label className="visually-hidden" htmlFor="taskSearch">Search tasks</label><div className="input-group"><span className="input-group-text"><i className="bi bi-search" /></span><input id="taskSearch" className="form-control" placeholder="Search by title, category or assignee" value={search} onChange={(event) => setSearch(event.target.value)} /></div></div>
            <div className="col-md-4"><label className="visually-hidden" htmlFor="taskStatusFilter">Filter by status</label><select id="taskStatusFilter" className="form-select" value={status} onChange={(event) => setStatus(event.target.value)}><option>All</option><option>Pending</option><option>In Progress</option><option>Completed</option></select></div>
          </div>
          {visibleTasks.length ? <div className="task-list">{visibleTasks.map((task) => <article className="task-item" key={task.id}>
            <div className="task-item-main"><div className="d-flex flex-wrap gap-2 align-items-center mb-2"><span className={`task-priority ${String(task.taskPriority || 'medium').toLowerCase()}`}>{task.taskPriority || 'Medium'} priority</span><span className={`task-status ${String(task.taskStatus || 'pending').toLowerCase().replaceAll(' ', '-')}`}>{task.taskStatus || 'Pending'}</span></div><h3>{task.title}</h3><p>{task.taskDescription || 'No description provided.'}</p><div className="task-meta"><span><i className="bi bi-folder2 me-1" />{task.taskCategory || 'Uncategorized'}</span><span><i className="bi bi-person me-1" />{task.taskAssign || 'Unassigned'}</span><span><i className="bi bi-calendar3 me-1" />{task.dueDate || 'No due date'}</span></div></div>
            <div className="task-actions"><button type="button" className="task-action-btn edit" title="Edit task" aria-label={`Edit ${task.title}`} onClick={() => navigate(`/edit-task?id=${encodeURIComponent(task.id)}`)}><i className="bi bi-pencil-square" /><span>Edit</span></button><button type="button" className="task-action-btn complete" title="Mark completed" aria-label={`Mark ${task.title} completed`} disabled={task.taskStatus === 'Completed'} onClick={() => updateTaskStatus(task)}><i className="bi bi-check2" /><span>{task.taskStatus === 'Completed' ? 'Done' : 'Complete'}</span></button><button type="button" className="task-action-btn delete" title="Delete task" aria-label={`Delete ${task.title}`} onClick={() => deleteTask(task)}><i className="bi bi-trash3" /><span>Delete</span></button></div>
          </article>)}</div> : <div className="task-empty"><i className="bi bi-inbox" /><h3>No tasks found</h3><p>{data.length ? 'Try another search or status.' : 'Add your first task to get started.'}</p>{!data.length && <Link to="/add-task" className="btn task-primary">Add a task</Link>}</div>}
        </section>
      </main>
      <FooterApp />
    </>
  )
}

