import { Suspense } from 'react';
import { Outlet } from 'react-router-dom'
import './App.css'
import Navbar from './Component/Navbar/nav'
import { Footer } from './Component/Footer/footer'

function App() {
 
  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-[var(--primary)] font-bold tracking-widest uppercase">Loading...</div>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}

export default App
