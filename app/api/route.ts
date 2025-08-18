import { fetchLatestInvoices } from "@/app/lib/data";

export async function GET() {
    const latestInvoices = await fetchLatestInvoices();
    return new Response("Latest invoices fetched successfully");
}