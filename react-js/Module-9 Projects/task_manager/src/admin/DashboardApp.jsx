import React from 'react'
import AdminCountData from './AdminCountData'
import { Link } from 'react-router-dom'
export default function DashboardApp() {
  return (
 <>
  <main className="content-area">
    <div className="page-heading d-flex flex-wrap justify-content-between align-items-center gap-3">
      <div>
        <span className="eyebrow">OVERVIEW</span>
        <h1>Dashboard</h1>
        <p>Welcome back! Here's what's happening with your workspace.</p>
      </div>
      <a href="tasks.html#add-task" className="btn btn-primary">
        <i className="bi bi-plus-lg me-2" />
        Add New Task
      </a>
    </div>
    <div className="row g-3 mb-4">
      <div className="col-sm-6 col-xl-3">
        <div className="stat-card text-decoration-none list-unstyled">
         <Link to="/admin-login/admin-managetask" className='text-decoration-none'>
          <div className="stat-top">
            <span>Total Tasks</span>
            <span className="stat-icon">
              <i className="bi bi-clipboard-check" />
            </span>
          </div>
          <div className="stat-value" id="totalTasks">
            <AdminCountData />
          </div>
          </Link>
          <div className="stat-note">
            <span className="text-success">
              <i className="bi bi-arrow-up-right" /> 12%
            </span>{" "}
            vs last month
          </div>
        </div>
      </div>
      <div className="col-sm-6 col-xl-3">
        <div className="stat-card">
          <div className="stat-top">
            <span>In Progress</span>
            <span className="stat-icon purple">
              <i className="bi bi-hourglass-split" />
            </span>
          </div>
          <div className="stat-value">04</div>
          <div className="stat-note">Tasks currently active</div>
        </div>
      </div>
      <div className="col-sm-6 col-xl-3">
        <div className="stat-card">
          <div className="stat-top">
            <span>Completed</span>
            <span className="stat-icon green">
              <i className="bi bi-check2-circle" />
            </span>
          </div>
          <div className="stat-value">05</div>
          <div className="stat-note">
            <span className="text-success">+8.4%</span> completion rate
          </div>
        </div>
      </div>
      <div className="col-sm-6 col-xl-3">
        <div className="stat-card">
          <div className="stat-top">
            <span>Pending Feedback</span>
            <span className="stat-icon orange">
              <i className="bi bi-chat-dots" />
            </span>
          </div>
          <div className="stat-value">08</div>
          <div className="stat-note">Needs your attention</div>
        </div>
      </div>
    </div>
    <div className="row g-4">
      <div className="col-xl-8">
        <div className="panel-card h-100">
          <div className="panel-heading">
            <div>
              <h5>Task Overview</h5>
              <p>Current task status summary</p>
            </div>
            <span className="soft-badge">This month</span>
          </div>
          <div className="overview-chart">
            <div className="chart-y-labels">
              <span>100</span>
              <span>75</span>
              <span>50</span>
              <span>25</span>
              <span>0</span>
            </div>
            <div className="chart-area">
              <div className="chart-grid">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
              <div className="bar-group">
                <div className="bar-col">
                  <div className="bar bar-one" style={{ height: "68%" }} />
                  <small>Mon</small>
                </div>
                <div className="bar-col">
                  <div className="bar bar-two" style={{ height: "48%" }} />
                  <small>Tue</small>
                </div>
                <div className="bar-col">
                  <div className="bar bar-three" style={{ height: "82%" }} />
                  <small>Wed</small>
                </div>
                <div className="bar-col">
                  <div className="bar bar-one" style={{ height: "58%" }} />
                  <small>Thu</small>
                </div>
                <div className="bar-col">
                  <div className="bar bar-two" style={{ height: "92%" }} />
                  <small>Fri</small>
                </div>
                <div className="bar-col">
                  <div className="bar bar-three" style={{ height: "70%" }} />
                  <small>Sat</small>
                </div>
                <div className="bar-col">
                  <div className="bar bar-one" style={{ height: "78%" }} />
                  <small>Sun</small>
                </div>
              </div>
            </div>
          </div>
          <div className="chart-legend">
            <span>
              <i className="legend-dot lime" /> Completed
            </span>
            <span>
              <i className="legend-dot blue" /> In progress
            </span>
            <span>
              <i className="legend-dot gray" /> Pending
            </span>
          </div>
        </div>
      </div>
      <div className="col-xl-4">
        <div className="panel-card h-100">
          <div className="panel-heading">
            <div>
              <h5>Task Status</h5>
              <p>Distribution of all tasks</p>
            </div>
            <i className="bi bi-three-dots" />
          </div>
          <div className="donut-wrap">
            <div className="donut">
              <div>
                <strong>10</strong>
                <small>Total</small>
              </div>
            </div>
          </div>
          <div className="status-list">
            <div>
              <span>
                <i className="legend-dot lime" /> Completed
              </span>
              <strong>50%</strong>
            </div>
            <div>
              <span>
                <i className="legend-dot blue" /> In Progress
              </span>
              <strong>30%</strong>
            </div>
            <div>
              <span>
                <i className="legend-dot gray" /> Pending
              </span>
              <strong>20%</strong>
            </div>
          </div>
        </div>
      </div>
      <div className="col-12">
        <div className="panel-card">
          <div className="panel-heading">
            <div>
              <h5>Recent Tasks</h5>
              <p>Latest updates from your task list</p>
            </div>
            <a href="tasks.html" className="text-link">
              View all <i className="bi bi-arrow-right" />
            </a>
          </div>
          <div className="table-responsive">
            <table className="table align-middle admin-table">
              <thead>
                <tr>
                  <th>Task</th>
                  <th>Assigned To</th>
                  <th>Due Date</th>
                  <th>Priority</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Update landing page design</strong>
                    <small>Website redesign</small>
                  </td>
                  <td>Priya Sharma</td>
                  <td>12 Dec 2026</td>
                  <td>
                    <span className="priority high">High</span>
                  </td>
                  <td>
                    <span className="status progress">In Progress</span>
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Prepare monthly report</strong>
                    <small>Business operations</small>
                  </td>
                  <td>Rahul Patel</td>
                  <td>14 Dec 2026</td>
                  <td>
                    <span className="priority medium">Medium</span>
                  </td>
                  <td>
                    <span className="status completed">Completed</span>
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Review customer feedback</strong>
                    <small>Customer experience</small>
                  </td>
                  <td>Neha Shah</td>
                  <td>16 Dec 2026</td>
                  <td>
                    <span className="priority low">Low</span>
                  </td>
                  <td>
                    <span className="status pending">Pending</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </main>
  <footer className="admin-footer">
    <span>
      © 2026 <strong>Task Manager.</strong> All rights reserved.
    </span>
    <span>Built with Bootstrap 5.3.9</span>
  </footer>
</>

  )
}
