import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import toast, {Toaster} from 'react-hot-toast'


const MainLayout = () => {
  return (
      <>
          <Navbar />
          <Toaster />
        <Outlet />
      </>
  )
}

export default MainLayout