"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Feature = {
  id: number;
  name: string;
  impact: number;
  effort: number;
};

export default function FeaturePrioritizationPrototype() {
  const router = useRouter();
  const [features, setFeatures] = useState<Feature[]>([
    { id: 1, name: "User authentication", impact: 9, effort: 5 },
    { id: 2, name: "Dark mode", impact: 4, effort: 2 },
    { id: 3, name: "API integration", impact: 8, effort: 7 },
    { id: 4, name: "Analytics dashboard", impact: 7, effort: 8 },
  ]);
  const [newFeature, setNewFeature] = useState({ name: "", impact: 5, effort: 5 });

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this prototype?")) return;
    try {
      await fetch("/api/prototypes/feature-prioritization", { method: "DELETE" });
      router.push("/");
    } catch (err) {
      alert("Failed to delete prototype");
    }
  };

  const addFeature = () => {
    if (!newFeature.name.trim()) return;
    setFeatures([...features, { ...newFeature, id: Date.now() }]);
    setNewFeature({ name: "", impact: 5, effort: 5 });
  };

  const removeFeature = (id: number) => {
    setFeatures(features.filter(f => f.id !== id));
  };

  const getQuadrant = (impact: number, effort: number) => {
    if (impact >= 7 && effort <= 5) return { label: "Quick Wins", color: "bg-green-100 border-green-300 text-green-800" };
    if (impact >= 7 && effort > 5) return { label: "Big Bets", color: "bg-blue-100 border-blue-300 text-blue-800" };
    if (impact < 7 && effort <= 5) return { label: "Fill-ins", color: "bg-yellow-100 border-yellow-300 text-yellow-800" };
    return { label: "Time Sinks", color: "bg-red-100 border-red-300 text-red-800" };
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Feature Prioritization Matrix</h1>
            <div className="flex gap-2">
              <button onClick={handleDelete} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md">
                Delete
              </button>
              <button onClick={() => router.push("/")} className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-md">
                Back
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Add Feature Form */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Add New Feature</h2>
              <input
                type="text"
                value={newFeature.name}
                onChange={(e) => setNewFeature({ ...newFeature, name: e.target.value })}
                placeholder="Feature name"
                className="w-full px-4 py-2 border rounded-md"
              />
              <div>
                <label className="block text-sm font-medium mb-1">Impact (1-10): {newFeature.impact}</label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={newFeature.impact}
                  onChange={(e) => setNewFeature({ ...newFeature, impact: Number(e.target.value) })}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Effort (1-10): {newFeature.effort}</label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={newFeature.effort}
                  onChange={(e) => setNewFeature({ ...newFeature, effort: Number(e.target.value) })}
                  className="w-full"
                />
              </div>
              <button onClick={addFeature} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md w-full">
                Add Feature
              </button>
            </div>

            {/* Features List */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Features ({features.length})</h2>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {features.map((feature) => {
                  const quadrant = getQuadrant(feature.impact, feature.effort);
                  return (
                    <div key={feature.id} className={`p-3 rounded-lg border-2 ${quadrant.color}`}>
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="font-medium">{feature.name}</div>
                          <div className="text-sm mt-1">
                            Impact: {feature.impact} | Effort: {feature.effort}
                          </div>
                          <div className="text-xs font-semibold mt-1">{quadrant.label}</div>
                        </div>
                        <button
                          onClick={() => removeFeature(feature.id)}
                          className="text-red-600 hover:text-red-800 ml-2"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t">
            <h3 className="font-semibold mb-3">Priority Framework:</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
              <div className="p-3 rounded bg-green-100 border-2 border-green-300">
                <div className="font-semibold text-green-800">🎯 Quick Wins</div>
                <div className="text-green-700">High Impact, Low Effort</div>
              </div>
              <div className="p-3 rounded bg-blue-100 border-2 border-blue-300">
                <div className="font-semibold text-blue-800">🚀 Big Bets</div>
                <div className="text-blue-700">High Impact, High Effort</div>
              </div>
              <div className="p-3 rounded bg-yellow-100 border-2 border-yellow-300">
                <div className="font-semibold text-yellow-800">⚡ Fill-ins</div>
                <div className="text-yellow-700">Low Impact, Low Effort</div>
              </div>
              <div className="p-3 rounded bg-red-100 border-2 border-red-300">
                <div className="font-semibold text-red-800">⛔ Time Sinks</div>
                <div className="text-red-700">Low Impact, High Effort</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
