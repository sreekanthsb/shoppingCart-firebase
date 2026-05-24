import React from 'react'
import { Outlet } from 'react-router-dom'

function Admin({children}) {
  return (
    <div>
      Admin
      <main>
        <Outlet />   
      </main>
    </div>
  )
}

export default Admin