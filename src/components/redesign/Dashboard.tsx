"use client";

import Icon from "./Icon";

export default function Dashboard({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-gray-50 flex overflow-hidden">
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col h-screen sticky top-0">
        <div className="p-6 border-b border-gray-100 flex items-center gap-3">
          <div className="bg-brand-500 text-white p-1.5 rounded-lg">
            <Icon name="leaf" className="w-5 h-5" />
          </div>
          <span className="font-bold text-lg text-gray-900">Mandi Mitra</span>
        </div>
        <nav className="p-4 flex-1 space-y-1">
          {["Dashboard", "Market Intelligence", "Farm Analytics", "Supply Chain"].map(
            (item, i) => (
              <button
                key={i}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-colors ${i === 0 ? "bg-brand-50 text-brand-700" : "text-gray-600 hover:bg-gray-50"}`}
              >
                <Icon
                  name={i === 0 ? "home" : i === 1 ? "barChart" : "leaf"}
                  className="w-5 h-5"
                />
                {item}
              </button>
            ),
          )}
        </nav>
        <div className="p-4 border-t border-gray-100">
          <button
            onClick={onBack}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-500 hover:bg-gray-50 rounded-xl transition-colors"
          >
            <Icon name="arrowRight" className="w-5 h-5 transform rotate-180" />
            Back to Website
          </button>
        </div>
      </aside>

      <main className="flex-1 h-screen overflow-y-auto">
        <header className="bg-white border-b border-gray-200 p-4 md:p-6 flex justify-between items-center sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button
              aria-label="Back to website"
              onClick={onBack}
              className="md:hidden text-gray-500"
            >
              <Icon name="arrowRight" className="w-6 h-6 transform rotate-180" />
            </button>
            <h1 className="text-xl md:text-2xl font-bold text-gray-900">
              Overview Dashboard
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <button
              aria-label="Settings"
              className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
            >
              <Icon name="settings" className="w-5 h-5" />
            </button>
            <div className="w-10 h-10 rounded-full bg-brand-100 border-2 border-brand-500 flex items-center justify-center text-brand-700 font-bold">
              JS
            </div>
          </div>
        </header>

        <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto">
          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 flex gap-4 items-start">
            <div className="bg-blue-100 text-blue-600 p-2 rounded-full mt-1">
              <Icon name="leaf" className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-blue-900">
                Optimal Planting Window Open
              </h4>
              <p className="text-sm text-blue-700 mt-1">
                Soil moisture levels in Sector 4-A have reached the 72%
                threshold. Conditions are optimal for wheat sowing for the next
                48 hours.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: "Total Yield Est.",
                value: "24,500 kg",
                trend: "+12%",
                color: "text-brand-600",
              },
              {
                title: "Resource Efficiency",
                value: "94%",
                trend: "+2.1%",
                color: "text-brand-600",
              },
              {
                title: "Active Sensors",
                value: "1,204",
                trend: "Online",
                color: "text-blue-600",
              },
              {
                title: "Water Usage",
                value: "450 kL",
                trend: "-15%",
                color: "text-emerald-600",
              },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm"
              >
                <h3 className="text-sm font-medium text-gray-500 mb-2">
                  {stat.title}
                </h3>
                <div className="flex items-end justify-between">
                  <span className="text-2xl md:text-3xl font-bold text-gray-900">
                    {stat.value}
                  </span>
                  <span className={`text-sm font-bold ${stat.color}`}>
                    {stat.trend}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm lg:col-span-2 min-h-[300px] flex flex-col">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Crop Health Index vs Time
              </h3>
              <div className="flex-1 flex items-end gap-2 pb-4 pt-10 px-4 border-b border-l border-gray-100 relative">
                <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-400 pb-4">
                  <span>100</span>
                  <span>75</span>
                  <span>50</span>
                  <span>25</span>
                  <span>0</span>
                </div>
                {[40, 55, 45, 70, 85, 80, 95, 90, 100, 95, 85, 90].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-brand-100 hover:bg-brand-500 transition-colors rounded-t-sm group relative"
                    style={{ height: `${h}%` }}
                  >
                    <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded pointer-events-none transition-opacity">
                      {h}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-xs text-gray-400 mt-2 pl-4">
                <span>Jan</span>
                <span>Mar</span>
                <span>May</span>
                <span>Jul</span>
                <span>Sep</span>
                <span>Nov</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Recent Alerts
              </h3>
              <div className="space-y-4 flex-1 overflow-y-auto no-scrollbar">
                {[
                  {
                    type: "warning",
                    msg: "Low moisture detected in Sector 2",
                    time: "10 min ago",
                  },
                  {
                    type: "success",
                    msg: "Automated irrigation cycle complete",
                    time: "1 hr ago",
                  },
                  {
                    type: "info",
                    msg: "Weekly performance report generated",
                    time: "3 hrs ago",
                  },
                  {
                    type: "warning",
                    msg: "High temperature forecast for tomorrow",
                    time: "5 hrs ago",
                  },
                  {
                    type: "success",
                    msg: "System calibration successful",
                    time: "1 day ago",
                  },
                ].map((alert, i) => (
                  <div
                    key={i}
                    className="flex gap-3 items-start pb-4 border-b border-gray-50 last:border-0"
                  >
                    <div
                      className={`mt-0.5 w-2 h-2 rounded-full flex-shrink-0 ${alert.type === "warning" ? "bg-orange-500" : alert.type === "success" ? "bg-brand-500" : "bg-blue-500"}`}
                    ></div>
                    <div>
                      <p className="text-sm text-gray-800">{alert.msg}</p>
                      <span className="text-xs text-gray-400">{alert.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
