import Link from 'next/dist/client/link'
import React from 'react'

const Header = () => {
  return (
    <div className="bg-[#bccad1] text-white p-4 fixed top-0 left-0 w-full h-18 flex items-center justify-between z-50">
      <Link href="/" className="text-2xl font-bold">Hotel Booking</Link>
      <div className="">
        <Link href="/" className="text-white hover:text-[#37515f] px-4">Home</Link>
        <Link href="/search" className="text-white hover:text-[#37515f] px-4">Search Stays</Link>
        <Link href="/checkbooking" className="text-white hover:text-[#37515f] px-4">Check Bookings</Link>

      </div>
    </div>
  )
}

export default Header