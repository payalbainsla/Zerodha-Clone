import React from 'react'

const Account = () => {
  return (
    <div className="container-fluid  mt-5" style={{backgroundColor:"#fafafb"}}>
      {/* Heading */}
      <div className="row text-center " style={{paddingBottom:"80px", paddingTop:"80px", lineHeight: "1.5", color: "#424242" }}>
        <div className="row text-center mb-5" style={{ lineHeight: "1.5", color: "#424242" }}>
        <h1 className="fs-3">Steps to open a demat account with Zerodha</h1>
      </div>
     
      {/* Image + Steps Section */}
      <div className="row justify-content-center gap-">
        {/* Image */}
        <div className="col-md-8 d-flex justify-content-center">
          <img 
            src="public/images_file/steps-acop.svg" 
            alt="Steps to open account" 
            className="img-fluid" 
            style={{ maxWidth: "50%", height: "auto" }}
          />
        </div>

        {/* Steps */}
        <div className="col d-flex flex-column justify-content-center gap-6"> 
          <div className="border-bottom d-flex gap-3 py-3">
             <div className="rounded-circle  d-flex align-items-center justify-content-center " style={{ width: "30px", height: "30px", border:"1px solid #ccc" }}>01</div>
          <p className="fs-5" style={{fontWeight:"500", color:"#424242"}}>Enter the requested details</p>
          </div>
         
          <div className="border-bottom d-flex gap-3 py-3 pt-4">
            <div className="rounded-circle  d-flex align-items-center justify-content-center" style={{ width: "30px", height: "30px", border:"1px solid #ccc" }}>02</div>
          <p className="fs-5 " style={{ fontWeight: "500", color: "#424242"}}>Complete e-sign & verification</p>
          </div>
          
          <div className=" d-flex gap-3 py-3">
             <div className="rounded-circle  d-flex align-items-center justify-content-center" style={{ width: "30px", height: "30px", border:"1px solid #ccc" }}>03</div>
          <p className="fs-5" style={{ fontWeight: "500", color: "#424242" }}>Start investing!</p>
          </div>
         
        </div>
      </div>
      </div>
    </div>
  );
}

export default Account
