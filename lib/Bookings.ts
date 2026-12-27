import { randomBytes} from "node:crypto";
import {promises as fs} from "node:fs";
import path from "node:path";
import { Booking } from "./types";
const filePath = path.join(process.cwd(),"data", "bookings.json");

async function readBookings(): Promise<Booking[]> {
    try{
        return JSON.parse(await fs.readFile(filePath, "utf8")) as Booking[];
    }catch{
        return[];
    }
}

export async function getBooking(id:string){
    return(await readBookings()).find((Booking) => Booking.id === id);
}

export async function createBooking(input: Omit<Booking,"id" | "createdAt">): Promise<Booking>{
    const booking : Booking = {
        ...input,
        id: `HB-${randomBytes(4).toString("hex").toUpperCase()}`,
        createdAt: new Date().toISOString(),
    };
    const bookings = await readBookings();
    bookings.push(booking);
    await fs.mkdir(path.dirname(filePath),{recursive:true});
    await fs.writeFile(filePath,JSON.stringify(bookings,null,2));
    return booking;
}