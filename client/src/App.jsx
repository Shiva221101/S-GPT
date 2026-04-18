import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import { Route, Routes, useLocation } from 'react-router-dom'
import ChatBox from './components/ChatBox'
import Credits from './pages/Credits'
import Community from './pages/Community'
import Login from './pages/Login'
import { assets } from './assets/assets'
import './assets/prism.css'
import Loading from './pages/Loading'
import { useAppContext } from './context/AppContext'
import About from './pages/About'
import Navbar from './components/Navbar'


const App = () => {

  const {user}=useAppContext()

  const[isMenuOpen, setIsMenuOpen] = useState(false)
  const {pathname}=useLocation()
  if(pathname === '/loading') return <Loading/>

  return (
    <>

    {user && <Navbar setIsMenuOpen={setIsMenuOpen} />}

    {! isMenuOpen && <img src={assets.menu_icon}className='absoulute top-3 w-8 h-8 cursor-pointer md:hidden not-dark:invert' onClick={()=>setIsMenuOpen(true)}/>}

    {user ? (
      <div className='dark:bg-gradient-to-b dark:from-[#242124] dark:to-[#000000] dark:text-white'>
        <div className='flex h-screen w-screen pt-16'>
          < Sidebar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen}/>
          <Routes>
            <Route path='/chatbox' element={<ChatBox/>}/>
            <Route path='/credits' element={<Credits/>}/>
            <Route path='/community' element={<Community/>}/>
            <Route path="/login" element={<Login />} />
            <Route path="/about" element={<About />} />
            
          </Routes>
        </div>
      </div>
    ) :(
      <div className='bg-gradient-to-b from-[#242124] to-[#000000] flex items-center justify-center h-screen w-screen'>
      <Login/>
      </div>
    )}
      

    </>
  )
}

export default App