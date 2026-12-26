import Link from 'next/link'
import React from 'react'

const page = () => {
    return (
        <div className='w-full bg-white h-screen flex flex-col justify-center text-center'>
            <form>
                <div className="min-w-1/3 max-w-1/3 mx-auto border-2 border-gray-400 rounded-2xl text-black p-5">
                    <p className='text-3xl font-bold'>Check Booking</p>
                    <hr />
                    <p>Name</p>
                    <p>adress</p>
                    <p>booking id</p>

                    <div className="bg-gray-200 grid grid-cols-2 py-12 ">
                        <div className="">
                            <p>Check-In</p>
                            <p>date</p>
                        </div>
                        <div className="">
                            <p>Check-Out</p>
                            <p>date</p>
                        </div>
                    </div>

                    <hr />
                    <p>Bill breakdown</p>

                    <hr />
                    <div className="flex justify-between w-full">
                        <p>Total due at checkin</p>
                        <p>$money</p>
                    </div>

                    <div className="justify-end flex flex flex-col items-end gap-4">
                        <p className="text-black">input id </p>
                        <input type="number" placeholder="id" className="bg-transparent border border-black focus:outline-none" />
                        <a href={"#"} className="ml-4 bg-black text-white p-4 rounded-3xl">Submit Form</a>

                    </div>

                </div>

            </form>


        </div >
    )
}

export default page