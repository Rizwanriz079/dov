import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { products as initialProducts } from "@/data/products";

const dataFilePath = path.join(process.cwd(), "data.json");

export async function GET() {
    if (!fs.existsSync(dataFilePath)) {
        fs.writeFileSync(dataFilePath, JSON.stringify(initialProducts, null, 2));
    }
    const data = fs.readFileSync(dataFilePath, "utf8");
    return NextResponse.json(JSON.parse(data));
}

export async function POST(request: Request) {
    const newProducts = await request.json();
    fs.writeFileSync(dataFilePath, JSON.stringify(newProducts, null, 2));
    return NextResponse.json({ success: true });
}
