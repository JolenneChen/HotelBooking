import Image from 'next/image'
import React from 'react'
import { GetHotelDetail, searchlocations, searchHotel } from "@/lib/api";
import { HotelDetails, Hotel } from '@/lib/types';
import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';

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
type BookingFormProps = {
  hotel: Hotel | HotelDetails;
  hotelId: string;
  checkin: string;
  checkout: string;
  guests: number;
  totalPrice: number;
  currency:string;
};

export default function BookingForm(props: BookingFormProps){
  const router = useRouter();
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const nights = Math.round((new Date(props.checkout).getTime()- new Date(props.checkin).getTime())/86400000);
  const hotelName = "hotel_name" in props.hotel ? props.hotel.hotel_name : props.hotel.name;
  const hotelAddress = props.hotel.address ??"";
  async function submit (event: FormEvent<HTMLFormElement>){
    event.preventDefault();
    try{
      const response = await fetch ("/api/tesbooking",{
        method: "POST",
        headers: {"Content-Type": "applcations/json"},
        body: JSON.stringify({
          guestName,
          guestEmail,
          hotelId:Number(props.hotelId),
          hotelName,
          hotelAddress,
          guests: props.guests,
          checkin: props.checkin,
          checkout: props.checkout,
          totalPrice : props.totalPrice,
          currenct : props.currency,
          
        })
      });
      const result = await response.json();
      if(!response.ok) throw new Error(result.error ??"Pemesanan gagal.");
      router.push(`/api/tesbooking/${encodeURIComponent(result.id)}`);
    }catch(err){
      console.log('pemesanan gagal', err)
    }
  }
};

export default async function HotelDetailsPage({ params, searchParams }: Props) {
  const { id } = await params;
  const query = await searchParams
  const checkin = query.checkin ? query.checkin! : "";
  const checkout = query.checkout ? query.checkout! : "";
  const nights = Math.round(new Date(checkout).getTime() - new Date(checkin).getTime())/86400000
  let hotel: Hotel | HotelDetails | undefined;
  if (process.env.RAPIDAPI_KEY) {
    try {
      hotel = await GetHotelDetail(id);
    }
    catch {
      hotel = undefined;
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
  console.log("selected hotel", hotel);
  console.log("nama hotel:", hotel.hotel_name)
  return (
    <div className='w-full h-screen pt-25 p-12 bg-[#dfdfdf]'>
      <div className="grid grid-cols-5  gap-12 ">
        <div className="col-span-2 text-black">
          <Image src={hotel.max_photo_url} alt={'hotel'} width={1280} height={900}></Image>
          <h1 className='text-3xl'>{hotel.hotel_name ?? ""}</h1>
          <p>{hotel.address}</p>
          <h1>{hotel.review_score} Ratings</h1>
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
          <h1> {hotel.currencycode} {hotel.min_total_price}/night</h1>
          <hr className='text-black bg-black my-4' />
          <form onSubmit={submit}>
            <h1>Full Name</h1>
            <input type="text" className='border border-black rounded-2xl w-1/2 px-5' placeholder='1' />
            <h1 className='mt-5'>email</h1>
            <input type="email" className='border border-black rounded-2xl px-5 w-1/2 mb-5' placeholder='ClaraMendes@gmail.com' />
            <h1>Special requests (optional)</h1>
            <input type="text" className='border border-black rounded-2xl p-5 w-1/2' placeholder='Quiet upper floor' />

            <div className="bg-gray-300 p-10 mt-5 rounded-2xl w-full">
              <div className="justify-between flex w-full">
                <h1>{hotel.currencycode} {hotel.min_total_price} x {nights} nights</h1>
                <p>{hotel.currencycode} {hotel.min_total_price*nights}</p>
              </div>
              <div className="justify-between flex w-full">
                <h1>Taxes & Local Fees</h1>
                <p>{hotel.currencycode} {(0.1* (hotel.min_total_price*nights)).toFixed(1)}</p>
              </div>
              <hr className='text-black bg-black my-4' />
              <div className="justify-between flex w-full font-bold">
                <h1>Total</h1>
                <p>{hotel.currencycode} {((hotel.min_total_price*nights)+(0.1* (hotel.min_total_price*nights))).toFixed(1) }</p>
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

