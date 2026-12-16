import Image from 'next/image'
import React from 'react'

const page = () => {
  return (
    <div className='w-full h-screen pt-25 p-12 bg-[#dfdfdf]'>

      <Image src={''} alt={''}></Image>Image
      <div className="grid grid-cols-5  gap-12 ">
        <div className="col-span-2 text-black">
          <h1 className='text-3xl'>Name</h1>
          <p>address</p>
          <h1>rating</h1>
          <h1>description</h1>
          <div className="grid grid-cols-2">
              <div className="">
                <h1>check-in date:</h1>
                <p>1</p>
              </div>
              <div className="">
                <h1>check-out date:</h1>
                <p>2</p>
              </div>
            </div>


        </div>
        <div className="col-span-3 border border-black rounded-3xl max-w-2xl text-black p-10">
          <h1> 165 /night</h1>
          <hr className='text-black bg-black my-4' />
          <form action="">

            <h1>Full Name</h1>
            <input type="text" className='border border-black rounded-2xl w-1/2 px-5' placeholder='1' />
            <h1 className='mt-5'>email</h1>
            <input type="email" className='border border-black rounded-2xl px-5 w-1/2 mb-5' placeholder='ClaraMendes@gmail.com' />
            <h1>Special requests (optional)</h1>
            <input type="number" className='border border-black rounded-2xl p-5 w-1/2' placeholder='Quiet upper floor' />

            <div className="bg-gray-300 p-10 mt-5 rounded-2xl w-full"> 
              <div className="justify-between flex w-full">
                <h1>$165 x 4 nights</h1>
                <p>$660</p>
              </div>
              <div className="justify-between flex w-full">
                <h1>Taxes & Local Fees</h1>
                <p>$48</p>
              </div>
              <hr className='text-black bg-black my-4' />
              <div className="justify-between flex w-full font-bold">
                <h1>Total</h1>
                <p>$706</p>
              </div>
              <div className="w-full mt-5">
                <a href="#" className='bg-[#3b3e44] text-white rounded-full p-2 min-w-full block text-center '>Request Reservation</a>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default page