import { searchlocations } from "@/lib/api";

export async function GET(request:Request) {
    const name = new URL(request.url).searchParams.get("name");
    if (!name){
        return Response.json({error: "add name, example ?name=Jakarta"},{
            status: 400
        });

    }
    try{
        const locations = await searchlocations(name);
        return Response.json(locations);
    }catch(error){
        return Response.json(
            {error:error instanceof Error ? error.message: "failed to find"},
            {status:500}
        )
    }
}