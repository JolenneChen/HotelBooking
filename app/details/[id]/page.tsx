import Image from 'next/image'
import React from 'react'
import { GetHotelDetail, searchlocations, searchHotel } from "@/lib/api";
import { HotelDetails, Hotel } from '@/lib/types';


type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{
    name?: string;
    checkin?: string;
    checkout?: string;
    adults?: string;
    price?: string;

  }>

}

export default async function HotelDetailsPage({ params, searchParams }: Props) {
  const { id } = await params;
  const query = await searchParams
  const checkin = query.checkin ? query.checkin! : "";
  const checkout = query.checkout ? query.checkout! : "";
  let hotel: Hotel | HotelDetails | undefined;
  if (process.env.RAPIDAPI_KEY){
    try{
      hotel= await GetHotelDetail(id);
    }
    catch{
      hotel=undefined;
    }
  }
  try {
    const locations = await searchlocations(query.name);
    const location = locations[0]
    if (location) {
      const results = await searchHotel({
        destId: location.dest_id,
        destType: location.dest_type, checkin, checkout, adults:
          Math.max(1, Number(query.adults) || 1)
      }
      );
      hotel = results.find((item) => String(item.hotel_id) === id);
    }
  }
  catch {
    hotel = undefined;
  }
  console.log("selected hotel",hotel);
  console.log("nama hotel:",hotel.hotel_name)
  return (
    <div className='w-full h-screen pt-25 p-12 bg-[#dfdfdf]'>
      
      <Image src={hotel.max_photo_url} alt={'hotel'} width={300} height={300}></Image>Image
      <div className="grid grid-cols-5  gap-12 ">
        <div className="col-span-2 text-black">
          <h1 className='text-3xl'>{hotel.hotel_name??""}</h1>
          <p>{hotel.address}</p>
          <h1>{hotel.review_score}</h1>
          <h1>{hotel.description}</h1>
          <div className="grid grid-cols-2">
            <div className="">
              <h1>check-in date:</h1>
              <p>{checkin}</p>
            </div>
            <div className="">
              <h1>check-out date:</h1>
              <p>
                {checkout}
              </p>
            </div>
          </div>


        </div>
        <div className="col-span-3 border border-black rounded-3xl max-w-2xl text-black p-10">
          <h1> ${hotel.min_total_price}/night</h1>
          <hr className='text-black bg-black my-4' />
          <form action="">

            <h1>Full Name</h1>
            <input type="text" className='border border-black rounded-2xl w-1/2 px-5' placeholder='1' />
            <h1 className='mt-5'>email</h1>
            <input type="email" className='border border-black rounded-2xl px-5 w-1/2 mb-5' placeholder='ClaraMendes@gmail.com' />
            <h1>Special requests (optional)</h1>
            <input type="text" className='border border-black rounded-2xl p-5 w-1/2' placeholder='Quiet upper floor' />

            <div className="bg-gray-300 p-10 mt-5 rounded-2xl w-full">
              <div className="justify-between flex w-full">
                <h1>${hotel.min_total_price} x 4 nights</h1>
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

