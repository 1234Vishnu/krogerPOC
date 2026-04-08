import { customerService } from "../services/customerService";

export async function loader({ request }: any) {
    const url = new URL(request.url);
    const name = url.searchParams.get("name") ?? undefined;

    return customerService.list(name);
}

export async function action({ request }: any) {
    if (request.method === "POST") {
        const body = await request.json().catch(() => null);
        const name = body?.name?.toString().trim();

        if (!name) {
            return Response.json({ error: "Invalid payload" }, { status: 400 });
        }

        await customerService.create(name);
        return Response.json({ success: true });
    }

    if (request.method === "PUT") {
        const body = await request.json().catch(() => null);
        const id = Number(body?.id);
        const name = body?.name?.toString().trim();

        if (!Number.isInteger(id) || id <= 0 || !name) {
            return Response.json({ error: "Invalid payload" }, { status: 400 });
        }

        const updated = await customerService.update(id, name);
        if (!updated) {
            return Response.json({ error: "Customer not found" }, { status: 404 });
        }

        return Response.json({ success: true });
    }

    if (request.method === "DELETE") {
        const body = await request.json().catch(() => null);
        const id = Number(body?.id);

        if (!Number.isInteger(id) || id <= 0) {
            return Response.json({ error: "Invalid id" }, { status: 400 });
        }

        const deleted = await customerService.remove(id);
        if (!deleted) {
            return Response.json({ error: "Customer not found" }, { status: 404 });
        }

        return Response.json({ success: true });
    }

    return Response.json({ error: "Method not allowed" }, { status: 405 });
}