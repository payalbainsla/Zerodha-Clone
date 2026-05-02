import React from 'react'

// Reusable Box Component
const Container = ({ title, description }) => {
  return (
    <div className="border border-gray-300 p-6 rounded-md hover:border-blue-600 transition-all duration-300" style={{height:"150px", width:"300px", paddingLeft:"20px"}}>
      <h2 className="text-lg fs-5 pb-3  font-semibold pt-3 text-gray-800 mb-2">{title}</h2>
      <p className="text-gray-600">{description}</p>
    </div>
  )
}

export default Container
