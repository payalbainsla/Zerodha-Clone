import React from 'react'

const UnbeatablePricing = () => {
  return (
    <div className="container mt-5 pb -5 text-center d-flex gap-5">
        {/* {column - 1} */}
        <div className="col d-flex flex-column align-items-center gap-3 pt-5 pb-5">
           <div style={{marginTop:"65px"}}>
             <img src="public/images_file/acop-benefits.svg" style={{height:"250px", width:"600px"}}></img>
            <h4 style={{fontWeight:"500", color:"#424242", paddingTop:"25px"}}>Benefits of opening a Zerodha demat account</h4>
           </div>
        </div>
{/* {column - 2} */}
        <div className="col d-flex flex-column text-start gap-3">
            <span className="d-flex flex-column gap-3" style={{paddingTop:"25px"}}>
             <h3 className="fs-5" style={{color:"#424241"}}>Unbeatable pricing</h3>
             <p className="text-muted pr-5">Zero charges for equity & mutual fund investments. Flat ₹20 fees for intraday and F&O trades.</p>
            </span>
            <span className="d-flex flex-column gap-3" style={{paddingTop:"25px"}}>
                <h3 className="fs-5" style={{color:"#424241"}}>Best investing experience</h3>
                <p className="text-muted pr-5">Simple and intuitive trading platform with an easy-to-understand user interface.</p>
            </span>
            <span className="d-flex flex-column gap-3" style={{paddingTop:"25px"}}>
                <h3 className="fs-5" style={{color:"#424241"}}>No spam or gimmicks</h3>
                <p className="text-muted pr-5">Committed to transparency — no gimmicks, spam, "gamification", or intrusive push notifications.</p>
            </span>
            <span className="d-flex flex-column gap-3" style={{paddingTop:"25px"}}>
                <h3 className="fs-5" style={{color:"#424241"}}>The Zerodha universe</h3>
                <p className="text-muted pr-5">More than just an app — gain free access to the entire ecosystem of our partner products.</p>
            </span>
        </div>
     
    </div>
  )
}

export default UnbeatablePricing
