import { useState } from 'react'
import Equity from './Equity'
import Currency from './Currency'
import Commodity from './Commodity'

function Home() {
  const [activeTab, setActiveTab] = useState('equity')

  const tabs = [
    { id: 'equity', label: 'Equity' },
    { id: 'currency', label: 'Currency' },
    { id: 'commodity', label: 'Commodity' },
  ]

  const renderContent = () => {
    if (activeTab === 'equity') return <Equity />
    if (activeTab === 'currency') return <Currency />
    if (activeTab === 'commodity') return <Commodity />
  }

  return (
    <div className="container mt-5 mb-5">

      {/* Tab Buttons */}
      <div style={{ display: 'flex', gap: '30px', borderBottom: '1px solid #ddd', padding: '0 20px' }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              background: 'none',
              border: 'none',
              padding: '14px 4px',
              cursor: 'pointer',
              fontSize: '26px',
              color: activeTab === tab.id ? '#387ED1' : '#333',
              borderBottom: activeTab === tab.id ? '2px solid #387ED1' : '2px solid transparent',
              fontWeight: activeTab === tab.id ? '600' : 'normal',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div style={{ padding: '20px' }}>
        {renderContent()}
      </div>
      <div className="container text-center">
        <p className="fs-4"><a href="#" className="color-primary"  style={{ textDecoration: 'none' }} >Calculate your costs upfront </a> using our brokerage calculator</p>
      </div>
    </div>
  )
}

export default Home