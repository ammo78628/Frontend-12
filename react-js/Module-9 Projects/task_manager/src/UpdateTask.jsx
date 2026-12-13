import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import axios from 'axios'
import HeaderApp from './HeaderApp'
import FooterApp from './FooterApp'

const API_URL = 'http://localhost:8000/tasks'
const emptyTask = { title: '', taskCategory: 'Work', taskPriority: 'Medium', dueDate: '', taskAssign: '', taskStatus: 'Pending', taskDescription: '' }

export default function UpdateTask() {
  const [params] = useSearchParams()
  const id = params.get('id')
  const navigate = useNavigate()
  const [task, setTask] = useState(emptyTask)
  const [employees, setEmployees] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(Boolean(id))

  useEffect(() => {
    axios.get('http://localhost:8000/add-employee').then(({ data }) => setEmployees(data)).catch(() => setEmployees([]))
    if (!id) return
    axios.get(`${API_URL}/${id}`).then(({ data }) => setTask({ ...emptyTask, ...data })).catch(() => setError('This task could not be found.')).finally(() => setLoading(false))
  }, [id])

  const handleChange = (event) => setTask((current) => ({ ...current, [event.target.name]: event.target.value }))
  const saveTask = async (event) => {
    event.preventDefault()
    setError('')
    try {
      if (id) await axios.put(`${API_URL}/${id}`, task)
      else await axios.post(API_URL, task)
      navigate('/manage-task')
    } catch {
      setError('Could not save the task. Check that the task server is running, then try again.')
    }
  }

  return <><HeaderApp /><main className="task-page task-form-layout container py-5">
    <aside className="task-form-aside"><div className="form-aside-orb" /><span className="task-eyebrow">KEEP THINGS MOVING</span><h1>A small update can make the next step clearer.</h1><p>Adjust the owner, due date, or status as your plans change.</p><div className="form-aside-note"><span className="form-aside-icon"><i className="bi bi-arrow-repeat" /></span><span><strong>Plans can change</strong><small>Save your updates to keep everyone on the same page.</small></span></div><Link to="/manage-task" className="form-aside-back"><i className="bi bi-arrow-left me-2" />Back to all tasks</Link></aside>
    <section className="task-panel task-form-panel"><div className="form-panel-heading"><span className="form-panel-icon"><i className="bi bi-sliders" /></span><div><span className="task-eyebrow">TASK DETAILS</span><h2>{id ? 'Update task' : 'Create a task'}</h2><p>{id ? 'Make changes and save when you’re ready.' : 'Fill in the details below.'}</p></div></div>{loading ? <p className="mb-0">Loading task…</p> : <form onSubmit={saveTask}>
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      <div className="mb-3"><label className="form-label" htmlFor="taskTitle">Task title <span className="text-danger">*</span></label><input className="form-control" id="taskTitle" name="title" value={task.title} onChange={handleChange} placeholder="e.g. Prepare project update" required /></div>
      <div className="row g-3 mb-3"><div className="col-sm-6"><label className="form-label" htmlFor="taskCategory">Category</label><select className="form-select" id="taskCategory" name="taskCategory" value={task.taskCategory} onChange={handleChange}><option>Work</option><option>Personal</option><option>Urgent</option><option>Meeting</option></select></div><div className="col-sm-6"><label className="form-label" htmlFor="taskPriority">Priority</label><select className="form-select" id="taskPriority" name="taskPriority" value={task.taskPriority} onChange={handleChange}><option>High</option><option>Medium</option><option>Low</option></select></div></div>
      <div className="row g-3 mb-3"><div className="col-sm-6"><label className="form-label" htmlFor="taskAssign">Assign to</label><select className="form-select" id="taskAssign" name="taskAssign" value={task.taskAssign} onChange={handleChange}><option value="">Unassigned</option>{employees.map((employee) => <option key={employee.id} value={employee.empname}>{employee.empname}</option>)}</select></div><div className="col-sm-6"><label className="form-label" htmlFor="taskDueDate">Due date <span className="text-danger">*</span></label><input className="form-control" id="taskDueDate" name="dueDate" type="date" value={task.dueDate} onChange={handleChange} required /></div></div>
      <div className="mb-3"><label className="form-label" htmlFor="taskStatus">Status</label><select className="form-select" id="taskStatus" name="taskStatus" value={task.taskStatus} onChange={handleChange}><option>Pending</option><option>In Progress</option><option>Completed</option></select></div>
      <div className="mb-4"><label className="form-label" htmlFor="taskDescription">Description</label><textarea className="form-control" id="taskDescription" name="taskDescription" rows="4" value={task.taskDescription} onChange={handleChange} placeholder="Add any helpful notes…" /></div>
      <div className="form-actions"><button className="btn task-primary" type="submit"><i className="bi bi-check2-circle me-2" />{id ? 'Save changes' : 'Create task'}</button><Link className="btn task-clear-button" to="/manage-task">Cancel</Link></div>
    </form>}</section>
  </main><FooterApp /></>
}
