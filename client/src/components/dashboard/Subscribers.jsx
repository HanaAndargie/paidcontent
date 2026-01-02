"use client"

import { MoreVertical, Filter, Download } from "lucide-react"
import { useContext, useEffect, useState } from "react"
import { AuthContext } from "../../context/AuthContext"
import axios from "axios"

export default function SubscribersDashboard() {
  const { user } = useContext(AuthContext)
  const [members, setMembers] = useState([])

  useEffect(() => {
    const fetchmembers = async () => {
      try {
        const res = await axios.get(`https://api.paid.johnzee.site/api/subscription/mymembers`, {
          withCredentials: true,
        })
        setMembers(res.data)
      } catch (err) {
        console.error("Failed to fetch videos:", err)
      }
    }

    if (user?.username) fetchmembers()
  }, [user])

  // stats calculation
  const now = new Date()

  const thisMonthSubs = members.filter((m) => {
    const d = new Date(m.createdAt)
    return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth()
  })

  const lastMonthSubs = members.filter((m) => {
    const d = new Date(m.createdAt)
    const lastMonth = now.getMonth() === 0 ? 11 : now.getMonth() - 1
    const lastMonthYear = now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear()
    return d.getFullYear() === lastMonthYear && d.getMonth() === lastMonth
  })

  const beforeThisMonth = members.filter((m) => {
    const d = new Date(m.joinedSubscription)
    return (
      d.getFullYear() < now.getFullYear() || (d.getFullYear() === now.getFullYear() && d.getMonth() < now.getMonth())
    )
  })

  const retention = members.length > 0 ? (beforeThisMonth.length / members.length) * 100 : 0

  const avgGrowthRate =
    lastMonthSubs.length > 0 ? ((thisMonthSubs.length - lastMonthSubs.length) / lastMonthSubs.length) * 100 : 0

  const tierCounts = members.reduce(
    (acc, member) => {
      if (member.plan === "premium") acc.Premium += 1
      else acc.Regular += 1
      return acc
    },
    { Regular: 0, Premium: 0 },
  )

  const subscriberStats = [
    { label: "Total Subscribers", value: members.length },
    { label: "New This Month", value: thisMonthSubs.length },
    { label: "Avg. Growth Rate", value: `${avgGrowthRate.toFixed(1)}%` },
    { label: "Subscriber Retention", value: `${retention.toFixed(1)}%` },
  ]

  const tierBreakdown = [
    {
      tier: "Premium",
      count: tierCounts.Premium,
      percentage: members.length > 0 ? ((tierCounts.Premium / members.length) * 100).toFixed(1) : 0,
    },
    {
      tier: "Free",
      count: tierCounts.Regular,
      percentage: members.length > 0 ? ((tierCounts.Regular / members.length) * 100).toFixed(1) : 0,
    },
  ]

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="font-serif text-2xl lg:text-3xl text-foreground mb-1">Subscribers</h1>
        <p className="text-muted-foreground text-sm">Track your subscriber growth and engagement</p>
      </div>

      {/* Stats Section */}
      <section className="mb-8">
        <h2 className="text-sm uppercase tracking-wider text-muted-foreground mb-4">Overview</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {subscriberStats.map((stat, index) => (
            <div key={index} className="bg-card border border-border rounded-xl p-4">
              <p className="text-muted-foreground text-xs mb-1">{stat.label}</p>
              <p className="text-foreground text-2xl font-serif">{stat.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tier Breakdown */}
      <section className="mb-8">
        <h2 className="text-sm uppercase tracking-wider text-muted-foreground mb-4">Subscriber Tiers</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tierBreakdown.map((tier, index) => (
            <div key={index} className="bg-card border border-border rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-foreground font-medium">{tier.tier}</h3>
                <span className="text-foreground font-medium">{tier.percentage}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                <div
                  className={`h-full rounded-full ${tier.tier === "Premium" ? "bg-accent" : "bg-foreground/30"}`}
                  style={{ width: `${tier.percentage}%` }}
                />
              </div>
              <p className="text-muted-foreground text-sm mt-3">{tier.count.toLocaleString()} subscribers</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Subscribers Section */}
      <section>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
          <h2 className="text-sm uppercase tracking-wider text-muted-foreground">Recent Subscribers</h2>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm hover:bg-muted transition-colors">
              <Filter size={14} /> Filter
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-foreground text-background rounded-lg text-sm hover:bg-foreground/90 transition-colors">
              <Download size={14} /> Export
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {members.map((subscriber) => (
            <div
              key={subscriber._id}
              className="bg-card border border-border rounded-xl p-4 hover:shadow-sm transition-shadow"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground font-medium flex-shrink-0">
                    {subscriber.username?.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-foreground font-medium truncate">{subscriber.username}</h3>
                    <p className="text-muted-foreground text-sm">
                      Joined{" "}
                      {new Date(subscriber.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 flex-shrink-0">
                  <span
                    className={`text-xs px-2.5 py-1 rounded-full ${
                      subscriber.tier === "Premium" ? "bg-accent/20 text-accent" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {subscriber.tier}
                  </span>
                  <button className="text-muted-foreground hover:text-foreground">
                    <MoreVertical size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {members.length === 0 && <div className="text-center py-12 text-muted-foreground">No subscribers yet</div>}
        </div>
      </section>
    </div>
  )
}
