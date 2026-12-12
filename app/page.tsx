"use client"

import { useRouter } from "next/navigation";
import { useState,FormEvent } from "react";

export default function Page() {
  const router= useRouter();
  const [Name, setName] = useState("");
  const [CheckIn, setCheckIn] = useState("");
  const [CheckOut, setCheckOut] = useState("");
  const [Adults, setAdults] = useState("2");

  function onSubmit(e:FormEvent){
    e.preventDefault();
    if (!Name.trim() || !CheckIn|| !CheckOut) return;
    const params = new URLSearchParams({
      name: Name.trim(),
      checkin: CheckIn,
      checkout: CheckOut,
      adults: Adults
    });
    router.push(`/search?${params.toString()}`);
  }


  return (
    <div className="bg-white w-full h-screen p-12 ">
      <div className="bg-[#37515f] h-[40%] w-full border-2 border-black rounded-lg p-12 text-white relative mt-15">
        <div className="absolute bottom-0 left-0 p-12">
          <h1 className="text-3xl ">Find a Quiet place to stay</h1>
          <p className="text-xl py-2">Handpicked independent hotels with transparent nightly rates and no hidden fees.</p>
          <form onSubmit={onSubmit}>
            <div className="bg-white justify-end h-23 grid grid-cols-5 border-2 border-black rounded-lg text-black items-center ">
              <div className="col-span-1 border-r text-center border-black ">
                <p className="">Destination</p>
                <input type="text" placeholder="Where are you going?" className="bg-transparent border border-black focus:outline-none" value={Name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div className="col-span-1 border-r px-10 text-center border-black">
                <p className=""> Check-in </p>
                <input type="date" placeholder="Check-in - Check-out" className="bg-transparent border border-black focus:outline-none" value={CheckIn} onChange={(e) => setCheckIn(e.target.value)} required />
              </div>
              <div className="col-span-1 border-r px-10 text-center border-black">
                <p className="">Check-out</p>
                <input type="date" placeholder="Check-in - Check-out" className="bg-transparent border border-black focus:outline-none" value={CheckOut} onChange={(e) => setCheckOut(e.target.value)} required />
              </div>
              <div className="col-span-1 border-r text-center border-black">
                <p className="">Guests</p>
                <input type="number" placeholder="How many people?" className="bg-transparent border border-black focus:outline-none" value={Adults} onChange={(e) => setAdults(e.target.value)} required />
              </div>
              <div className="col-span-1 text-center">
                <button type="submit" className="bg-[#37515f] text-white px-4 py-2 rounded-lg hover:bg-[#bccad1] hover:text-black">Search</button>
              </div>
            </div>
          </form>
        </div>
      </div>
      <h1 className="text-black text-2xl pt-12">Popular Destinations</h1>
      <p className="text-black text-xl">Start with a city and compare available rooms in seconds.</p>
      
      <div className="flex-row h-[30%] w-full justify-center mx-auto flex gap-12 text-black py-10">
        <div className="h-30 border-2 border-black rounded-lg p-2 w-full">
          image
          <div className="justify-between flex ">
            <p>Lisbon</p>
            <p>From $145 / night</p>
          </div>
          <p>Tiled townhouses and quiet hilltop guesthouses.</p>
        </div>
        <div className="h-30 border-2 border-black rounded-lg p-2 w-full">
          image
          <div className="justify-between flex">
            <p>Lisbon</p>
            <p>From $145 / night</p>
          </div>
          <p>Tiled townhouses and quiet hilltop guesthouses.</p>
        </div>
        <div className="h-30 border-2 border-black rounded-lg p-2 w-full">
          image
          <div className="justify-between flex">
            <p>Lisbon</p>
            <p>From $145 / night</p>
          </div>
          <p>Tiled townhouses and quiet hilltop guesthouses.</p>
        </div>

      </div>
    </div>
  )
}
