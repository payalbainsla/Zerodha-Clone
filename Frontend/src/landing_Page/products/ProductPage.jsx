import React from 'react'
import Hero from './Hero';
import LeftSection from './LeftSection';
import RightSection from './RightSection';
import Univers from './Univers';
import Navbar from '../../Navbar';
import Footer from '../../Footer';
function ProductPage() {
  return (
    <div>
      <Navbar />
      <Hero />
     <LeftSection
  imageURL="public/images_file/kite.png"
  productName="Kite"
  productDescription="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
  tryDemo="https://kite.zerodha.com"
  learnMore="https://zerodha.com/kite"
  googlePlay={{
    image: "public/images_file/googlePlayBadge.svg",
    link: "https://play.google.com"
  }}
  appStore={{
    image: "public/images_file/appstoreBadge.svg",
    link: "https://apps.apple.com"
  }}
/>
      <RightSection 
      productName="Console"
      productDescription="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
      learnMore="https://zerodha.com/kite"
      imageURL="https://zerodha.com/static/images/products-console.png"
      />

      <LeftSection
  imageURL="public/images_file/coin.png"
  productName="Coin"
  productDescription="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
  coin="https://coin.zerodha.com" 
   googlePlay={{
    image: "public/images_file/googlePlayBadge.svg",
    link: "https://play.google.com"
  }}
  appStore={{
    image: "public/images_file/appstoreBadge.svg",
    link: "https://apps.apple.com"
  }}
 
/>

 <RightSection
  imageURL="public/images_file/kiteconnect.png"
  productName="Kite Connect API"
  productDescription="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
  
   kiteConnect="https://kite.trade"
 
/>

      <LeftSection
  imageURL="public/images_file/varsity.png"
  productName="Varsity mobile"
  productDescription="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
  
   googlePlay={{
    image: "public/images_file/googlePlayBadge.svg",
    link: "https://play.google.com"
  }}
  appStore={{
    image: "public/images_file/appstoreBadge.svg",
    link: "https://apps.apple.com"
  }}
 
/>
<div className="container mt-5 mb-5 text-center fs-4 text-muted">
<p>Want to know more about our technology stack? Check out the <a href="#" className=" fs-5 " style={{textDecorationLine:"none"}}>Zerodha.tech</a> blog.</p>
</div>
      <Univers />
      <Footer />
    </div>
  )
}

export default ProductPage
