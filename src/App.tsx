import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/homepage'
import AboutUs from './pages/aboutuspage'
import Home1 from './pages/Home1'
import Service from './components/Service'
import Portfolio from './pages/Portfolio'
import Testimonials from './components/Testimonials'
import TodoList from './components/TodoList'
function App() {
  // const [count, setCount] = useState(10) [variable,function]

  return (
    <>
      
      {/* <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <button onClick={() =>setCount((count)=> count-1)}>
           count is {count}
        </button>
        <button onClick={() => setCount((count)=> 0)}>
          count {count}
        </button>
       
      </div> */}

      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/about' element={<AboutUs/>} />
          <Route path='/Home'element={<Home/>}/>
          <Route path='/Home1' element={<Home1/>}/>
          <Route path='/Service' element={<Service/>}/>
          <Route path='/Portfolio' element={<Portfolio/>}/>
          <Route path='/Testimonials' element={<Testimonials/>}/>
          <Route path='/TodoList' element={<TodoList/>}/>
        </Routes>
      </BrowserRouter>
      
    </>
  )
}

export default App
//all path are set inside this file..ie, the root file