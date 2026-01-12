import { NextRequest, NextResponse } from "next/server";
import { readFileSync, writeFileSync } from "fs";
import { join } from "path";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ name: string }> }
) {
  try {
    const { name } = await params;
    const docsPath = join(process.cwd(), "docs");
    const filePath = join(docsPath, `${name}.md`);

    const content = readFileSync(filePath, "utf-8");

    return NextResponse.json({ content });
  } catch (error) {
    return NextResponse.json({ content: "" }, { status: 200 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ name: string }> }
) {
  try {
    const { name } = await params;
    const { content } = await request.json();

    const docsPath = join(process.cwd(), "docs");
    const filePath = join(docsPath, `${name}.md`);

    writeFileSync(filePath, content);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to save document" }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ name: string }> }
) {
  try {
    const { name } = await params;
    const { unlinkSync } = await import("fs");
    const docsPath = join(process.cwd(), "docs");
    const filePath = join(docsPath, `${name}.md`);

    unlinkSync(filePath);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete document" }, { status: 500 });
  }
}
