import React from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Lato:wght@300;400;600;700&display=swap');

  .commodity-wrapper {
    font-family: 'Lato', sans-serif;
    padding: 24px 16px;
    max-width: 1100px;
    margin: 0 auto;
    color: #424242;
  }

  .commodity-table-container {
    width: 100%;
    overflow-x: auto;
    border-radius: 6px;
    border: 1px solid #e0e0e0;
  }

  .commodity-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 14px;
    min-width: 500px;
  }

  .commodity-table thead tr {
    background-color: #ffffff;
    border-bottom: 2px solid #e0e0e0;
  }

  .commodity-table thead th {
    padding: 16px 20px;
    text-align: left;
    font-weight: 600;
    font-size: 14px;
    color: #555;
    white-space: nowrap;
  }

  .commodity-table thead th:first-child {
    width: 160px;
  }

  .commodity-table tbody tr {
    border-bottom: 1px solid #eeeeee;
    transition: background 0.15s;
  }

  .commodity-table tbody tr:last-child {
    border-bottom: none;
  }

  .commodity-table tbody tr.grey-back {
    background-color: #fafafa;
  }

  .commodity-table tbody tr:hover {
    background-color: #f3f6ff;
  }

  .commodity-table td {
    padding: 16px 20px;
    vertical-align: top;
    line-height: 1.6;
    color: #424242;
    font-size: 14px;
  }

  .commodity-table td:first-child {
    font-weight: 600;
    color: #333;
    white-space: nowrap;
    min-width: 140px;
  }

  .sebi-label {
    font-weight: 700;
    color: #333;
  }

  @media (max-width: 600px) {
    .commodity-table thead th,
    .commodity-table td {
      padding: 12px 14px;
      font-size: 13px;
    }
  }
`;

const Commodity = () => {
  return (
    <>
      <style>{styles}</style>
      <div className="commodity-wrapper">
        <div className="commodity-table-container">
          <table className="commodity-table">
            <thead>
              <tr>
                <th>&nbsp;</th>
                <th>Commodity futures</th>
                <th>Commodity options</th>
              </tr>
            </thead>
            <tbody>
              {/* Brokerage */}
              <tr>
                <td>Brokerage</td>
                <td>0.03% or Rs. 20/executed order whichever is lower</td>
                <td>₹ 20/executed order</td>
              </tr>

              {/* STT/CTT */}
              <tr className="grey-back">
                <td>STT/CTT</td>
                <td>0.01% on sell side (Non-Agri)</td>
                <td>0.05% on sell side</td>
              </tr>

              {/* Transaction charges */}
              <tr>
                <td>Transaction charges</td>
                <td>
                  MCX: 0.0021%
                  <br />
                  NSE: 0.0001%
                </td>
                <td>
                  MCX: 0.0418%
                  <br />
                  NSE: 0.001%
                </td>
              </tr>

              {/* GST */}
              <tr className="grey-back">
                <td>GST</td>
                <td>18% on (brokerage + SEBI charges + transaction charges)</td>
                <td>18% on (brokerage + SEBI charges + transaction charges)</td>
              </tr>

              {/* SEBI charges */}
              <tr>
                <td>SEBI charges</td>
                <td>
                  <span className="sebi-label">Agri:</span>
                  <br />
                  ₹1 / crore
                  <br />
                  <span className="sebi-label">Non-agri:</span>
                  <br />
                  ₹10 / crore
                </td>
                <td>₹10 / crore</td>
              </tr>

              {/* Stamp charges */}
              <tr className="grey-back">
                <td>Stamp charges</td>
                <td>0.002% or ₹200 / crore on buy side</td>
                <td>0.003% or ₹300 / crore on buy side</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Commodity;
