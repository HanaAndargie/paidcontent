"use client"

import axios from "axios"
import { useContext } from "react"
import { useNavigate, Navigate } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"

export default function PricingSection() {
  const navigate = useNavigate()
  const { user } = useContext(AuthContext)

  const plans = [
    {
      name: "Basic",
      price: 0,
      button: "Get Started",
      features: ["250 MB Content", "Basic Analytics", "Community Support"],
      highlighted: false,
    },
    {
      name: "Pro",
      price: 19,
      button: "Upgrade to Pro",
      features: ["1.5 TB Content", "Advanced Analytics", "Priority Support", "Custom Branding"],
      highlighted: true,
    },
    {
      name: "Premium",
      price: 49,
      button: "Go Premium",
      features: [
        "4.5 TB Content",
        "Everything in Pro",
        "Dedicated Account Manager",
        "Exclusive Features",
        "Early Access",
      ],
      highlighted: false,
    },
  ]

  const handlePlanClick = async (planName, allowedRole) => {
    if (!user) {
      return <Navigate to="/login" replace />
    }
    if (allowedRole && user.role !== allowedRole) {
      return <Navigate to="/register" replace />
    }
    try {
      if (planName === "Basic") return navigate("/dashboard")

      const data = { plan: planName.toLowerCase() }
      const response = await axios.post("https://api.paid.johnzee.site/api/plan/pay", data, { withCredentials: true })
      const StripeURL = response.data.url
      if (StripeURL) window.location.href = StripeURL
      else console.error("No Stripe URL returned from server")
    } catch (error) {
      if (error.response?.status === 410) {
      }
      console.error("Error paying for plan:", error.response?.data || error.message)
    }
  }

  return (
    <section className="py-20 lg:py-28 bg-muted">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Pricing</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">Choose Your Plan</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">Start free and scale as you grow. No hidden fees.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`rounded-2xl p-8 transition-all duration-300 ${
                plan.highlighted
                  ? "bg-surface-dark text-surface-dark-foreground ring-1 ring-foreground/10 scale-[1.02]"
                  : "bg-card border border-border"
              }`}
            >
              <div className="mb-6">
                <h3
                  className={`text-sm uppercase tracking-wider mb-4 ${
                    plan.highlighted ? "text-surface-dark-foreground/60" : "text-muted-foreground"
                  }`}
                >
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className={`font-serif text-5xl ${plan.highlighted ? "text-white" : "text-black"}`}>${plan.price}</span>
                  <span
                    className={`text-sm ${plan.highlighted ? "text-surface-dark-foreground/60" : "text-muted-foreground"}`}
                  >
                    /month
                  </span>
                </div>
              </div>

              <button
                onClick={() => handlePlanClick(plan.name, "creator")}
                className={`w-full py-3 rounded-full text-sm font-medium transition-colors mb-8 ${
                  plan.highlighted
                    ? "bg-background text-foreground hover:bg-background/90"
                    : "bg-foreground text-background hover:bg-foreground/90"
                }`}
              >
                {plan.button}
              </button>

              <ul className="space-y-3">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3 text-sm">
                    <svg
                      className={`w-4 h-4 flex-shrink-0 ${plan.highlighted ? "text-accent" : "text-foreground"}`}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className={plan.highlighted ? "text-surface-dark-foreground/80" : "text-foreground/80"}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
