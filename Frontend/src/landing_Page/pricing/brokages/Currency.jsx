import React from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Lato:wght@300;400;600;700&display=swap');

  .currency-wrapper {
    font-family: 'Lato', sans-serif;
    padding: 24px 16px;
    max-width: 1100px;
    margin: 0 auto;
    color: #424242;
  }

  .currency-table-container {
    width: 100%;
    overflow-x: auto;
    border-radius: 6px;
    border: 1px solid #e0e0e0;
  }

  .currency-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 14px;
    min-width: 500px;
  }

  .currency-table thead tr {
    background-color: #ffffff;
    border-bottom: 2px solid #e0e0e0;
  }

  .currency-table thead th {
    padding: 16px 20px;
    text-align: left;
    font-weight: 600;
    font-size: 14px;
    color: #555;
    white-space: nowrap;
  }

  .currency-table thead th:first-child {
    width: 160px;
  }

  .currency-table tbody tr {
    border-bottom: 1px solid #eeeeee;
    transition: background 0.15s;
  }

  .currency-table tbody tr:last-child {
    border-bottom: none;
  }

  .currency-table tbody tr.grey-back {
    background-color: #fafafa;
  }

  .currency-table tbody tr:hover {
    background-color: #f3f6ff;
  }

  .currency-table td {
    padding: 16px 20px;
    vertical-align: top;
    line-height: 1.6;
    color: #424242;
    font-size: 14px;
  }

  .currency-table td:first-child {
    font-weight: 600;
    color: #333;
    white-space: nowrap;
    min-width: 140px;
  }

  @media (max-width: 600px) {
    .currency-table thead th,
    .currency-table td {
      padding: 12px 14px;
      font-size: 13px;
    }
  }
`;

const Currency = () => {
  return (
    <>
      <style>{styles}</style>
      <div className="currency-wrapper">
        <div className="currency-table-container">
          <table className="currency-table">
            <thead>
              <tr>
                <th>&nbsp;</th>
                <th>Currency futures</th>
                <th>Currency options</th>
              </tr>
            </thead>
            <tbody>
              {/* Brokerage */}
              <tr>
                <td>Brokerage</td>
                <td>0.03% or ₹ 20/executed order whichever is lower</td>
                <td>₹ 20/executed order</td>
              </tr>

              {/* STT/CTT */}
              <tr className="grey-back">
                <td>STT/CTT</td>
                <td>No STT</td>
                <td>No STT</td>
              </tr>

              {/* Transaction charges */}
              <tr>
                <td>Transaction charges</td>
                <td>
                  NSE: 0.00035%
                  <br />
                  BSE: 0.00045%
                </td>
                <td>
                  NSE: 0.0311%
                  <br />
                  BSE: 0.001%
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
                <td>₹10 / crore</td>
                <td>₹10 / crore</td>
              </tr>

              {/* Stamp charges */}
              <tr className="grey-back">
                <td>Stamp charges</td>
                <td>0.0001% or ₹10 / crore on buy side</td>
                <td>0.0001% or ₹10 / crore on buy side</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Currency;
