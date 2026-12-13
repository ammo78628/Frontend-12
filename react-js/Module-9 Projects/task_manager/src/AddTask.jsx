import { useEffect, useRef, useState } from 'react'
import HeaderApp from './HeaderApp'
import FooterApp from './FooterApp'
import axios from 'axios'
import { ToastContainer, toast, Bounce } from 'react-toastify'

export default function AddTask() {
  const [employees, setEmployees] = useState([])
  const [error, setError] = useState('')
  const title = useRef(null)
  const taskCategory = useRef(null)
  const taskPriority = useRef(null)
  const dueDate = useRef(null)
  const taskAssign = useRef(null)
  const taskStatus = useRef(null)
  const taskDescription = useRef(null)

  useEffect(() => {
    axios.get('http://localhost:8000/add-employee').then(({ data }) => setEmployees(data)).catch(() => setEmployees([]))
  }, [])

  const addTask = async (event) => {
    event.preventDefault()
    setError('')
    const form = event.currentTarget
    const insertData = {
      title: title.current.value,
      taskCategory: taskCategory.current.value,
      taskPriority: taskPriority.current.value,
      dueDate: dueDate.current.value,
      taskAssign: taskAssign.current.value,
      taskStatus: taskStatus.current.value,
      taskDescription: taskDescription.current.value,
    }
    try {
      await axios.post('http://localhost:8000/tasks', insertData)
      toast.success('Task added successfully.', { transition: Bounce })
      form.reset()
    } catch {
      setError('Could not save the task. Check that the task server is running, then try again.')
    }
  }

  return <><HeaderApp /><main className="task-page task-form-layout container py-5">
    <aside className="task-form-aside"><div className="form-aside-orb" /><span className="task-eyebrow">A GOOD PLAN STARTS HERE</span><h1>Get it out of your head and onto your list.</h1><p>Give the task a clear name, choose a priority, and set a date that works for you.</p><div className="form-aside-note"><span className="form-aside-icon"><i className="bi bi-lightbulb" /></span><span><strong>Keep it simple</strong><small>One clear next step is enough to get moving.</small></span></div><div className="form-aside-steps"><div><span>01</span><strong>Name the task</strong></div><div><span>02</span><strong>Set a due date</strong></div><div><span>03</span><strong>Make progress</strong></div></div></aside>
    <section className="task-panel task-form-panel"><div className="form-panel-heading"><span className="form-panel-icon"><i className="bi bi-pencil-square" /></span><div><span className="task-eyebrow">NEW TASK</span><h2>Create a task</h2><p>Fill in the details below.</p></div></div><ToastContainer position="top-right" autoClose={4000} theme="light" />{error && <div className="alert alert-danger" role="alert">{error}</div>}<form onSubmit={addTask}>
      <div className="mb-3"><label htmlFor="taskTitle" className="form-label">Task title <span className="text-danger">*</span></label><input type="text" ref={title} className="form-control" id="taskTitle" placeholder="e.g. Prepare project update" required /></div>
      <div className="row g-3 mb-3"><div className="col-sm-6"><label htmlFor="taskCategory" className="form-label">Category</label><select className="form-select" ref={taskCategory} id="taskCategory" defaultValue="Work"><option>Work</option><option>Personal</option><option>Urgent</option><option>Meeting</option></select></div><div className="col-sm-6"><label htmlFor="taskPriority" className="form-label">Priority</label><select className="form-select" ref={taskPriority} id="taskPriority" defaultValue="Medium"><option>High</option><option>Medium</option><option>Low</option></select></div></div>
      <div className="row g-3 mb-3"><div className="col-sm-6"><label htmlFor="taskAssign" className="form-label">Assign to</label><select className="form-select" ref={taskAssign} id="taskAssign" defaultValue=""><option value="">Unassigned</option>{employees.map((employee) => <option key={employee.id} value={employee.empname}>{employee.empname}</option>)}</select></div><div className="col-sm-6"><label htmlFor="taskDueDate" className="form-label">Due date <span className="text-danger">*</span></label><input type="date" ref={dueDate} className="form-control" id="taskDueDate" required /></div></div>
      <div className="mb-3"><label htmlFor="taskStatus" className="form-label">Status</label><select className="form-select" ref={taskStatus} id="taskStatus" defaultValue="Pending"><option>Pending</option><option>In Progress</option><option>Completed</option></select></div>
      <div className="mb-4"><label htmlFor="taskDescription" className="form-label">Description</label><textarea className="form-control" id="taskDescription" ref={taskDescription} rows="4" placeholder="Add any helpful notes…" /></div>
      <div className="form-actions"><button type="submit" className="btn task-primary"><i className="bi bi-check2-circle me-2" />Save task</button><button type="reset" className="btn task-clear-button">Clear form</button></div>
    </form></section>
  </main><FooterApp /></>
}
