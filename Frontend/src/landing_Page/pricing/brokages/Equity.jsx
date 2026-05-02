import React from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Lato:wght@300;400;600;700&display=swap');

  .equity-wrapper {
    font-family: 'Lato', sans-serif;
    padding: 24px 16px;
    max-width: 1100px;
    margin: 0 auto;
    color: #424242;
  }

  .table-container {
    width: 100%;
    overflow-x: auto;
    border-radius: 6px;
    border: 1px solid #e0e0e0;
  }

  .equity-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 14px;
    min-width: 700px;
  }

  .equity-table thead tr {
    background-color: #ffffff;
    border-bottom: 2px solid #e0e0e0;
  }

  .equity-table thead th {
    padding: 16px 20px;
    text-align: left;
    font-weight: 600;
    font-size: 14px;
    color: #555;
    white-space: nowrap;
  }

  .equity-table thead th:first-child {
    width: 140px;
  }

  .equity-table tbody tr {
    border-bottom: 1px solid #eeeeee;
    transition: background 0.15s;
  }

  .equity-table tbody tr:last-child {
    border-bottom: none;
  }

  .equity-table tbody tr.grey-back {
    background-color: #fafafa;
  }

  .equity-table tbody tr:hover {
    background-color: #f3f6ff;
  }

  .equity-table td {
    padding: 16px 20px;
    vertical-align: top;
    line-height: 1.6;
    color: #424242;
    font-size: 14px;
  }

  .equity-table td:first-child {
    font-weight: 600;
    color: #333;
    white-space: nowrap;
    min-width: 130px;
  }

  .equity-table ul {
    margin: 0;
    padding-left: 18px;
  }

  .equity-table ul li {
    margin-bottom: 4px;
    line-height: 1.5;
  }

  @media (max-width: 768px) {
    .hide-on-mobile {
      display: none;
    }

    .equity-table {
      min-width: unset;
    }

    .equity-table thead th,
    .equity-table td {
      padding: 12px 14px;
      font-size: 13px;
    }
  }
`;

const Equity = () => {
  return (
    <>
      <style>{styles}</style>
      <div className="equity-wrapper">
        <div className="table-container">
          <table className="equity-table">
            <thead>
              <tr>
                <th>&nbsp;</th>
                <th>Equity delivery</th>
                <th>Equity intraday</th>
                <th className="hide-on-mobile">F&O - Futures</th>
                <th className="hide-on-mobile">F&O - Options</th>
              </tr>
            </thead>
            <tbody>
              {/* Brokerage */}
              <tr>
                <td>Brokerage</td>
                <td>Zero Brokerage</td>
                <td>0.03% or Rs. 20/executed order whichever is lower</td>
                <td className="hide-on-mobile">
                  0.03% or Rs. 20/executed order whichever is lower
                </td>
                <td className="hide-on-mobile">
                  Flat Rs. 20 per executed order
                </td>
              </tr>

              {/* STT/CTT */}
              <tr className="grey-back">
                <td>STT/CTT</td>
                <td>0.1% on buy &amp; sell</td>
                <td>0.025% on the sell side</td>
                <td className="hide-on-mobile">0.05% on the sell side</td>
                <td className="hide-on-mobile">
                  <ul>
                    <li>
                      0.15% of the intrinsic value on options that are bought
                      and exercised
                    </li>
                    <li>0.15% on sell side (on premium)</li>
                  </ul>
                </td>
              </tr>

              {/* Transaction charges */}
              <tr>
                <td>Transaction charges</td>
                <td>
                  NSE: 0.00307%
                  <br />
                  BSE: 0.00375%
                </td>
                <td>
                  NSE: 0.00307%
                  <br />
                  BSE: 0.00375%
                </td>
                <td className="hide-on-mobile">
                  NSE: 0.00183%
                  <br />
                  BSE: 0
                </td>
                <td className="hide-on-mobile">
                  NSE: 0.03553% (on premium)
                  <br />
                  BSE: 0.0325% (on premium)
                </td>
              </tr>

              {/* GST */}
              <tr className="grey-back">
                <td>GST</td>
                <td>18% on (brokerage + SEBI charges + transaction charges)</td>
                <td>18% on (brokerage + SEBI charges + transaction charges)</td>
                <td className="hide-on-mobile">
                  18% on (brokerage + SEBI charges + transaction charges)
                </td>
                <td className="hide-on-mobile">
                  18% on (brokerage + SEBI charges + transaction charges)
                </td>
              </tr>

              {/* SEBI charges */}
              <tr>
                <td>SEBI charges</td>
                <td>₹10 / crore</td>
                <td>₹10 / crore</td>
                <td className="hide-on-mobile">₹10 / crore</td>
                <td className="hide-on-mobile">₹10 / crore</td>
              </tr>

              {/* Stamp charges */}
              <tr className="grey-back">
                <td>Stamp charges</td>
                <td>0.015% or ₹1500 / crore on buy side</td>
                <td>0.003% or ₹300 / crore on buy side</td>
                <td className="hide-on-mobile">
                  0.002% or ₹200 / crore on buy side
                </td>
                <td className="hide-on-mobile">
                  0.003% or ₹300 / crore on buy side
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Equity;
