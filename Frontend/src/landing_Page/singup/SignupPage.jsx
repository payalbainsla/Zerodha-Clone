import React from 'react'
import Signup from './Signup';
import Navbar from '../../Navbar';
import Footer from '../../Footer';
import Investment from './Investment';
import Account from './Account';
import UnbeatablePricing from './UnbeatablePricing';
import Explore from './Explore'
import FAQs from './FAQs'
import OpenAccount from '../../OpenAccount'
function SignupPage() {
  return (
    <div>
      <Navbar />
      <Signup />
      <Investment />
      <Account />
      <UnbeatablePricing />
      <Explore />
      <FAQs />
      <OpenAccount />
      <Footer />
    </div>
  )
}

export default SignupPage
