import React from 'react'
import Navbar from './Navbar';
import Footer from './Footer';
function NotFound() {
  return (
    <div>
        <Navbar />
      <div className='container p-5 mb-5'>
      <div className='row text-center'>
       <h1 className='mt-5'>404 Not Found</h1>
       <p>Sorry, the page you are looking for could not be found.</p>
       <button className='p-2 btn btn-primary fs-5 mb-5' style={{width:"15%", margin:"0 auto"}}>Sign up for Free</button>
      </div>
    </div>
    <Footer />
    </div>
  )
}

export default NotFound;
