import { NextRequest, NextResponse } from "next/server";
import { rmSync } from "fs";
import { join } from "path";

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ name: string }> }
) {
  try {
    const { name } = await params;
    const prototypePath = join(process.cwd(), "app/prototypes", name);

    rmSync(prototypePath, { recursive: true, force: true });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete prototype" }, { status: 500 });
  }
}
