import React from 'react'
import Header from '../components/header.tsx'

import Testimonials from '../components/Testimonials.tsx'


const homepage = () => {

    // const handleabout = () => {
    //     // window.location.href='/about' //location specification:- window.location.href
    // }
  return (
    <>
    <div>
        <Header/>
      homepage
      {/* <button onClick={handleabout}>About</button> */}
    </div>
    
   
   <div>
    <a href='/Home1'>Home1</a> 
   </div> 
{/* first make it as a link then when click it should go to the next page so for that we made the route path in app.tsx> */}
   <div>
    <a href='/Service'>Service</a>
   </div>
   
   <div>
   <a href='/Portfolio'>Portfolio</a>
   </div>

   <div>
    <a href='/Testimonials'>Testimonials</a>
   </div>

   <div>
    <a href='/TodoList'>Todo</a>
   </div>

</>
    
  )
}

export default homepage


