import React, { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Lato:wght@300;400;600;700&display=swap');

  .support-page {
    font-family: 'Lato', sans-serif;
    background: #f7f7f7;
    color: #424242;
    padding-bottom: 60px;
  }

  .support-header {
    padding: 32px 40px 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-width: 1200px;
    margin: 0 auto;
  }

  .support-header h1 {
    font-size: 28px;
    font-weight: 700;
    color: #222;
  }

  .my-tickets-btn {
    background: #387ED1;
    color: #fff;
    border: none;
    border-radius: 4px;
    padding: 10px 22px;
    font-size: 14px;
    font-weight: 600;
    font-family: 'Lato', sans-serif;
    cursor: pointer;
    transition: background 0.2s;
  }

  .my-tickets-btn:hover { background: #2d6db8; }

  .search-section {
    padding: 30px 40px 60px;
    max-width: 1200px;
    margin: 0 auto;
  }

  .search-wrap {
    position: relative;
    background: #fff;
    border: 1px solid #e0e0e0;
    border-radius: 4px;
    display: flex;
    align-items: center;
    padding: 0 16px;
  }

  .search-wrap svg {
    color: #aaa;
    flex-shrink: 0;
    margin-right: 10px;
  }

  .search-wrap input {
    width: 100%;
    padding: 14px 0;
    border: none;
    outline: none;
    font-size: 14px;
    font-family: 'Lato', sans-serif;
    color: #333;
    background: transparent;
  }

  .search-wrap input::placeholder { color: #aaa; }

  .main-wrap {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 40px;
    display: grid;
    grid-template-columns: 1fr 300px;
    gap: 38px;
    align-items: start;
  }

  /* Accordion */
  .accordion-list {
    display: flex;
    flex-direction: column;
    gap: 30px;
  }

  .accordion-item {
    background: #fff;
    border: 1px solid #e8e8e8;
    border-radius: 4px;
    overflow: hidden;
  }

  .accordion-header {
    display: flex;
    align-items: center;
    padding: 16px 20px;
    cursor: pointer;
    user-select: none;
    gap: 16px;
  }

  .accordion-header:hover { background: #fafafa; }

  .acc-icon {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    border: 2px solid #387ED1;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    color: #387ED1;
  }

  .acc-title {
    flex: 1;
    font-size: 15px;
    font-weight: 600;
    color: #222;
  }

  .acc-chevron {
    color: #555;
    transition: transform 0.25s;
    flex-shrink: 0;
    display: flex;
    align-items: center;
  }

  .acc-chevron.open { transform: rotate(180deg); }

  .accordion-body {
    border-top: 1px solid #f0f0f0;
    padding: 16px 20px 20px 74px;
    display: none;
  }

  .accordion-body.open { display: block; }

  .accordion-body ul {
    list-style: none;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .accordion-body ul li a {
    font-size: 14px;
    color: #387ED1;
    text-decoration: none;
    line-height: 1.5;
  }

  .accordion-body ul li a:hover { text-decoration: underline; }

  /* Sidebar */
  .sidebar { display: flex; flex-direction: column; gap: 20px; }

  .alerts-card {
    background: #fff8f0;
    border-left: 4px solid #f07920;
    padding: 18px 18px 18px 20px;
    border-radius: 0 4px 4px 0;
  }

  .alerts-card ul {
    list-style: disc;
    padding-left: 18px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .alerts-card ul li a {
    font-size: 14px;
    color: #387ED1;
    text-decoration: none;
    line-height: 1.5;
  }

  .alerts-card ul li a:hover { text-decoration: underline; }

  .quicklinks-card {
    background: #fff;
    border: 1px solid #e8e8e8;
    border-radius: 4px;
    overflow: hidden;
  }

  .quicklinks-card h4 {
    font-size: 14px;
    font-weight: 700;
    color: #333;
    padding: 14px 18px;
    background: #f7f7f7;
    border-bottom: 1px solid #e8e8e8;
  }

  .quicklinks-card ul { list-style: none; padding: 0; }

  .quicklinks-card ul li { border-bottom: 1px solid #f2f2f2; }
  .quicklinks-card ul li:last-child { border-bottom: none; }

  .quicklinks-card ul li a {
    display: block;
    padding: 13px 18px;
    font-size: 14px;
    color: #387ED1;
    text-decoration: none;
    transition: background 0.15s;
  }

  .quicklinks-card ul li a:hover { background: #f3f8ff; text-decoration: underline; }

  @media (max-width: 900px) {
    .main-wrap { grid-template-columns: 1fr; padding: 0 16px; }
    .support-header { padding: 24px 16px 0; }
    .search-section { padding: 16px 16px 20px; }
  }
`;

const ChevronDown = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);

const icons = {
  plus: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>,
  user: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  chart: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  rupee: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="6" y1="4" x2="18" y2="4"/><line x1="6" y1="9" x2="18" y2="9"/><path d="M6 20l8-11"/><path d="M6 9a6 6 0 0 0 0 12"/></svg>,
  monitor: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
  coin: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
};

const categories = [
  { title: "Account Opening", icon: icons.plus, links: ["Resident individual", "Minor", "Non Resident Indian (NRI)", "Company, Partnership, HUF and LLP", "Glossary"] },
  { title: "Your Zerodha Account", icon: icons.user, links: ["Your Profile", "Account modification", "Client Master Report (CMR) and Depository Participant (DP)", "Nomination", "Transfer and conversion of securities"] },
  { title: "Kite", icon: icons.chart, links: ["IPO", "Trading FAQs", "Margin Trading Facility (MTF) and Margins", "Charts and orders", "Alerts and Nudges", "General"] },
  { title: "Funds", icon: icons.rupee, links: ["Add money", "Withdraw money", "Add bank accounts", "eMandates"] },
  { title: "Console", icon: icons.monitor, links: ["Portfolio", "Corporate actions", "Funds statement", "Reports", "Profile", "Segments"] },
  { title: "Coin", icon: icons.coin, links: ["Mutual funds", "National Pension Scheme (NPS)", "Fixed Deposit (FD)", "Features on Coin", "Payments and Orders", "General"] },
];

const quickLinks = [
  "1. Track account opening",
  "2. Track segment activation",
  "3. Intraday margins",
  "4. Kite user manual",
  "5. Learn how to create a ticket",
];

const alerts = [
  "Trading holiday on account of Maharashtra Day on May 01, 2026",
  "Surveillance measure on scrips - April 2026",
];

const SupportPortal = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [query, setQuery] = useState("");

  return (
    <>
      <style>{styles}</style>
      <div className="support-page">

        <div className="support-header">
          <h1>Support Portal</h1>
          <button className="my-tickets-btn">My tickets</button>
        </div>

        <div className="search-section">
          <div className="search-wrap">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input
              type="text"
              placeholder="Eg: How do I open my account, How do i activate F&O..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="main-wrap">
          <div className="accordion-list">
            {categories.map((cat, i) => (
              <div className="accordion-item" key={i}>
                <div className="accordion-header" onClick={() => setOpenIndex(openIndex === i ? null : i)}>
                  <div className="acc-icon">{cat.icon}</div>
                  <span className="acc-title">{cat.title}</span>
                  <span className={`acc-chevron ${openIndex === i ? "open" : ""}`}><ChevronDown /></span>
                </div>
                <div className={`accordion-body ${openIndex === i ? "open" : ""}`}>
                  <ul>
                    {cat.links.map((link, j) => (
                      <li key={j}><a href="#">{link}</a></li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <aside className="sidebar">
            <div className="alerts-card">
              <ul>
                {alerts.map((a, i) => <li key={i}><a href="#">{a}</a></li>)}
              </ul>
            </div>
            <div className="quicklinks-card">
              <h4>Quick links</h4>
              <ul>
                {quickLinks.map((ql, i) => (
                  <li key={i}><a href="#">{ql}</a></li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

      </div>
    </>
  );
};

export default SupportPortal;
