import React from 'react'
import{BrowserRouter as Router,Routes,Route,Link} from 'react-router-dom'

import Home from './components/Home'
import dasboard from './components/dashboard'
import Addproduct from './components/Addproduct'
const App = () => {
  return (
    <>
    <Router>
      <nav className='bg-gray-800 shadow-1g'>

      



        <div className='max-w-7xl mx-auto px-4 sm:px-6 1g:px-8'>
        <ul className='flex gap-4 -x-6 py-4'>
          <li>
            <Link to ="/"className='text-white hover:text-gray-300'>Home</Link>
          </li>
          <li>
            <Link to ="/dashboard"className='text-white hover:text-gray-300'>dashbord</Link>
          </li>

          <li>
            <Link to ="/addproduct"className='text-white hover:text-gray-300'>Add product</Link>
          </li>
        </ul>

        </div>
   

      </nav>
      <Routes>
        <Route path='/' element ={<Home />} />
      
          <Route path='/dashboard' element ={<dashboard />} />
         <Route path='/addproduct' element ={<Addproduct />}/>
      </Routes>
    </Router>
    
    </>
    
  )
}

export default App
