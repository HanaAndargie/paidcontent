"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Home, Video, Users, DollarSign, Settings, HelpCircle } from "lucide-react"
import NavBar from "../components/NavBar"
import MainDashboard from "../components/dashboard/DashboardMain"
import ContentDashboard from "../components/dashboard/Content"
import SubscribersDashboard from "../components/dashboard/Subscribers"
import EarningsDashboard from "../components/dashboard/Earnings"
import SettingsDashboard from "../components/dashboard/Settings"

export default function Dashboard() {
  const [activetab, setActivetab] = useState("Dashboard")
  const navigate = useNavigate()

  const components = {
    Dashboard: MainDashboard,
    Content: ContentDashboard,
    Subscribers: SubscribersDashboard,
    Earnings: EarningsDashboard,
    Settings: SettingsDashboard,
  }

  const menuItems = [
    { icon: Home, label: "Dashboard" },
    { icon: Video, label: "Content" },
    { icon: Users, label: "Subscribers" },
    { icon: DollarSign, label: "Earnings" },
    { icon: Settings, label: "Settings" },
  ]

  const tabhandler = (item) => {
    setActivetab(item.label)
  }

  const ActiveComponent = components[activetab]

  return (
    <div className="min-h-screen bg-background">
      <NavBar />

      {/* Mobile Horizontal Tabs */}
      <div className="lg:hidden bg-muted border-b border-border overflow-x-auto">
        <div className="flex gap-1 p-2">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => tabhandler(item)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg flex-shrink-0 transition-colors text-sm font-medium ${
                item.label === activetab
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground hover:bg-card"
              }`}
            >
              <item.icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex">
        {/* Desktop Sidebar */}
        <div className="hidden lg:flex w-60 border-r border-border bg-card p-4 flex-col min-h-[calc(100vh-65px)]">
          <nav className="flex-1 space-y-1">
            {menuItems.map((item) => (
              <button
                onClick={() => tabhandler(item)}
                key={item.label}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm ${
                  item.label === activetab
                    ? "bg-muted text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
          <button className="flex items-center gap-3 px-3 py-2.5 text-muted-foreground hover:text-foreground transition-colors text-sm">
            <HelpCircle className="w-4 h-4" />
            <span>Help & Docs</span>
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 min-h-[calc(100vh-65px)]">
          <ActiveComponent />
        </div>
      </div>
    </div>
  )
}
