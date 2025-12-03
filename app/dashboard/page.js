"use client";

export default function DashboardPage() {
  return (
    <div className="space-y-4">

      <h2 className="text-2xl font-bold text-gray-800">Welcome Back!</h2>

      {/* Quick stats cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-xl shadow">
          <h3 className="text-gray-500 text-sm">Students</h3>
          <p className="text-2xl font-bold text-gray-800 mt-2">-</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow">
          <h3 className="text-gray-500 text-sm">Teachers</h3>
          <p className="text-2xl font-bold text-gray-800 mt-2">-</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow">
          <h3 className="text-gray-500 text-sm">Attendance</h3>
          <p className="text-2xl font-bold text-gray-800 mt-2">-</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow">
          <h3 className="text-gray-500 text-sm">Fees Collected</h3>
          <p className="text-2xl font-bold text-gray-800 mt-2">-</p>
        </div>
      </div>

      {/* Recent activity */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Recent Activity</h3>
        <ul className="space-y-2">
          <li className="bg-white p-3 rounded-xl shadow flex justify-between">
            <span>New student registered</span>
            <span className="text-gray-500 text-sm">2h ago</span>
          </li>
          <li className="bg-white p-3 rounded-xl shadow flex justify-between">
            <span>Monthly fees collected</span>
            <span className="text-gray-500 text-sm">5h ago</span>
          </li>
          <li className="bg-white p-3 rounded-xl shadow flex justify-between">
            <span>Exam routine uploaded</span>
            <span className="text-gray-500 text-sm">1d ago</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
