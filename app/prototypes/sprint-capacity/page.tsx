"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type TeamMember = {
  id: number;
  name: string;
  capacity: number;
  allocated: number;
};

export default function SprintCapacityPrototype() {
  const router = useRouter();
  const [sprintLength, setSprintLength] = useState(10);
  const [team, setTeam] = useState<TeamMember[]>([
    { id: 1, name: "Alice (Backend)", capacity: 40, allocated: 32 },
    { id: 2, name: "Bob (Frontend)", capacity: 40, allocated: 38 },
    { id: 3, name: "Charlie (Fullstack)", capacity: 35, allocated: 30 },
  ]);
  const [newMember, setNewMember] = useState({ name: "", capacity: 40 });

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this prototype?")) return;
    try {
      await fetch("/api/prototypes/sprint-capacity", { method: "DELETE" });
      router.push("/");
    } catch (err) {
      alert("Failed to delete prototype");
    }
  };

  const addMember = () => {
    if (!newMember.name.trim()) return;
    setTeam([...team, { ...newMember, id: Date.now(), allocated: 0 }]);
    setNewMember({ name: "", capacity: 40 });
  };

  const updateAllocated = (id: number, allocated: number) => {
    setTeam(team.map(m => m.id === id ? { ...m, allocated } : m));
  };

  const removeMember = (id: number) => {
    setTeam(team.filter(m => m.id !== id));
  };

  const totalCapacity = team.reduce((sum, m) => sum + m.capacity, 0);
  const totalAllocated = team.reduce((sum, m) => sum + m.allocated, 0);
  const remaining = totalCapacity - totalAllocated;
  const utilizationRate = totalCapacity > 0 ? Math.round((totalAllocated / totalCapacity) * 100) : 0;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Sprint Capacity Planner</h1>
            <div className="flex gap-2">
              <button onClick={handleDelete} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md">
                Delete
              </button>
              <button onClick={() => router.push("/")} className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-md">
                Back
              </button>
            </div>
          </div>

          {/* Sprint Summary */}
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
              <div className="text-sm text-blue-600 font-medium">Sprint Length</div>
              <div className="text-2xl font-bold text-blue-900">{sprintLength} days</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg border-2 border-green-200">
              <div className="text-sm text-green-600 font-medium">Total Capacity</div>
              <div className="text-2xl font-bold text-green-900">{totalCapacity}h</div>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg border-2 border-orange-200">
              <div className="text-sm text-orange-600 font-medium">Allocated</div>
              <div className="text-2xl font-bold text-orange-900">{totalAllocated}h</div>
            </div>
            <div className={`p-4 rounded-lg border-2 ${remaining >= 0 ? 'bg-purple-50 border-purple-200' : 'bg-red-50 border-red-200'}`}>
              <div className={`text-sm font-medium ${remaining >= 0 ? 'text-purple-600' : 'text-red-600'}`}>
                {remaining >= 0 ? 'Remaining' : 'Overallocated'}
              </div>
              <div className={`text-2xl font-bold ${remaining >= 0 ? 'text-purple-900' : 'text-red-900'}`}>
                {Math.abs(remaining)}h
              </div>
            </div>
          </div>

          {/* Utilization Bar */}
          <div className="mb-8">
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium">Team Utilization</span>
              <span className="text-sm font-bold">{utilizationRate}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-6">
              <div
                className={`h-6 rounded-full ${utilizationRate <= 80 ? 'bg-green-500' : utilizationRate <= 100 ? 'bg-yellow-500' : 'bg-red-500'}`}
                style={{ width: `${Math.min(utilizationRate, 100)}%` }}
              ></div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Add Team Member */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Add Team Member</h2>
              <input
                type="text"
                value={newMember.name}
                onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                placeholder="Name & Role"
                className="w-full px-4 py-2 border rounded-md"
              />
              <div>
                <label className="block text-sm font-medium mb-1">Capacity (hours): {newMember.capacity}</label>
                <input
                  type="number"
                  value={newMember.capacity}
                  onChange={(e) => setNewMember({ ...newMember, capacity: Number(e.target.value) })}
                  className="w-full px-4 py-2 border rounded-md"
                  min="0"
                />
              </div>
              <button onClick={addMember} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md w-full">
                Add Member
              </button>
            </div>

            {/* Team List */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Team Members ({team.length})</h2>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {team.map((member) => {
                  const usage = member.capacity > 0 ? Math.round((member.allocated / member.capacity) * 100) : 0;
                  return (
                    <div key={member.id} className="p-3 border-2 rounded-lg bg-gray-50">
                      <div className="flex justify-between items-start mb-2">
                        <div className="font-medium">{member.name}</div>
                        <button onClick={() => removeMember(member.id)} className="text-red-600 hover:text-red-800">
                          ✕
                        </button>
                      </div>
                      <div className="text-sm text-gray-600 mb-2">
                        Capacity: {member.capacity}h | Allocated: {member.allocated}h ({usage}%)
                      </div>
                      <input
                        type="range"
                        min="0"
                        max={member.capacity}
                        value={member.allocated}
                        onChange={(e) => updateAllocated(member.id, Number(e.target.value))}
                        className="w-full"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-gray-100 rounded-lg text-sm text-gray-700">
            <strong>💡 Pro Tip:</strong> Plan for 70-80% capacity to account for meetings, code reviews, and unexpected issues.
          </div>
        </div>
      </div>
    </div>
  );
}
