import { getBooking } from "@/lib/Bookings";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    if (!id.trim()) {
        return Response.json({ error: "Kode booking wajib diisi" }, { status: 400 });
    }
    const booking = await getBooking(id.trim().toUpperCase());
    if (!booking) {
        return Response.json({ error: "Booking tidak ditemukan" }, { status: 400 });
    }
    return Response.json(booking);
}