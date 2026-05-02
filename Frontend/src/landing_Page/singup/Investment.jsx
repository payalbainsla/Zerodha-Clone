import React from 'react'

const Investment = () => {
  return (
    <div className="container mt-5">
      {/* Heading */}
      <div className="row text-center mb-5" style={{ lineHeight: "1.5", color: "#424242" }}>
        <h1 className="fs-3">Investment options with Zerodha demat account</h1>
      </div>

      {/* 2x2 Grid */}
      <div className="row justify-content-center px-4">
        {/* Box 1 */}
        <div className="col-md-5 mb-4">
          <div className="d-flex align-items-center gap-3 p-3">
            <img src="public/images_file/stocks-acop.svg" alt="Stocks" />
            <div>
              <h4 className="fs-4 mt-2">Stocks</h4>
              <p className="text-muted fs-6">Invest in all exchange-listed securities</p>
            </div>
          </div>
        </div>

        {/* Box 2 */}
        <div className="col-md-5 mb-4">
          <div className="d-flex align-items-center gap-3 p-3">
            <img src="public/images_file/mf-acop.svg" alt="Mutual Funds" />
            <div>
              <h4 className="fs-4 mt-2">Mutual funds</h4>
              <p className="text-muted fs-6">Invest in commission-free direct mutual funds</p>
            </div>
          </div>
        </div>

        {/* Box 3 */}
        <div className="col-md-5 mb-4">
          <div className="d-flex align-items-center gap-3 p-3">
            <img src="public/images_file/ipo-acop.svg" alt="IPO" />
            <div>
              <h4 className="fs-4 mt-2">IPO</h4>
              <p className="text-muted fs-6">Apply to the latest IPOs instantly via UPI</p>
            </div>
          </div>
        </div>

        {/* Box 4 */}
        <div className="col-md-5 mb-4">
          <div className="d-flex align-items-center gap-3 p-3">
            <img src="public/images_file/fo-acop.svg" alt="Futures & Options" />
            <div>
              <h4 className="fs-4 mt-2">Futures & options</h4>
              <p className="text-muted fs-6">Hedge and mitigate risk through simplified F&O trading</p>
            </div>
          </div>
        </div>
      </div>

      {/* Button center below grid */}
      <div className="text-center mt-4">
        <button className="btn btn-primary px-4 py-2 fs-6 fw-semibold">
          Explore Investments
        </button>
      </div>
    </div>
  )
}

export default Investment
