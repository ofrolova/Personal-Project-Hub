import Link from "next/link";
import { readdirSync } from "fs";
import { join } from "path";

export default function Home() {
  // Read documents from /docs folder
  let documents: string[] = [];
  try {
    const docsPath = join(process.cwd(), "docs");
    documents = readdirSync(docsPath).filter(file => file.endsWith(".md"));
  } catch {
    // docs folder doesn't exist yet
  }

  // Read prototypes from /app/prototypes folder
  let prototypes: string[] = [];
  try {
    const prototypesPath = join(process.cwd(), "app/prototypes");
    prototypes = readdirSync(prototypesPath, { withFileTypes: true })
      .filter(dirent => dirent.isDirectory())
      .map(dirent => dirent.name);
  } catch {
    // prototypes folder doesn't exist yet
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Personal Project Hub
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Welcome Section */}
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            Your Workspace for Ideas & Demos
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Create markdown documentation and build interactive React prototypes, all in one place.
            Perfect for PRDs, technical specs, and quick proof-of-concepts.
          </p>
        </div>

        {/* How It Works */}
        <div className="mb-12 bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-slate-200">
          <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <span className="text-2xl">💡</span> How It Works
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                <span className="text-xl">📝</span> Documents
              </h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>Write PRDs, notes, and specs in markdown</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>Edit in browser with live preview</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>Files saved in <code className="bg-slate-100 px-1 rounded">/docs</code> folder</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>Share URLs with your team</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                <span className="text-xl">🚀</span> Prototypes
              </h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-1">•</span>
                  <span>Click "+ New Prototype" and enter a name</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-1">•</span>
                  <span>A new folder is created automatically</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-1">•</span>
                  <span>Add your React code in the generated file</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-1">•</span>
                  <span>Visit the link to see it live (auto-reloads on save)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Documents Card */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200 p-8 hover:shadow-xl transition-shadow">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-2xl">
                  📝
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-800">Documents</h2>
                  <p className="text-sm text-slate-500">Markdown notes & specs</p>
                </div>
              </div>
              <Link
                href="/documents/new"
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-md hover:shadow-lg transition-all"
              >
                + New Doc
              </Link>
            </div>
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {documents.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-4xl mb-3">📄</div>
                  <p className="text-slate-500 text-sm">No documents yet</p>
                  <p className="text-slate-400 text-xs mt-1">Click "+ New Doc" to get started</p>
                </div>
              ) : (
                documents.map((doc) => {
                  const docName = doc.replace(".md", "");
                  return (
                    <Link
                      key={doc}
                      href={`/documents/${encodeURIComponent(docName)}`}
                      className="group block p-4 rounded-lg border-2 border-slate-200 hover:border-blue-400 hover:bg-blue-50 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-lg">📄</span>
                        <span className="font-medium text-slate-700 group-hover:text-blue-700">
                          {decodeURIComponent(docName)}
                        </span>
                      </div>
                    </Link>
                  );
                })
              )}
            </div>
          </div>

          {/* Prototypes Card */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200 p-8 hover:shadow-xl transition-shadow">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center text-2xl">
                  🚀
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-800">Prototypes</h2>
                  <p className="text-sm text-slate-500">Interactive React demos</p>
                </div>
              </div>
              <Link
                href="/prototypes/new"
                className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-md hover:shadow-lg transition-all"
              >
                + New Prototype
              </Link>
            </div>
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {prototypes.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-4xl mb-3">⚡</div>
                  <p className="text-slate-500 text-sm">No prototypes yet</p>
                  <p className="text-slate-400 text-xs mt-1">Click "+ New Prototype" to create one</p>
                </div>
              ) : (
                prototypes.map((prototype) => (
                  <Link
                    key={prototype}
                    href={`/prototypes/${prototype}`}
                    className="group block p-4 rounded-lg border-2 border-slate-200 hover:border-emerald-400 hover:bg-emerald-50 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg">⚡</span>
                      <span className="font-medium text-slate-700 group-hover:text-emerald-700">
                        {prototype}
                      </span>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Footer Tips */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="bg-blue-50/50 backdrop-blur-sm rounded-xl p-6 border border-blue-100">
            <div className="text-2xl mb-2">✍️</div>
            <h4 className="font-semibold text-slate-800 mb-1">Share Documents</h4>
            <p className="text-sm text-slate-600">Copy the URL to share docs with your team</p>
          </div>
          <div className="bg-purple-50/50 backdrop-blur-sm rounded-xl p-6 border border-purple-100">
            <div className="text-2xl mb-2">🔗</div>
            <h4 className="font-semibold text-slate-800 mb-1">Demo Live</h4>
            <p className="text-sm text-slate-600">Share prototype URLs in meetings</p>
          </div>
        </div>
      </div>
    </div>
  );
}
