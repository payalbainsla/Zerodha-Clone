import React from "react";

function RightSection({
  imageURL,
  productName,
  productDescription,
  kiteConnect,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        
        {/* Right - Content */}
        <div className="col-6 p-5">
          <h2 style={{ fontWeight: "600" }}>{productName}</h2>
          <p style={{ color: "#555", lineHeight: "1.8", fontSize: "16px" }}>
            {productDescription}
          </p>

          {/* Try Demo & Learn More */}
          <div style={{ display: "flex", gap: "40px", marginBottom: "24px" }}>
            {kiteConnect && (
              <a href={kiteConnect} style={{ color: "#387ED1", textDecoration: "none", fontSize: "16px" }}>
                Kite connect →
              </a>
            )}
            {learnMore && (
              <a href={learnMore} style={{ color: "#387ED1", textDecoration: "none", fontSize: "16px" }}>
                Learn more →
              </a>
            )}
          </div>

          {/* Google Play & App Store Badges */}
          <div style={{ display: "flex", gap: "16px" }}>
            {googlePlay && (
              <a href={googlePlay.link}>
                <img
                  src={googlePlay.image}
                  alt="Google Play"
                  style={{ height: "50px" }}
                />
              </a>
            )}
            {appStore && (
              <a href={appStore.link}>
                <img
                  src={appStore.image}
                  alt="App Store"
                  style={{ height: "50px" }}
                />
              </a>
            )}
          </div>
        </div>
         
          {/* Left - Image */}
        <div className="col-6">
          <img src={imageURL} alt={productName} style={{ width: "100%" }} />
        </div>
      </div>
    </div>
  );
}

export default RightSection;