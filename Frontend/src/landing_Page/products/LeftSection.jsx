import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  coin,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        
        {/* Left - Image */}
        <div className="col-6">
          <img src={imageURL} alt={productName} style={{ width: "100%" }} />
        </div>

        {/* Right - Content */}
        <div className="col-6 p-5">
          <h2 style={{ fontWeight: "600" }}>{productName}</h2>
          <p style={{ color: "#555", lineHeight: "1.8", fontSize: "16px" }}>
            {productDescription}
          </p>

          {/* Try Demo & Learn More */}
          <div style={{ display: "flex", gap: "40px", marginBottom: "24px" }}>
            {tryDemo && (
              <a href={tryDemo} style={{ color: "#387ED1", textDecoration: "none", fontSize: "16px" }}>
                Try demo →
              </a>
            )}
            {learnMore && (
              <a href={learnMore} style={{ color: "#387ED1", textDecoration: "none", fontSize: "16px" }}>
                Learn more →
              </a>
            )}
             {coin && (
              <a href={coin} style={{ color: "#387ED1", textDecoration: "none", fontSize: "16px" }}>
                Coin →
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

      </div>
    </div>
  );
}

export default LeftSection;