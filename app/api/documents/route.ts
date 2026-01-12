import { NextRequest, NextResponse } from "next/server";
import { writeFileSync } from "fs";
import { join } from "path";

export async function POST(request: NextRequest) {
  try {
    const { name } = await request.json();

    if (!name) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    const docsPath = join(process.cwd(), "docs");
    const filePath = join(docsPath, `${name}.md`);

    // Create empty markdown file
    writeFileSync(filePath, "# " + name + "\n\nStart writing your document here...");

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create document" }, { status: 500 });
  }
}
