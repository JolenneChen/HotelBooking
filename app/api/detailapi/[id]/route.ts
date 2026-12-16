import { GetHotelDetail } from "@/lib/api";

export async function GET(request: Request,
    { params }: { params: Promise<{ id: string }> }

) {
    const { id } = await params;
    if (!id.trim()) {
        return Response.json({ error: "hotel_id wajib diisi" }, { status: 400 })
    }
    try {
        const hotel = await GetHotelDetail(id)
        return Response.json(hotel)
    }
    catch (error) {
        return Response.json(
            {
                error:
                    error instanceof Error
                        ? error.message
                        : "Gagal mengambil detail hotel."

            },
            { status: 500 }
        )
    }
}