"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Milestone = {
  id: number;
  name: string;
  date: string;
  status: "Planned" | "In Progress" | "Completed" | "At Risk";
  features: string[];
};

export default function ReleaseRoadmapPrototype() {
  const router = useRouter();
  const [milestones, setMilestones] = useState<Milestone[]>([
    {
      id: 1,
      name: "MVP Launch",
      date: "2026-02-15",
      status: "Completed",
      features: ["User auth", "Basic dashboard", "API integration"],
    },
    {
      id: 2,
      name: "Beta Release",
      date: "2026-03-30",
      status: "In Progress",
      features: ["Advanced analytics", "Mobile app", "Payment system"],
    },
    {
      id: 3,
      name: "V1.0 GA",
      date: "2026-05-15",
      status: "Planned",
      features: ["Enterprise features", "SSO", "Advanced reporting"],
    },
  ]);
  const [newMilestone, setNewMilestone] = useState({
    name: "",
    date: "",
    status: "Planned" as Milestone["status"],
    features: "",
  });

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this prototype?")) return;
    try {
      await fetch("/api/prototypes/release-roadmap", { method: "DELETE" });
      router.push("/");
    } catch (err) {
      alert("Failed to delete prototype");
    }
  };

  const addMilestone = () => {
    if (!newMilestone.name.trim() || !newMilestone.date) return;
    const features = newMilestone.features.split(",").map((f) => f.trim()).filter(Boolean);
    setMilestones([
      ...milestones,
      {
        id: Date.now(),
        name: newMilestone.name,
        date: newMilestone.date,
        status: newMilestone.status,
        features,
      },
    ]);
    setNewMilestone({ name: "", date: "", status: "Planned", features: "" });
  };

  const updateStatus = (id: number, status: Milestone["status"]) => {
    setMilestones(milestones.map((m) => (m.id === id ? { ...m, status } : m)));
  };

  const removeMilestone = (id: number) => {
    setMilestones(milestones.filter((m) => m.id !== id));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed": return "bg-green-100 border-green-400 text-green-800";
      case "In Progress": return "bg-blue-100 border-blue-400 text-blue-800";
      case "At Risk": return "bg-red-100 border-red-400 text-red-800";
      case "Planned": return "bg-gray-100 border-gray-400 text-gray-700";
      default: return "bg-gray-100 border-gray-400 text-gray-700";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Completed": return "✓";
      case "In Progress": return "⟳";
      case "At Risk": return "⚠";
      case "Planned": return "○";
      default: return "○";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const sortedMilestones = [...milestones].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  const completedCount = milestones.filter((m) => m.status === "Completed").length;
  const atRiskCount = milestones.filter((m) => m.status === "At Risk").length;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Release Roadmap</h1>
            <div className="flex gap-2">
              <button onClick={handleDelete} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md">
                Delete
              </button>
              <button onClick={() => router.push("/")} className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-md">
                Back
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
              <div className="text-sm text-blue-600 font-medium">Total Milestones</div>
              <div className="text-2xl font-bold text-blue-900">{milestones.length}</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg border-2 border-green-200">
              <div className="text-sm text-green-600 font-medium">Completed</div>
              <div className="text-2xl font-bold text-green-900">{completedCount}</div>
            </div>
            <div className="bg-red-50 p-4 rounded-lg border-2 border-red-200">
              <div className="text-sm text-red-600 font-medium">At Risk</div>
              <div className="text-2xl font-bold text-red-900">{atRiskCount}</div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Add Milestone */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Add Milestone</h2>
              <input
                type="text"
                value={newMilestone.name}
                onChange={(e) => setNewMilestone({ ...newMilestone, name: e.target.value })}
                placeholder="Milestone name"
                className="w-full px-4 py-2 border rounded-md"
              />
              <input
                type="date"
                value={newMilestone.date}
                onChange={(e) => setNewMilestone({ ...newMilestone, date: e.target.value })}
                className="w-full px-4 py-2 border rounded-md"
              />
              <select
                value={newMilestone.status}
                onChange={(e) => setNewMilestone({ ...newMilestone, status: e.target.value as Milestone["status"] })}
                className="w-full px-4 py-2 border rounded-md"
              >
                <option>Planned</option>
                <option>In Progress</option>
                <option>At Risk</option>
                <option>Completed</option>
              </select>
              <textarea
                value={newMilestone.features}
                onChange={(e) => setNewMilestone({ ...newMilestone, features: e.target.value })}
                placeholder="Features (comma-separated)"
                className="w-full px-4 py-2 border rounded-md"
                rows={3}
              />
              <button onClick={addMilestone} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md w-full">
                Add Milestone
              </button>
            </div>

            {/* Timeline */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Timeline</h2>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {sortedMilestones.map((milestone, index) => (
                  <div key={milestone.id} className="relative">
                    {/* Timeline line */}
                    {index < sortedMilestones.length - 1 && (
                      <div className="absolute left-6 top-12 bottom-0 w-0.5 bg-gray-300"></div>
                    )}

                    <div className={`p-4 rounded-lg border-2 ${getStatusColor(milestone.status)}`}>
                      <div className="flex items-start gap-3">
                        <div className="text-2xl">{getStatusBadge(milestone.status)}</div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <div>
                              <div className="font-semibold text-lg">{milestone.name}</div>
                              <div className="text-sm mt-1">{formatDate(milestone.date)}</div>
                            </div>
                            <button onClick={() => removeMilestone(milestone.id)} className="text-red-600 hover:text-red-800">
                              ✕
                            </button>
                          </div>
                          <div className="mt-2">
                            <div className="text-xs font-medium mb-1">Features:</div>
                            <div className="flex flex-wrap gap-1">
                              {milestone.features.map((feature, idx) => (
                                <span key={idx} className="text-xs bg-white px-2 py-1 rounded">
                                  {feature}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="flex gap-1 mt-3">
                            {(["Planned", "In Progress", "At Risk", "Completed"] as const).map((status) => (
                              <button
                                key={status}
                                onClick={() => updateStatus(milestone.id, status)}
                                className={`text-xs py-1 px-2 rounded ${
                                  milestone.status === status
                                    ? "bg-gray-800 text-white font-medium"
                                    : "bg-white text-gray-600"
                                }`}
                              >
                                {status}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-purple-50 rounded-lg text-sm text-purple-800">
            <strong>🗓️ Tip:</strong> Keep stakeholders updated by sharing this roadmap URL. Update statuses regularly in standup meetings.
          </div>
        </div>
      </div>
    </div>
  );
}
