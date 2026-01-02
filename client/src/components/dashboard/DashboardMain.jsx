"use client"

import { useNavigate } from "react-router-dom"
import { LineChart, Line, BarChart, Bar, ResponsiveContainer } from "recharts"

export default function MainDashboard() {
  const navigate = useNavigate()

  const earningsData = [
    { value: 8000 },
    { value: 12000 },
    { value: 10000 },
    { value: 11000 },
    { value: 9000 },
    { value: 11500 },
    { value: 13000 },
    { value: 11000 },
    { value: 9500 },
    { value: 7000 },
    { value: 10000 },
    { value: 12500 },
  ]

  const contentData = [
    { value: 8000 },
    { value: 7500 },
    { value: 11000 },
    { value: 10500 },
    { value: 13000 },
    { value: 15000 },
    { value: 14000 },
  ]

  const stats = [
    { label: "Total Earnings", value: "$12,500", change: "+10%", positive: true },
    { label: "Subscribers", value: "3,200", change: "+5%", positive: true },
    { label: "Views", value: "15,000", change: "+12%", positive: true },
    { label: "Engagement", value: "8%", change: "-2%", positive: false },
  ]

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="font-serif text-2xl lg:text-3xl text-foreground mb-1">Dashboard</h1>
        <p className="text-muted-foreground text-sm">Overview of your creator performance</p>
      </div>

      {/* Overview Section */}
      <section className="mb-8">
        <h2 className="text-sm uppercase tracking-wider text-muted-foreground mb-4">Overview</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div key={index} className="bg-card border border-border rounded-xl p-4">
              <p className="text-muted-foreground text-xs mb-1">{stat.label}</p>
              <p className="text-foreground text-2xl font-serif">{stat.value}</p>
              <p className={`text-xs mt-1 ${stat.positive ? "text-green-600" : "text-red-500"}`}>
                {stat.change} from last month
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Performance Section */}
      <section className="mb-8">
        <h2 className="text-sm uppercase tracking-wider text-muted-foreground mb-4">Performance</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Earnings Chart */}
          <div className="bg-card border border-border rounded-xl p-5">
            <div className="mb-4">
              <p className="text-muted-foreground text-sm mb-1">Earnings Over Time</p>
              <p className="text-foreground text-2xl font-serif">$12,500</p>
              <p className="text-xs text-muted-foreground mt-1">
                Last 30 Days <span className="text-green-600 font-medium">+10%</span>
              </p>
            </div>
            <ResponsiveContainer width="100%" height={150}>
              <LineChart data={earningsData}>
                <Line type="monotone" dataKey="value" stroke="#1A1A1A" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Content Performance Chart */}
          <div className="bg-card border border-border rounded-xl p-5">
            <div className="mb-4">
              <p className="text-muted-foreground text-sm mb-1">Content Performance</p>
              <p className="text-foreground text-2xl font-serif">15,000</p>
              <p className="text-xs text-muted-foreground mt-1">
                Last 30 Days <span className="text-green-600 font-medium">+12%</span>
              </p>
            </div>
            <ResponsiveContainer width="100%" height={150}>
              <BarChart data={contentData}>
                <Bar dataKey="value" fill="#D4A574" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section>
        <h2 className="text-sm uppercase tracking-wider text-muted-foreground mb-4">Quick Actions</h2>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => navigate("/upload")}
            className="px-6 py-2.5 bg-foreground text-background rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors"
          >
            Upload Content
          </button>
          <button
            onClick={() => navigate("/#pricing")}
            className="px-6 py-2.5 border border-border rounded-full text-sm font-medium text-foreground hover:bg-muted transition-colors"
          >
            Manage Plans
          </button>
        </div>
      </section>
    </div>
  )
}
