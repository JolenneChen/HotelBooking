import { createBooking } from "@/lib/Bookings";

export async function POST(request: Request){
    try{
        const body = await request.json();
        const guestName = String(body.guestName ??"").trim();
        const guestEmail = String(body.guestEmail ?? "").trim()
        const hotelId = Number(body.hotelId);
        const guests = Number(body.guests);
        const checkin = String(body.checkin ?? "");
        const checkout = String(body.checkout ?? "");
        const totalPrice = Number(body.totalPrice)
        const booking = await createBooking({
        hotelId, 
        hotelName : String(body.hotelName ??"Hotel"),
        hotelAddress : String(body.hotelAddress ?? ""),
        guestName,
        guestEmail,
        guests,
        checkin,
        checkout,
        nights: Math.round((new Date(checkout).getTime() - new Date(checkin).getTime())/ 86400000),
        totalPrice,
        currency:String(body.currency ?? "USD")
    });
    return Response.json(booking, {status:201});
    }catch(err){
        console.error("POST /api/tesbooking error:", err)
        return Response.json({error: "gagal menyimpan booking."},{status:500})
    }
    
}