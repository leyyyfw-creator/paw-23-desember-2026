import { Outlet } from 'react-router'

import Footer from '../components/Footer'
import Navbar from '../components/Navbar'

function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default PublicLayout
