export interface HotelLocation{
    dest_id : string;
    name:string;
    label:string;
    country : string;
    city_name? : string;
    dest_type : string;
    image_url?: string;
    nr_hotels?:number;

}

export interface Hotel{
    hotel_id : number;
    hotel_name: string;
    address?:string;
    city?:string;
    country?:string;
    min_photo_url?:string;
    max_photo_url?:string;
    review_score?:string;
    review_nr?:number;
    review_score_word?:string;
    min_total_prize?: number;
    currencycode?:string;
    url?:string;
    accommodation_type_name?:string;
    distance_to_cc_formatted?:string;
    available_rooms?:number
}

export interface HotelDetails{
hotel_id:number;
name:string;
address?:string;
city?:string;
country?:string;
main_photo_url?:string;
review_score?:number;
review_score_word?:string;
class?:number;
checkin?:{from?:string;to?:string};
checkout?:{from?:string;to?:string};
url?:string;
}

export interface Booking{
    id:string;
    hotelId: number;
    hotelName:string;
    hotelAddress:string;
    guestName:string;
    guestEmail: string;
    guests:number;
    checkin:string;
    checkout : string;
    nights: number;
    totalPrize: number;
    currency: string;
    createdAt:string;
}

