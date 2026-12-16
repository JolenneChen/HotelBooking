import { Hotel, HotelLocation, HotelDetails } from "@/lib/types";

const HOST = "booking-com.p.rapidapi.com";

function headers() {
    return {
        "x-rapidapi-host": HOST,
        "x-rapidapi-key": process.env.RAPIDAPI_KEY ?? "",
    };

}

async function get<T>(url: string, errorMessage: string): Promise<T> {
    const res = await fetch(url, { headers: headers() });
    if (!res.ok) throw new Error(`${errorMessage} (${res.status})`);
    return res.json()
}

export async function searchlocations(name: string): Promise<HotelLocation[]> {
    return get<HotelLocation[]>(
        `https://${HOST}/v1/hotels/locations?name=${encodeURIComponent(name)}&locale=en-gb`,
        "Failed to find location"
    );
}


export async function searchHotel(params: {
    destId: string;
    destType: string;
    checkin: string;
    checkout: string;
    adults: number;
}): Promise<Hotel[]> {
    const url = new URL(`https://${HOST}/v1/hotels/search`);
    url.searchParams.set("dest_id", params.destId);
    url.searchParams.set("dest_type", params.destType);
    url.searchParams.set("search_type", params.destType === "hotel" ? "hotel" : "city");
    url.searchParams.set("checkin_date", params.checkin);
    url.searchParams.set("checkout_date", params.checkout);
    url.searchParams.set("adults_number", String(params.adults));
    url.searchParams.set("room_number", "1");
    url.searchParams.set("locale", "en-gb");
    url.searchParams.set("filter_by_currency", "USD");
    url.searchParams.set("currency_code", "USD");
    url.searchParams.set("order_by", "popularity");
    url.searchParams.set("units", "metric");

    const data = await get<{ result?: Hotel[] }>(url.toString(), "Gagal mencari hotel");
    return (data.result ?? []).filter(
        (item) =>
            item.hotel_id != undefined && item.hotel_name != undefined && item.type === "property_card"
    )


}

export async function GetHotelDetail(
    hotelId : string,

): Promise<HotelDetails> {
    {
        return get <HotelDetails>(
            `https://${HOST}/v1/hotels/data?hotel_id=${encodeURIComponent(hotelId)}&locale=en-gb`,
            "gagal ambil detail hotel"
        )

    }
}
