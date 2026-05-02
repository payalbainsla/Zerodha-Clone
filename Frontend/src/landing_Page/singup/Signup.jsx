import React from 'react'
 
function Signup() {
  return (
    <div className="container mt-4  justify-content-center">
      <div className="col">
          <div className="row text-center p-5 mb-5 " style={{lineHeight:"2.5"}}>
        <h2 className="fs-3 pb-3">Open a free demat and trading account online</h2>
        <h4 className="fs-5 text-muted">Start investing brokerage free and join a 
          community of 1.6+ crore investors and traders</h4>
      </div>
      </div>

      <div className="row justify-content-space-evenly gap-5">
        <div className="col">
          <img src="public/images_file/account_open.svg" style={{width:"100%"}}  />
        </div>
        <div className="col">
  <h4 className="fw-bold">Signup now</h4>
  <p className="text-muted fs-6">Or track your existing application</p>

  <div className="d-flex flex-row mt-3">
    {/* Country Code Box */}
    <div
      className="d-flex align-items-center justify-content-center"
      style={{
        border: "1px solid #ced4da",
        borderRadius: "0.375rem 0 0 0.375rem",
        padding: "0.375rem 0.75rem",
        gap: "0.5rem",
        width: "90px",
        backgroundColor: "#f8f9fa",
      }}
    >
      <img
        src="public/images_file/india-flag.svg"
        alt="India Flag"
        style={{ width: "15px", height: "45px" }}
      />
      <span className="fw-semibold">+91</span>
    </div>

    {/* Input Field */}
    <input
      type="text"
      className="form-control text-muted"
      placeholder="Email or mobile number"
      style={{ borderRadius: "0 0.375rem 0.375rem 0", width:"300px", fontSize:"20px" }}
    />
  </div>

  {/* Button */}
  <button
    className="btn btn-primary mt-4"
    style={{ width: "45%", height: "50px", fontWeight: "600", fontSize: "16px", padding:"10px" }}
  >
    Get OTP
  </button>
  
    <p className="m-0 text-left mt-4 mb-3">By proceeding, you agree to the Zerodha <a href="#" className="color-primary">terms</a> & <a href="#" className="color-primary">privacy policy</a></p>

 <div className="border-bottom"></div>
  <p className="text-muted mt-3 mb-4">
    Looking to open NRI account? <a href="#" className="color-primary">Click here</a>
  </p>
</div>
      </div>
        </div>

  )
}

export default Signup
