"use client"

import { TrendingUp, CreditCard, MoreVertical, Download, Filter } from "lucide-react"
import { useState, useContext, useEffect } from "react"
import { AuthContext } from "../../context/AuthContext"
import axios from "axios"

export default function EarningsDashboard() {
  const earningsStats = [
    { label: "Total Earnings", value: "$12,540.50" },
    { label: "This Month", value: "$3,240.80" },
    { label: "Pending Payouts", value: "$1,850.00" },
    { label: "Avg. Daily Earnings", value: "$107.67" },
  ]

  const recentTransactions = [
    {
      id: 1,
      description: "Ad Revenue - November",
      amount: 2340.5,
      type: "income",
      date: "2024-11-10",
      source: "YouTube Ads",
    },
    {
      id: 2,
      description: "Channel Membership Payments",
      amount: 1050.25,
      type: "income",
      date: "2024-11-09",
      source: "Memberships",
    },
    {
      id: 3,
      description: "Payout to Bank Account",
      amount: 2500.0,
      type: "payout",
      date: "2024-11-08",
      source: "Bank Transfer",
    },
    {
      id: 4,
      description: "Super Chat Revenue",
      amount: 420.75,
      type: "income",
      date: "2024-11-07",
      source: "Super Chat",
    },
  ]

  const { user } = useContext(AuthContext)
  const [members, setMembers] = useState([])

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const res = await axios.get(`https://api.paid.johnzee.site/api/subscription/mymembers`, {
          withCredentials: true,
        })
        setMembers(res.data)
      } catch (err) {
        console.error("Failed to fetch members:", err)
      }
    }
    if (user?.username) fetchMembers()
  }, [user])

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="font-serif text-xl sm:text-2xl lg:text-3xl text-foreground mb-1">
          Earnings
        </h1>
        <p className="text-muted-foreground text-sm">Track your revenue and payouts</p>
      </div>

      {/* Stats Section */}
      <section className="mb-8">
        <h2 className="text-sm uppercase tracking-wider text-muted-foreground mb-3 sm:mb-4">
          Overview
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {earningsStats.map((stat, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-xl p-3 sm:p-4"
            >
              <p className="text-muted-foreground text-xs mb-1">{stat.label}</p>
              <p className="text-foreground text-xl sm:text-2xl font-serif">{stat.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Transactions Section */}
      <section>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 mb-4">
          <h2 className="text-sm uppercase tracking-wider text-muted-foreground">
            Recent Transactions
          </h2>

          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            <button className="flex items-center justify-center gap-2 px-3 py-2 border border-border rounded-lg text-sm w-full sm:w-auto hover:bg-muted transition-colors">
              <Filter size={14} /> Filter
            </button>
            <button className="flex items-center justify-center gap-2 px-3 py-2 bg-foreground text-background rounded-lg text-sm w-full sm:w-auto hover:bg-foreground/90 transition-colors">
              <Download size={14} /> Export
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {recentTransactions.map((transaction) => (
            <div
              key={transaction.id}
              className="bg-card border border-border rounded-xl p-4 hover:shadow-sm transition-shadow"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                {/* Left Info */}
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                      transaction.type === "income" ? "bg-green-100" : "bg-red-100"
                    }`}
                  >
                    {transaction.type === "income" ? (
                      <TrendingUp size={18} className="text-green-600" />
                    ) : (
                      <CreditCard size={18} className="text-red-600" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-foreground font-medium truncate">
                      {transaction.description}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {new Date(transaction.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>

                {/* Right Info */}
                <div className="flex items-end sm:items-center justify-between sm:justify-end gap-3 flex-shrink-0 w-full sm:w-auto">
                  <div className="text-right flex-1 sm:flex-none">
                    <p
                      className={`font-medium ${
                        transaction.type === "income"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {transaction.type === "income" ? "+" : "-"}${transaction.amount.toFixed(2)}
                    </p>
                    <p className="text-muted-foreground text-xs">{transaction.source}</p>
                  </div>

                  <button className="text-muted-foreground hover:text-foreground">
                    <MoreVertical size={16} />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
