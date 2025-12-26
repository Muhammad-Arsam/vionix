import { Mail, ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import { LandingHeader } from "./LandingHeader";

export function ContactUs() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F7FA] via-white to-[#F5F7FA]">
      <LandingHeader />

      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <Mail className="h-10 w-10 mx-auto text-[#0057FF] mb-6" />

        <h1 className="text-4xl mb-4">Get in Touch</h1>
        <p className="text-muted-foreground mb-10">
          Have questions, partnership ideas, or need enterprise access? We’d
          love to hear from you.
        </p>

        <div className="bg-white rounded-2xl border p-8">
          <p className="text-lg mb-4">📩 Email us at</p>
          <p className="text-xl font-medium text-[#0057FF]">
            support@vionix.ai
          </p>
        </div>

        <Button
          size="lg"
          className="mt-10 bg-gradient-to-r from-[#0057FF] to-[#00D1B2] text-white"
        >
          Contact Support
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </section>
    </div>
  );
}
