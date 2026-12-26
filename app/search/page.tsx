import Image from 'next/image'
import React from 'react'
import { Hotel } from '@/lib/types'
import {searchHotel,searchlocations} from '@/lib/api'
import Link from 'next/link'

type SearchPageProps = {
  searchParams: Promise<{
    name?: string;
    checkin?: string;
    checkout?: string;
    adults?: string
  }>
}



export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const name = params.name?.trim() ?? "";
  const checkin = params.checkin ?? "";
  const checkout = params.checkout ?? "";
  const adults = params.adults ?? "";
  let hotels: Hotel[]= [];
  console.log("Search Params:", { name, checkin, checkout, adults }); // Log the search parameters
  let locationLabel = name;
  try {
    const locations = await searchlocations(name);
    const location = locations[0];
    if (location) {
      locationLabel = location.label||location.name;
      hotels = await searchHotel({
        destId: location.dest_id,
        destType: location.dest_type,
        checkin,
        checkout,
        adults: parseInt(adults),
      })
    }
    } catch (error) {
    console.error("Error searching hotels:", error);
  }
const dparams = new URLSearchParams({name,checkin,checkout,adults})
  return (
    <div className='bg-white w-full h-screen p-12 pt-24 '>
      <form>
        <div className=" flex items-center max-w-1/3 h-12 bg-[#2b2a2a] rounded-lg p-4">
          <input type="text" placeholder="Search" className="w-full h-12 bg-[#2b2a2a] text-white rounded-lg p-4 focus:outline-none" />
        </div>
      </form>

    console.log("Hotels:", hotels); // Log the hotels array to check its contents
      {hotels.map((hotel: Hotel) => (
      <div className="flex flex-row max-w-[80%] min-h-[20vh] max-h-[20vh] bg-gray-300 mt-6" key={hotel.hotel_id}>
        <Image src={hotel.max_photo_url} alt={hotel.hotel_name} width={200} height={100} />
        <div className="text-black pt-4 pl-5 ">
          <h1 className="text-xl font-bold">{hotel.hotel_name}</h1>
          <p>{hotel.address}</p>
          <p>{hotel.review_score} ratings</p>
          <div className="grid grid-cols-2 gap-4 max-w-[275px] text-black py-5">
            <h1 className="pt-4">${hotel.min_total_price}</h1>
            
            <Link href={`/details/${hotel.hotel_id}?${dparams}&price=${hotel.min_total_price}`} className="ml-4 bg-black text-white p-4 rounded-3xl">See Details</Link>
          </div>
        </div>
      </div>
      ))}
      

    </div>
  )
}