import { useState } from "react";
import { creditsApi } from "../../api/creditsApi";
import { Check, Sparkles, Zap, Rocket, CreditCard } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { useNavigate } from "react-router-dom";

export function BillingPricing() {
  const navigate = useNavigate();
  const [loadingCredits, setLoadingCredits] = useState<number | null>(null);

  const handleBuyCredits = async (credits: number) => {
    try {
      setLoadingCredits(credits);
      const res = await creditsApi.addCredits(credits);
      console.log("Updated credits:", res.data.credits);
      window.dispatchEvent(
        new CustomEvent("credits-updated", {
          detail: res.data.credits,
        })
      );
    } catch (err) {
      console.error("Failed to add credits", err);
    } finally {
      setLoadingCredits(null);
    }
  };

  const plans = [
    {
      name: "Free",
      icon: Sparkles,
      price: 0,
      period: "forever",
      credits: 50,
      features: [
        "50 credits/month",
        "Basic templates",
        "720p quality",
        "Community support",
        "Watermarked videos",
      ],
      cta: "Current Plan",
      disabled: true,
      gradient: "from-gray-400 to-gray-500",
    },
    {
      name: "Pro",
      icon: Zap,
      price: 49,
      period: "month",
      credits: 500,
      features: [
        "500 credits/month",
        "All premium templates",
        "1080p quality",
        "Priority support",
        "No watermark",
        "AI caption generator",
        "Multi-platform posting",
      ],
      cta: "Upgrade to Pro",
      popular: true,
      gradient: "from-[#0057FF] to-[#00D1B2]",
    },
    {
      name: "Agency",
      icon: Rocket,
      price: 199,
      period: "month",
      credits: 2500,
      features: [
        "2500 credits/month",
        "Everything in Pro",
        "4K quality",
        "Dedicated support",
        "Team collaboration",
        "API access",
        "White-label option",
        "Custom branding",
      ],
      cta: "Contact Sales",
      gradient: "from-[#FF9F43] to-[#0057FF]",
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl mb-4">Choose Your Plan</h1>
        <p className="text-muted-foreground text-lg">
          Scale your UGC content creation with flexible pricing
        </p>
      </div>

      {/* Current Usage */}
      {/* <div className="bg-white rounded-xl border border-border p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="mb-1">Current Usage</h3>
            <p className="text-sm text-muted-foreground">
              Free Plan • Renews Nov 1, 2025
            </p>
          </div>
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => navigate("/billing")}
          >
            <CreditCard className="h-4 w-4" />
            Manage Billing
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">
                Credits Used
              </span>
              <span className="text-sm">20 / 50</span>
            </div>
            <Progress value={40} />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Ads Created</span>
              <span className="text-sm">8 this month</span>
            </div>
            <Progress value={60} />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Storage</span>
              <span className="text-sm">2.1 GB / 5 GB</span>
            </div>
            <Progress value={42} />
          </div>
        </div>
      </div> */}

      {/* Pricing Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {plans.map((plan) => {
          const Icon = plan.icon;
          return (
            <div
              key={plan.name}
              className={`relative bg-white rounded-2xl border-2 p-8 ${
                plan.popular
                  ? "border-[#0057FF] shadow-xl scale-105"
                  : "border-border"
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#0057FF] to-[#00D1B2] text-white">
                  Most Popular
                </Badge>
              )}

              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center mb-4`}
              >
                <Icon className="h-6 w-6 text-white" />
              </div>

              <h3 className="text-2xl mb-2">{plan.name}</h3>

              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl">${plan.price}</span>
                  <span className="text-muted-foreground">/{plan.period}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {plan.credits} credits included
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm">
                    <Check className="h-4 w-4 text-[#00D1B2] mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full ${
                  plan.popular
                    ? "bg-gradient-to-r from-[#0057FF] to-[#00D1B2] text-white"
                    : ""
                }`}
                variant={plan.popular ? "default" : "outline"}
                disabled={plan.disabled}
                onClick={() => (plan.disabled ? null : navigate("/app/billing"))}
              >
                {plan.cta}
              </Button>
            </div>
          );
        })}
      </div>

      {/* Credit Top-up */}
      <div className="bg-gradient-to-br from-[#0057FF]/10 to-[#00D1B2]/10 rounded-2xl border border-[#00D1B2]/20 p-8">
        <div className="text-center mb-6">
          <h2 className="text-2xl mb-2">Need More Credits?</h2>
          <p className="text-muted-foreground">
            Top up your account anytime with credit packs
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {[
            { credits: 90, price: 19, bonus: 10 },
            { credits: 300, price: 49, bonus: 50 },
            { credits: 750, price: 99, bonus: 150 },
            { credits: 2000, price: 199, bonus: 500 },
          ].map((pack) => {
            const totalCredits = pack.credits + pack.bonus;

            return (
              <div
                key={pack.credits}
                className="bg-white rounded-xl border border-border p-6 text-center hover:shadow-lg transition-shadow"
              >
                {pack.bonus > 0 && (
                  <Badge className="mb-3 bg-[#FF9F43] text-white">
                    +{pack.bonus} Bonus
                  </Badge>
                )}

                <div className="text-2xl mb-1">{totalCredits}</div>
                <p className="text-xs text-muted-foreground mb-4">credits</p>
                <div className="text-xl mb-4">${pack.price}</div>

                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  disabled={loadingCredits === totalCredits}
                  onClick={() => handleBuyCredits(totalCredits)}
                >
                  {loadingCredits === totalCredits
                    ? "Processing..."
                    : "Buy Now"}
                </Button>
              </div>
            );
          })}
        </div>
      </div>

      {/* FAQ */}
      {/* <div className="mt-12 text-center">
        <p className="text-muted-foreground mb-2">Questions about pricing?</p>
        <Button
          variant="link"
          className="text-[#0057FF]"
          onClick={() => navigate("/faq")}
        >
          View FAQ & Compare Plans
        </Button>
      </div> */}
    </div>
  );
}
