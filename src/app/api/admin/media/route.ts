import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { MediaAsset } from "@/lib/cms/types";
import { readCMSData, writeCMSData } from "@/lib/cms/store";

export const dynamic = "force-dynamic";

export async function GET() {
  const assets = (await readCMSData<MediaAsset[]>("media_assets.json")) || [];
  return NextResponse.json({ success: true, assets });
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const category = (formData.get("category") as any) || "general";
    const altText = (formData.get("altText") as string) || "";

    if (!file) {
      return NextResponse.json({ success: false, error: "No file provided" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const mimeType = file.type || "application/octet-stream";

    const timestamp = Date.now();
    const sanitizedName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
    const uniqueFilename = `${timestamp}_${sanitizedName}`;

    // Default to a serverless-safe data URL so uploads work on Vercel's read-only filesystem
    let url = `data:${mimeType};base64,${buffer.toString("base64")}`;

    // On writable local filesystems, also persist under public/uploads
    try {
      const uploadsDir = path.join(process.cwd(), "public", "uploads");
      if (!fs.existsSync(uploadsDir)) {
        fs.mkdirSync(uploadsDir, { recursive: true });
      }
      fs.writeFileSync(path.join(uploadsDir, uniqueFilename), buffer);
      url = `/uploads/${uniqueFilename}`;
    } catch {
      // Expected on Vercel read-only filesystem; keep base64 data URL stored in Supabase
    }

    const asset: MediaAsset = {
      id: `media_${timestamp}`,
      filename: uniqueFilename,
      originalName: file.name,
      url,
      size: file.size,
      mimeType,
      category,
      altText: altText || file.name,
      uploadedAt: new Date().toISOString(),
    };

    const existing = (await readCMSData<MediaAsset[]>("media_assets.json")) || [];
    const assets = [asset, ...existing];
    await writeCMSData("media_assets.json", assets);

    return NextResponse.json({ success: true, asset });
  } catch (err: any) {
    console.error("Media upload error:", err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
