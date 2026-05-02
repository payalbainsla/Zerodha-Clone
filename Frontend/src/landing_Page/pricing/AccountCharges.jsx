import React from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Lato:wght@300;400;600;700&display=swap');

  .charges-page {
    font-family: 'Lato', sans-serif;
    padding: 24px 16px;
    max-width: 1100px;
    margin: 0 auto;
    color: #424242;
  }

  .section-title {
    font-size: 22px;
    font-weight: 600;
    color: #333;
    margin-bottom: 20px;
    margin-top: 40px;
  }

  .section-title:first-child {
    margin-top: 0;
  }

  .charges-table-container {
    width: 100%;
    overflow-x: auto;
    border-radius: 6px;
    border: 1px solid #e0e0e0;
    margin-bottom: 12px;
  }

  .charges-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 14px;
  }

  .charges-table thead tr {
    background-color: #ffffff;
    border-bottom: 2px solid #e0e0e0;
  }

  .charges-table thead th {
    padding: 16px 20px;
    text-align: left;
    font-weight: 600;
    font-size: 14px;
    color: #555;
  }

  .charges-table tbody tr {
    border-bottom: 1px solid #eeeeee;
    transition: background 0.15s;
  }

  .charges-table tbody tr:last-child {
    border-bottom: none;
  }

  .charges-table tbody tr:hover {
    background-color: #f3f6ff;
  }

  .charges-table td {
    padding: 16px 20px;
    vertical-align: middle;
    line-height: 1.6;
    color: #424242;
    font-size: 14px;
  }

  .free-badge {
    display: inline-block;
    background-color: #388e3c;
    color: #fff;
    font-size: 12px;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 3px;
    letter-spacing: 0.5px;
  }

  .footnote {
    font-size: 13px;
    color: #666;
    margin-top: 10px;
    line-height: 1.6;
  }

  .footnote a {
    color: #387ED1;
    text-decoration: none;
  }

  .footnote a:hover {
    text-decoration: underline;
  }

  @media (max-width: 600px) {
    .charges-table thead th,
    .charges-table td {
      padding: 12px 14px;
      font-size: 13px;
    }

    .section-title {
      font-size: 18px;
    }
  }
`;

const AccountCharges = () => {
  return (
    <>
      <style>{styles}</style>
      <div className="charges-page">

        {/* Section 1: Charges for account opening */}
        <h2 className="section-title">Charges for account opening</h2>
        <div className="charges-table-container">
          <table className="charges-table">
            <thead>
              <tr>
                <th>Type of account</th>
                <th>Charges</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Online account</td>
                <td><span className="free-badge">FREE</span></td>
              </tr>
              <tr>
                <td>Offline account</td>
                <td><span className="free-badge">FREE</span></td>
              </tr>
              <tr>
                <td>NRI account (offline only)</td>
                <td>₹ 500</td>
              </tr>
              <tr>
                <td>Partnership, LLP, HUF, or Corporate accounts (offline only)</td>
                <td>₹ 500</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Section 2: Demat AMC */}
        <h2 className="section-title">Demat AMC (Annual Maintenance Charge)</h2>
        <div className="charges-table-container">
          <table className="charges-table">
            <thead>
              <tr>
                <th>Value of holdings</th>
                <th>AMC</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Up to ₹4 lakh</td>
                <td><span className="free-badge">FREE*</span></td>
              </tr>
              <tr>
                <td>₹4 lakh – ₹10 lakh</td>
                <td>₹ 100 per year, charged quarterly*</td>
              </tr>
              <tr>
                <td>Above ₹10 lakh</td>
                <td>₹ 300 per year, charged quarterly</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="footnote">
          * Lower AMC is applicable only if the account qualifies as a Basic Services Demat Account (BSDA).
          BSDA account holders cannot hold more than one demat account. To learn more about BSDA,{" "}
          <a href="#">click here.</a>
        </p>

        {/* Section 3: Charges for optional value added services */}
        <h2 className="section-title">Charges for optional value added services</h2>
        <div className="charges-table-container">
          <table className="charges-table">
            <thead>
              <tr>
                <th>Service</th>
                <th>Billing Frequency</th>
                <th>Charges</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Tickertape</td>
                <td>Monthly / Annual</td>
                <td>Free: 0 | Pro: 249/2399</td>
              </tr>
              <tr>
                <td>Smallcase</td>
                <td>Per transaction</td>
                <td>Buy &amp; Invest More: 100 | SIP: 10</td>
              </tr>
              <tr>
                <td>Kite Connect</td>
                <td>Monthly</td>
                <td>Connect: 500 | Personal: Free</td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </>
  );
};

export default AccountCharges;
