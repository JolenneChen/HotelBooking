import { searchHotel } from "@/lib/api";

export async function GET(request:Request){
    const params = new URL(request.url).searchParams;
    const destId = params.get("dest_id");
    const destType = params.get("dest_type");
    const checkin = params.get("checkin");
    const checkout = params.get("checkout")

    if (!destId || !destType || !checkin || !checkout){
    return Response.json({error:"parameter is not fulfilled"}, {status:400})
    }const hotels = await searchHotel({
        destId,destType,checkin,checkout,adults:2,
    });
    return Response.json({count:hotels.length, hotels:hotels.slice(0,5)})

}

