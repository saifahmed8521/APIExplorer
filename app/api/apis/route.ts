import { connectDB } from "@/lib/db";
import Api from "@/models/api.model";

export async function GET() {
  await connectDB();

  const apis = await Api.find()
    .lean()
    .select("name description category auth https cors link baseUrl isTestable tags");

  return Response.json({ success: true, data: apis });
}