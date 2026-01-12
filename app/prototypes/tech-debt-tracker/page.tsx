"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type DebtItem = {
  id: number;
  title: string;
  area: string;
  severity: "Low" | "Medium" | "High" | "Critical";
  effort: number;
  status: "Identified" | "Planned" | "In Progress" | "Resolved";
};

export default function TechDebtTrackerPrototype() {
  const router = useRouter();
  const [items, setItems] = useState<DebtItem[]>([
    { id: 1, title: "Outdated dependencies", area: "Infrastructure", severity: "High", effort: 8, status: "Planned" },
    { id: 2, title: "Missing test coverage", area: "Backend", severity: "Medium", effort: 13, status: "In Progress" },
    { id: 3, title: "Hardcoded configurations", area: "Frontend", severity: "Low", effort: 3, status: "Identified" },
  ]);
  const [newItem, setNewItem] = useState<Partial<DebtItem>>({
    title: "",
    area: "Backend",
    severity: "Medium",
    effort: 5,
    status: "Identified",
  });

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this prototype?")) return;
    try {
      await fetch("/api/prototypes/tech-debt-tracker", { method: "DELETE" });
      router.push("/");
    } catch (err) {
      alert("Failed to delete prototype");
    }
  };

  const addItem = () => {
    if (!newItem.title?.trim()) return;
    setItems([...items, { ...newItem, id: Date.now() } as DebtItem]);
    setNewItem({ title: "", area: "Backend", severity: "Medium", effort: 5, status: "Identified" });
  };

  const updateStatus = (id: number, status: DebtItem["status"]) => {
    setItems(items.map(item => item.id === id ? { ...item, status } : item));
  };

  const removeItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "Critical": return "bg-red-100 border-red-400 text-red-800";
      case "High": return "bg-orange-100 border-orange-400 text-orange-800";
      case "Medium": return "bg-yellow-100 border-yellow-400 text-yellow-800";
      case "Low": return "bg-green-100 border-green-400 text-green-800";
      default: return "bg-gray-100 border-gray-400 text-gray-800";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Resolved": return "bg-green-500";
      case "In Progress": return "bg-blue-500";
      case "Planned": return "bg-yellow-500";
      case "Identified": return "bg-gray-400";
      default: return "bg-gray-400";
    }
  };

  const totalEffort = items.reduce((sum, item) => sum + item.effort, 0);
  const criticalCount = items.filter(item => item.severity === "Critical").length;
  const resolvedCount = items.filter(item => item.status === "Resolved").length;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Technical Debt Tracker</h1>
            <div className="flex gap-2">
              <button onClick={handleDelete} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md">
                Delete
              </button>
              <button onClick={() => router.push("/")} className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-md">
                Back
              </button>
            </div>
          </div>

          {/* Metrics */}
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <div className="bg-purple-50 p-4 rounded-lg border-2 border-purple-200">
              <div className="text-sm text-purple-600 font-medium">Total Items</div>
              <div className="text-2xl font-bold text-purple-900">{items.length}</div>
            </div>
            <div className="bg-red-50 p-4 rounded-lg border-2 border-red-200">
              <div className="text-sm text-red-600 font-medium">Critical Issues</div>
              <div className="text-2xl font-bold text-red-900">{criticalCount}</div>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
              <div className="text-sm text-blue-600 font-medium">Total Effort</div>
              <div className="text-2xl font-bold text-blue-900">{totalEffort}h</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg border-2 border-green-200">
              <div className="text-sm text-green-600 font-medium">Resolved</div>
              <div className="text-2xl font-bold text-green-900">{resolvedCount}</div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Add Debt Item */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Add Technical Debt</h2>
              <input
                type="text"
                value={newItem.title}
                onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                placeholder="Describe the technical debt"
                className="w-full px-4 py-2 border rounded-md"
              />
              <select
                value={newItem.area}
                onChange={(e) => setNewItem({ ...newItem, area: e.target.value })}
                className="w-full px-4 py-2 border rounded-md"
              >
                <option>Backend</option>
                <option>Frontend</option>
                <option>Infrastructure</option>
                <option>Database</option>
                <option>DevOps</option>
              </select>
              <select
                value={newItem.severity}
                onChange={(e) => setNewItem({ ...newItem, severity: e.target.value as DebtItem["severity"] })}
                className="w-full px-4 py-2 border rounded-md"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Critical</option>
              </select>
              <div>
                <label className="block text-sm font-medium mb-1">Estimated Effort (hours): {newItem.effort}</label>
                <input
                  type="number"
                  value={newItem.effort}
                  onChange={(e) => setNewItem({ ...newItem, effort: Number(e.target.value) })}
                  className="w-full px-4 py-2 border rounded-md"
                  min="1"
                />
              </div>
              <button onClick={addItem} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md w-full">
                Add Debt Item
              </button>
            </div>

            {/* Debt Items List */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Debt Items</h2>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className={`p-4 rounded-lg border-2 ${getSeverityColor(item.severity)}`}>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="font-semibold">{item.title}</div>
                        <div className="text-sm mt-1">
                          {item.area} • {item.severity} • {item.effort}h
                        </div>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="text-red-600 hover:text-red-800">
                        ✕
                      </button>
                    </div>
                    <div className="flex gap-1 mt-3">
                      {(["Identified", "Planned", "In Progress", "Resolved"] as const).map((status) => (
                        <button
                          key={status}
                          onClick={() => updateStatus(item.id, status)}
                          className={`flex-1 py-1 px-2 text-xs rounded ${
                            item.status === status
                              ? `${getStatusColor(status)} text-white font-medium`
                              : "bg-gray-200 text-gray-600"
                          }`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm text-blue-800">
            <strong>📊 Best Practice:</strong> Allocate 15-20% of sprint capacity to address technical debt regularly.
          </div>
        </div>
      </div>
    </div>
  );
}
