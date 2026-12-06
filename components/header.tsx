import React from 'react'

const Header = () => {
  return (
    <div className="bg-[#bccad1] text-white p-4 fixed top-0 left-0 w-full h-18 flex items-center justify-between z-50">
      <a href="#" className="text-2xl font-bold">Hotel Booking</a>
      <div className="">
        <a href="#" className="text-white hover:text-[#37515f] px-4">Home</a>
        <a href="#" className="text-white hover:text-[#37515f] px-4">Search Stays</a>
      </div>
    </div>
  )
}

export default Header