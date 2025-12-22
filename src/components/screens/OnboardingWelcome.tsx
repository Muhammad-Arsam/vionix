import { ShoppingBag, Building2, User, ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function OnboardingWelcome() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<string | null>(null);

  const useCases = [
    {
      id: 'ecommerce',
      icon: ShoppingBag,
      title: 'eCommerce Brand',
      description: 'Selling products online and need engaging UGC ads',
      gradient: 'from-[#0057FF] to-[#00D1B2]'
    },
    {
      id: 'agency',
      icon: Building2,
      title: 'Marketing Agency',
      description: 'Creating content for multiple clients at scale',
      gradient: 'from-[#00D1B2] to-[#0057FF]'
    },
    {
      id: 'creator',
      icon: User,
      title: 'Content Creator',
      description: 'Building personal brand and monetizing content',
      gradient: 'from-[#FF9F43] to-[#0057FF]'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F7FA] via-white to-[#F5F7FA] flex items-center justify-center p-6">
      <div className="w-full max-w-3xl">
        {/* Progress Indicator */}
        {/* <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-8 h-1 bg-gradient-to-r from-[#0057FF] to-[#00D1B2] rounded-full" />
          <div className="w-8 h-1 bg-muted rounded-full" />
          <div className="w-8 h-1 bg-muted rounded-full" />
        </div> */}

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl mb-4">Welcome to VIONIX</h1>
          <p className="text-muted-foreground text-lg">
            Let's personalize your experience. What brings you here?
          </p>
        </div>

        {/* Use Case Selection */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {useCases.map((useCase) => {
            const Icon = useCase.icon;
            const isSelected = selected === useCase.id;

            return (
              <button
                key={useCase.id}
                onClick={() => setSelected(useCase.id)}
                className={`relative bg-white rounded-2xl border-2 p-8 text-left transition-all hover:shadow-lg ${
                  isSelected 
                    ? 'border-[#0057FF] shadow-lg' 
                    : 'border-border'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-4 right-4 w-6 h-6 bg-gradient-to-r from-[#0057FF] to-[#00D1B2] rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}

                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${useCase.gradient} flex items-center justify-center mb-4`}>
                  <Icon className="h-7 w-7 text-white" />
                </div>

                <h3 className="mb-2">{useCase.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {useCase.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Illustration Placeholder */}
        <div className="bg-gradient-to-br from-[#0057FF]/5 to-[#00D1B2]/5 rounded-2xl border border-[#00D1B2]/20 p-12 mb-8">
          <div className="flex items-center justify-center">
            <div className="text-center space-y-4">
              <div className="w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center">
                <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <p className="text-muted-foreground">
                Get started in seconds with AI-powered UGC creation
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate("/login")}>
            Back
          </Button>
          <Button 
            className="bg-gradient-to-r from-[#0057FF] to-[#00D1B2] text-white px-8"
            disabled={!selected}
            onClick={() => navigate("/app/dashboard")}
          >
            Continue
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
