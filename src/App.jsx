
// @ts-nocheck
// import { Route  } from 'react-router-dom';  120
import React from 'react'
import {Route, createBrowserRouter, createRoutesFromElements, RouterProvider} from 'react-router-dom'
import HomePage from './pages/HomePage'
import MainLayout from './layout/MainLayout'
import JobsPage from './pages/JobsPage'
import NotFoundPage from './pages/NotFoundPage'
import JobPage from './pages/JobPage'
import AddJobPage from './pages/AddJobPage'

const App = () => {
  // Add New Job
  const addJob = async (newJob) => {
    // console.log(newJob);
    const res = await fetch('/api/jobs/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newJob)
    })
    return;
  }

  // Delete Job
  const deleteJob = async (id) => {
    const res = await fetch(`/api/jobs/${id}`, {
      method: 'DELETE'
    })
    return
  }
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={ <MainLayout /> }>
  
        <Route index element={<HomePage />} />
        <Route path="/jobs" element={<JobsPage />} />
        {/* <Route path="/jobs/:id" element={<JobPage />} /> */}
        <Route path="/add-job" element={<AddJobPage addJobSubmit={addJob}/>} />
        <Route path="/jobs/:id" element={<JobPage deleteJob={ deleteJob } />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    )
  )
  return <RouterProvider router={ router } />;
  
}

export default App