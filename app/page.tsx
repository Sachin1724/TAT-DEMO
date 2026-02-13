import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, BrainCircuit, HeartHandshake, LineChart } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-[family-name:var(--font-outfit)]">
      <Navbar />

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-4 py-20 md:py-32 bg-gradient-to-b from-teal-50/50 to-white animate-fade-in">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-sm font-medium">
            <ShieldCheck className="w-4 h-4" />
            <span>Privacy-First Mental Wellness</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight text-balance">
            Your Quiet Companion for <span className="text-teal-600">Emotional Balance</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto text-balance">
            A safe space to reflect, track, and understand your emotional well-being without fear.
            Prevention over diagnosis.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/consent">
              <Button size="lg" className="h-12 px-8 text-lg shadow-lg shadow-teal-900/10">Start Your Journey</Button>
            </Link>
            <Button variant="outline" size="lg" className="h-12 px-8 text-lg">Learn How It Works</Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-6 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl font-bold text-slate-900">Why MindShield?</h2>
            <p className="text-slate-600 max-w-xl mx-auto">
              We combine advanced empathy AI with strict privacy controls to help you catch early signs of burnout.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="h-12 w-12 rounded-xl bg-teal-50 flex items-center justify-center mb-4 text-teal-600">
                  <BrainCircuit className="h-6 w-6" />
                </div>
                <CardTitle>Explainable AI Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-500 leading-relaxed">
                  Understand <em>why</em> you feel this way. Our AI explains its reasoning in simple, human language, not clinical jargon.
                </p>
              </CardContent>
            </Card>

            <Card className="border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="h-12 w-12 rounded-xl bg-purple-50 flex items-center justify-center mb-4 text-purple-600">
                  <LineChart className="h-6 w-6" />
                </div>
                <CardTitle>Emotional Drift Detection</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-500 leading-relaxed">
                  Spot subtle changes in your stress and energy levels before they become overwhelming. Early prevention is key.
                </p>
              </CardContent>
            </Card>

            <Card className="border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="h-12 w-12 rounded-xl bg-orange-50 flex items-center justify-center mb-4 text-orange-600">
                  <HeartHandshake className="h-6 w-6" />
                </div>
                <CardTitle>Non-Judgmental Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-500 leading-relaxed">
                  A safe space to vent. No diagnosis, just supportive guidance and coping strategies tailored to your current state.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-100 bg-slate-50 text-center text-slate-500 text-sm">
        <p>© 2026 MindShield AI. Designed for privacy and wellness.</p>
      </footer>
    </div>
  );
}
