import React from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Lato:wght@300;400;600;700&display=swap');

  .charges-explained {
    font-family: 'Lato', sans-serif;
    padding: 40px 24px;
    max-width: 1200px;
    margin: 0 auto;
    color: #424242;
  }

  .page-title {
    font-size: 26px;
    font-weight: 600;
    color: #222;
    margin-bottom: 40px;
  }

  .two-col-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0 60px;
  }

  .charge-block {
    padding: 0 0 28px 0;
    margin-bottom: 28px;
    border-bottom: 1px solid #eeeeee;
  }

  .charge-block:last-child {
    border-bottom: none;
  }

  .charge-title {
    font-size: 16px;
    font-weight: 600;
    color: #333;
    margin-bottom: 12px;
  }

  .charge-body {
    font-size: 14px;
    color: #555;
    line-height: 1.8;
    margin: 0;
  }

  .charge-body p {
    margin: 0 0 10px 0;
  }

  .charge-body p:last-child {
    margin-bottom: 0;
  }

  .charge-body ul {
    margin: 4px 0 0 0;
    padding-left: 20px;
  }

  .charge-body ul li {
    margin-bottom: 8px;
    line-height: 1.7;
  }

  .charge-body ul li b {
    font-weight: 700;
    color: #333;
  }

  .disclaimer-block {
    grid-column: 1 / -1;
    padding-top: 28px;
    border-top: 1px solid #eeeeee;
  }

  a {
    color: #387ED1;
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }

  @media (max-width: 768px) {
    .two-col-grid {
      grid-template-columns: 1fr;
      gap: 0;
    }
    .disclaimer-block {
      grid-column: 1;
    }
  }
`;

const leftCharges = [
  {
    title: "Securities/Commodities transaction tax",
    content: (
      <>
        <p>Tax by the government when transacting on the exchanges. Charged as above on both buy and sell sides when trading equity delivery. Charged only on selling side when trading intraday or on F&O.</p>
        <p>When trading at Zerodha, STT/CTT can be a lot more than the brokerage we charge. Important to keep a tab.</p>
      </>
    ),
  },
  {
    title: "Transaction/Turnover Charges",
    content: (
      <>
        <p>Charged by exchanges (NSE, BSE, MCX) on the value of your transactions.</p>
        <p>BSE has revised transaction charges in XC, XD, XT, Z and ZP groups to ₹10,000 per crore w.e.f 01.01.2016. (XC and XD groups have been merged into a new group X w.e.f 01.12.2017)</p>
        <p>BSE has revised transaction charges in SS and ST groups to ₹1,00,000 per crore of gross turnover.</p>
        <p>BSE has revised transaction charges for group A, B and other non exclusive scrips (non-exclusive scrips from group E, F, FC, G, GC, W, T) at ₹375 per crore of turnover on flat rate basis w.e.f. December 1, 2022.</p>
        <p>BSE has revised transaction charges in M, MT, TS and MS groups to ₹275 per crore of gross turnover.</p>
      </>
    ),
  },
  {
    title: "Call & trade",
    content: <p>Additional charges of ₹50 per order for orders placed through a dealer at Zerodha including auto square off orders.</p>,
  },
  {
    title: "Stamp charges",
    content: <p>Stamp charges by the Government of India as per the Indian Stamp Act of 1899 for transacting in instruments on the stock exchanges and depositories.</p>,
  },
  {
    title: "NRI brokerage charges",
    content: (
      <ul>
        <li>For a non-PIS account, 0.5% or ₹50 per executed order for equity and F&O (whichever is lower).</li>
        <li>For a PIS account, 0.5% or ₹200 per executed order for equity (whichever is lower).</li>
        <li>₹500 + GST as yearly account maintenance charges (AMC) charges.</li>
      </ul>
    ),
  },
  {
    title: "Account with debit balance",
    content: <p>If the account is in debit balance, any order placed will be charged ₹40 per executed order instead of ₹20 per executed order.</p>,
  },
  {
    title: "Charges for Investor's Protection Fund Trust (IPFT) by NSE",
    content: (
      <ul>
        <li>Equity and Futures - ₹0.01 per crore + GST of the traded value.</li>
        <li>Options - ₹0.01 per crore + GST traded value (premium value).</li>
        <li>Currency - ₹0.05 per lakh + GST of turnover for Futures and ₹2 per lakh + GST of premium for Options.</li>
      </ul>
    ),
  },
  {
    title: "Margin Trading Facility (MTF)",
    content: (
      <ul>
        <li>MTF Interest: 0.04% per day (₹40 per lakh) on the funded amount. The interest is applied from T+1 day until the day MTF stocks are sold.</li>
        <li>MTF Brokerage: 0.3% or Rs. 20/executed order, whichever is lower.</li>
        <li>MTF pledge charge: ₹15 + GST per pledge and unpledge request per ISIN.</li>
      </ul>
    ),
  },
];

const rightCharges = [
  {
    title: "GST",
    content: <p>Tax levied by the government on the services rendered. 18% of ( brokerage + SEBI charges + transaction charges)</p>,
  },
  {
    title: "SEBI Charges",
    content: <p>Charged at ₹10 per crore + GST by Securities and Exchange Board of India for regulating the markets.</p>,
  },
  {
    title: "DP (Depository participant) charges",
    content: (
      <>
        <p>₹15.34 per scrip (₹3.5 CDSL fee + ₹9.5 Zerodha fee + ₹2.34 GST) is charged on the trading account ledger when stocks are sold, irrespective of quantity.</p>
        <p>Female demat account holders (as first holder) will enjoy a discount of ₹0.25 per transaction on the CDSL fee.</p>
        <p>Debit transactions of mutual funds &amp; bonds get an additional discount of ₹0.25 on the CDSL fee.</p>
      </>
    ),
  },
  {
    title: "Pledging charges",
    content: <p>₹30 + GST per pledge request per ISIN.</p>,
  },
  {
    title: "AMC (Account maintenance charges)",
    content: (
      <>
        <p>For BSDA demat account: Zero charges if the holding value is less than ₹4,00,000. To learn more about BSDA, <a href="#">Click here</a></p>
        <p>For non-BSDA demat accounts: ₹300/year + 18% GST charged quarterly (90 days). To learn more about AMC, <a href="#">Click here</a></p>
      </>
    ),
  },
  {
    title: "Corporate action order charges",
    content: <p>₹20 plus GST will be charged for OFS / buyback / takeover / delisting orders placed through Console.</p>,
  },
  {
    title: "Off-market transfer charges",
    content: <p>₹25 per transaction.</p>,
  },
  {
    title: "Physical CMR request",
    content: <p>First CMR request is free. ₹20 + ₹100 (courier charge) + 18% GST for subsequent requests.</p>,
  },
  {
    title: "Payment gateway charges",
    content: <p>₹9 + GST (Not levied on transfers done via UPI)</p>,
  },
  {
    title: "Delayed Payment Charges",
    content: <p>Interest is levied at 18% a year or 0.05% per day on the debit balance in your trading account. <a href="#">Learn more.</a></p>,
  },
  {
    title: "Trading using 3-in-1 account with block functionality",
    content: (
      <ul>
        <li><b>Delivery &amp; MTF Brokerage:</b> 0.5% per executed order.</li>
        <li><b>Intraday Brokerage:</b> 0.05% per executed order.</li>
      </ul>
    ),
  },
];

const ChargesExplained = () => {
  return (
    <>
      <style>{styles}</style>
      <div className="charges-explained">
        <h1 className="page-title">Charges explained</h1>

        <div className="two-col-grid">
          {/* Left Column */}
          <div>
            {leftCharges.map((item, i) => (
              <div className="charge-block" key={i}>
                <div className="charge-title">{item.title}</div>
                <div className="charge-body">{item.content}</div>
              </div>
            ))}
          </div>

          {/* Right Column */}
          <div>
            {rightCharges.map((item, i) => (
              <div className="charge-block" key={i}>
                <div className="charge-title">{item.title}</div>
                <div className="charge-body">{item.content}</div>
              </div>
            ))}
          </div>

          {/* Disclaimer - spans full width */}
          <div className="disclaimer-block">
            <div className="charge-title">Disclaimer</div>
            <div className="charge-body">
              <p>
                For Delivery based trades, a minimum of ₹0.01 will be charged per contract note. Clients who opt to receive physical contract notes will be charged ₹20 per contract note plus courier charges. Brokerage will not exceed the rates specified by SEBI and the exchanges. All statutory and regulatory charges will be levied at actuals. Brokerage is also charged on expired, exercised, and assigned options contracts. Free investments are available only for our retail individual clients. Companies, Partnerships, Trusts, and HUFs need to pay 0.1% or ₹20 (whichever is less) as delivery brokerage. A brokerage of 0.25% of the contract value will be charged for contracts where physical delivery happens. For netted off positions in physically settled contracts, a brokerage of 0.1% will be charged.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChargesExplained;
