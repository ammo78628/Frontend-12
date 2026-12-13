import { useEffect, useState } from 'react'
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify'
import SidebarApp from './SidebarApp'
import HeaderApp from './HeaderApp'

const EMPLOYEE_API = 'http://localhost:8000/add-employee'
const emptyEmployee = { empname: '', empage: '', empmobile: '', empsalary: '', empaddress: '' }

export default function AddEmployee() {
  const [employees, setEmployees] = useState([])
  const [employee, setEmployee] = useState(emptyEmployee)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    axios.get(EMPLOYEE_API).then(({ data }) => {
      if (active) setEmployees(data)
    }).catch(() => {
      if (active) setError('Could not load employees. Start the JSON server and reload this page.')
    }).finally(() => {
      if (active) setLoading(false)
    })
    return () => { active = false }
  }, [])

  const changeField = (event) => setEmployee((current) => ({ ...current, [event.target.name]: event.target.value }))
  const resetForm = () => {
    setEmployee(emptyEmployee)
    setEditingId(null)
    setError('')
  }

  const saveEmployee = async (event) => {
    event.preventDefault()
    setSaving(true)
    setError('')
    try {
      if (editingId) {
        const { data } = await axios.put(`${EMPLOYEE_API}/${editingId}`, employee)
        setEmployees((current) => current.map((item) => item.id === editingId ? data : item))
        toast.success('Employee details updated.')
      } else {
        const { data } = await axios.post(EMPLOYEE_API, employee)
        setEmployees((current) => [...current, data])
        toast.success('Employee added.')
      }
      resetForm()
    } catch {
      setError('Could not save employee details. Check that the JSON server is running, then try again.')
    } finally {
      setSaving(false)
    }
  }

  const editEmployee = (item) => {
    setEmployee({ empname: item.empname || '', empage: item.empage || '', empmobile: item.empmobile || '', empsalary: item.empsalary || '', empaddress: item.empaddress || '' })
    setEditingId(item.id)
    setError('')
    document.getElementById('employee-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const deleteEmployee = async (item) => {
    if (!window.confirm(`Delete ${item.empname} from the employee list?`)) return
    setError('')
    try {
      await axios.delete(`${EMPLOYEE_API}/${item.id}`)
      setEmployees((current) => current.filter((employeeItem) => employeeItem.id !== item.id))
      if (editingId === item.id) resetForm()
      toast.success('Employee deleted.')
    } catch {
      setError('Could not delete employee. Check that the JSON server is running, then try again.')
    }
  }

  return <div className="admin-layout admin-redesign"><SidebarApp /><div className="main-area"><HeaderApp /><main className="content-area">
    <div className="page-heading d-flex flex-wrap justify-content-between align-items-end gap-3"><div><span className="eyebrow">TEAM WORKSPACE</span><h1>Employees</h1><p>Add and maintain the people available for task assignments.</p></div><span className="admin-task-count">{employees.length} team {employees.length === 1 ? 'member' : 'members'}</span></div>
    <ToastContainer position="top-right" autoClose={3500} theme="light" />
    {error && <div className="alert alert-danger" role="alert">{error}</div>}
    <section className="panel-card employee-editor mb-4" id="employee-form"><div className="panel-heading"><div><span className="admin-section-mark"><i className={`bi ${editingId ? 'bi-person-gear' : 'bi-person-plus-fill'}`} /></span><div className="admin-section-title"><h5>{editingId ? 'Edit employee' : 'Add an employee'}</h5><p>{editingId ? 'Update the employee details and save your changes.' : 'Enter the details for a new team member.'}</p></div></div>{editingId && <button type="button" className="employee-cancel" onClick={resetForm}>Cancel edit</button>}</div>
      <form onSubmit={saveEmployee}><div className="row g-3"><div className="col-md-6"><label className="form-label" htmlFor="employeeName">Employee name</label><input className="form-control" id="employeeName" name="empname" value={employee.empname} onChange={changeField} placeholder="e.g. Alex Morgan" required /></div><div className="col-md-6"><label className="form-label" htmlFor="employeeAge">Age</label><input className="form-control" id="employeeAge" name="empage" type="number" min="18" value={employee.empage} onChange={changeField} placeholder="18 or older" required /></div><div className="col-md-6"><label className="form-label" htmlFor="employeeSalary">Salary</label><input className="form-control" id="employeeSalary" name="empsalary" type="number" min="0" value={employee.empsalary} onChange={changeField} placeholder="Monthly salary" required /></div><div className="col-md-6"><label className="form-label" htmlFor="employeeMobile">Mobile number</label><input className="form-control" id="employeeMobile" name="empmobile" type="tel" pattern="[0-9]{10}" maxLength="10" value={employee.empmobile} onChange={changeField} placeholder="10 digit number" required /></div><div className="col-12"><label className="form-label" htmlFor="employeeAddress">Address</label><textarea className="form-control" id="employeeAddress" name="empaddress" rows="2" value={employee.empaddress} onChange={changeField} placeholder="Employee address" required /></div><div className="col-12 d-flex gap-2"><button type="submit" className="btn btn-primary" disabled={saving}><i className={`bi ${saving ? 'bi-hourglass-split' : editingId ? 'bi-check2' : 'bi-person-plus'} me-2`} />{saving ? 'Saving…' : editingId ? 'Save changes' : 'Add employee'}</button>{!editingId && <button type="reset" className="btn btn-light employee-reset" onClick={resetForm}>Clear form</button>}</div></div></form>
    </section>
    <section className="panel-card employee-table-panel"><div className="panel-heading"><div><span className="admin-section-mark"><i className="bi bi-people-fill" /></span><div className="admin-section-title"><h5>Team members</h5><p>Edit details or remove an employee from assignments.</p></div></div><span className="admin-task-count">{employees.length} total</span></div><div className="table-responsive"><table className="table align-middle admin-table"><thead><tr><th>#</th><th>Employee</th><th>Age</th><th>Salary</th><th>Mobile</th><th>Address</th><th className="text-end">Actions</th></tr></thead><tbody>{loading ? <tr><td colSpan="7" className="text-center py-5">Loading team members…</td></tr> : employees.length ? employees.map((item, index) => <tr key={item.id}><td>{index + 1}</td><td><strong>{item.empname}</strong><small>Team member</small></td><td>{item.empage}</td><td>₹{item.empsalary}</td><td>{item.empmobile}</td><td className="employee-address">{item.empaddress}</td><td><div className="admin-row-actions"><button type="button" className="admin-icon-button edit" title="Edit employee" aria-label={`Edit ${item.empname}`} onClick={() => editEmployee(item)}><i className="bi bi-pencil-square" /><span>Edit</span></button><button type="button" className="admin-icon-button delete" title="Delete employee" aria-label={`Delete ${item.empname}`} onClick={() => deleteEmployee(item)}><i className="bi bi-trash3" /><span>Delete</span></button></div></td></tr>) : <tr><td colSpan="7" className="admin-empty"><i className="bi bi-people"/><strong>No employees yet</strong><span>Add a team member with the form above.</span></td></tr>}</tbody></table></div></section>
  </main><footer className="admin-footer"><span>© 2026 <strong>Task Manager</strong></span><span>Team workspace</span></footer></div><div className="sidebar-backdrop" id="sidebarBackdrop" /></div>
}
