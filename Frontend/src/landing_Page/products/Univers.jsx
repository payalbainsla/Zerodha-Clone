import React from "react";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1 className="fs-4 pb-3" style={{color:"#424242"}}>The Zerodha Universe</h1>
        <p className="fs-5 text-muted">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
{/* {box1} */}
        <div className="col-4 p-3 mt-5">
          <img src="public/images_file/zerodhaFundhouse.png"  style={{heigh:"30px" ,width:"50%"}}/>
          <br/>
          <span style={{color:"#9b9b9b",
            lineHeight: "18px",
            display: "block",
            marginTop: "10px",
            fontSize:".75rem"
          }}>
            Our asset management venture
            <br/>
            that is creating simple and transparent index
            <br/>
            funds to help you save for your goals
          </span>
        </div>

        {/* {box2} */}
        <div className="col-4 p-3 mt-5">
          <img src="public/images_file/sensibullLogo.svg"  style={{heigh:"30px" ,width:"55%"}}/>
          <br/>
          <span style={{color:"#9b9b9b",
            lineHeight: "18px",
            display: "block",
            marginTop: "10px",
            fontSize:".75rem"
          }}>
            Options trading platform that lets you
            <br/>
           create strategies, analyze positions, and examine
            <br/>
            data points like open interest, FII/DII, and more.
          </span>
        </div>
        {/* {box-3} */}
        <div className="col-4 p-3 mt-5">
          <img src="public/images_file/tijori.svg"  style={{heigh:"30px" ,width:"40%"}}/>
          <br/>
          <span style={{color:"#9b9b9b",
            lineHeight: "18px",
            display: "block",
            marginTop: "10px",
            fontSize:".75rem"
          }}>
           Investment research platform
            <br/>
            that offers detailed insights on stocks,
            <br/>
           sectors, supply chains, and more.
          </span>
        </div>
        {/* {box-4} */}
        <div className="col-4 p-3 mt-5 mb-5">
          <img src="public/images_file/streakLogo.png"  style={{heigh:"30px" ,width:"40%"}}/>
          <br/>
          <span style={{color:"#9b9b9b",
            lineHeight: "18px",
            display: "block",
            marginTop: "10px",
            fontSize:".75rem"
          }}>
           Systematic trading platform
            <br/>
            that allows you to create and backtest
            <br/>
           strategies without coding.
          </span>
        </div>
        {/* {box-5} */}
        <div className="col-4 p-3 mt-5 mb-5">
          <img src="public/images_file/smallcaseLogo.png"  style={{heigh:"30px" ,width:"50%"}}/>
          <br/>
          <span style={{color:"#9b9b9b",
            lineHeight: "18px",
            display: "block",
            marginTop: "10px",
            fontSize:".75rem"
          }}>
            Thematic investing platform
            <br/>
            that helps you invest in diversified
            <br/>
            baskets of stocks on ETFs.
          </span>
        </div>
        {/* {box-6} */}
        <div className="col-4 p-3 mt-5 mb-5">
          <img src="public/images_file/dittoLogo.png"  style={{heigh:"30px" ,width:"40%"}}/>
          <br/>
          <span style={{color:"#9b9b9b",
            lineHeight: "18px",
            display: "block",
            marginTop: "10px",
            fontSize:".75rem"
          }}>
            Personalized advice on life
            <br/>
           and health insurance. No spam
            <br/>
           and no mis-selling
          </span>
        </div>
        
        <button
          className="p-2 btn btn-primary fs-5 mb-5"
          style={{ width: "20%", margin: "0 auto" }}
        >
          Signup Now
        </button>
      </div>
    </div>
  );
}

export default Universe;