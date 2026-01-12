import { NextRequest, NextResponse } from "next/server";
import { mkdirSync, writeFileSync } from "fs";
import { join } from "path";

export async function POST(request: NextRequest) {
  try {
    const { name } = await request.json();

    if (!name) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    const prototypePath = join(process.cwd(), "app/prototypes", name);
    mkdirSync(prototypePath, { recursive: true });

    // Create a basic page.tsx file
    const pageContent = `"use client";

import { useRouter } from "next/navigation";

export default function ${name.split("-").map((word: string) => word.charAt(0).toUpperCase() + word.slice(1)).join("")}Prototype() {
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this prototype?")) {
      return;
    }

    try {
      await fetch("/api/prototypes/${name}", {
        method: "DELETE",
      });
      router.push("/");
    } catch (err) {
      alert("Failed to delete prototype");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900">${name}</h1>
            <div className="flex gap-2">
              <button
                onClick={handleDelete}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md font-medium"
              >
                Delete
              </button>
              <button
                onClick={() => router.push("/")}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-md font-medium"
              >
                Back
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-gray-700">
              Start building your prototype here!
            </p>

            {/* Add your prototype components below */}
          </div>
        </div>
      </div>
    </div>
  );
}
`;

    writeFileSync(join(prototypePath, "page.tsx"), pageContent);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create prototype" }, { status: 500 });
  }
}
