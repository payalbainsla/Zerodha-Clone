import React from 'react'
import  Container from'./Container';
const Explore = () => {
  return (
    <div className="container mt-5">
     <h1 className="text-center test-mute fs-3" style={{ color:"#424242"}}>Explore different account types</h1>

     {/* mini-container */}
     <div className="row mt-5 mb-5">
        <div className="row gap-5">
          <Container 
          title="Individual Account" 
        description="Invest in equity, mutual funds and derivatives" 
          /> 
          <Container 
          title="Individual Account" 
        description="Invest in equity, mutual funds and derivatives" 
          /> 
          <Container 
          title="Individual Account" 
        description="Invest in equity, mutual funds and derivatives" 
          />  
        </div>
         <div className="row gap-5 mt-5">
          <Container 
          title="Individual Account" 
        description="Invest in equity, mutual funds and derivatives" 
          /> 
          <Container 
          title="Individual Account" 
        description="Invest in equity, mutual funds and derivatives" 
          /> 
        </div>
     </div>
    </div>
  )
}

export default Explore
