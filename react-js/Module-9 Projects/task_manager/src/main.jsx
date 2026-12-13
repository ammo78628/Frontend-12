import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './index.css'
// user panel components
import Layout from './Layout'
import AddTask from './AddTask'
import ManageTask from './ManageTask'
import UpdateTask from './UpdateTask'
// admin panel components
import AdminLogin from './admin/AdminLogin'
import AdminLayout from './AdminLayout'
import AdminManageTask from './admin/AdminManageTask'
import AddEmployee from './admin/AddEmployee'

import './assets/admin/style.css'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
     <Routes>
        <Route path="/" element={<Layout />} />
         <Route path="/add-task" element={<AddTask />} />
         <Route path="/manage-task" element={<ManageTask />} />
         <Route path="/edit-task" element={<UpdateTask />} />
         <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin-login/dashboard" element={<AdminLayout />} />
          <Route path="/admin-login/admin-managetask" element={<AdminManageTask />} />
          <Route path="/admin-login/addemployee" element={<AddEmployee />} />
          
     </Routes> 
    </Router>

  </StrictMode>,
)
