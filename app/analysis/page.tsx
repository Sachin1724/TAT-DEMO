"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, CheckCircle2, AlertCircle, Zap, Loader2, Brain, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
// Actually, to avoid missing dependency 'dialog', I will build a custom Modal overlay in this file.

interface AnalysisResult {
    primaryEmotion: string;
    emotionalLoad: string;
    strainIndicators: {
        cognitiveFatigue: number;
        anxiety: number;
        burnoutRisk: number;
    };
    insight: string;
    suggestion: string;
}

export default function AnalysisPage() {
    const [data, setData] = useState<AnalysisResult | null>(null);
    const [loading, setLoading] = useState(true);
    const [showCrisisModal, setShowCrisisModal] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const stored = localStorage.getItem("analysisResult");
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                setData(parsed);

                // CRISIS DETECTION LOGIC (11.8)
                // If anxiety or burnout is alarming (> 80), show crisis modal.
                if (parsed.strainIndicators.anxiety > 80 || parsed.strainIndicators.burnoutRisk > 80) {
                    setShowCrisisModal(true);
                }

            } catch (e) {
                console.error("Failed to parse analysis result", e);
            }
        }
        setLoading(false);
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-500 font-[family-name:var(--font-outfit)]">
                <Loader2 className="w-6 h-6 animate-spin mr-2" /> Loading insights...
            </div>
        )
    }

    if (!data) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50 flex-col gap-4 font-[family-name:var(--font-outfit)]">
                <p className="text-slate-500">No recent analysis found.</p>
                <Link href="/journal"><Button>Start New Entry</Button></Link>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-slate-50 font-[family-name:var(--font-outfit)] p-6 relative">
            <div className="max-w-3xl mx-auto space-y-8 animate-slide-up">

                <div className="flex items-center justify-between">
                    <Link href="/journal" className="inline-flex items-center text-slate-500 hover:text-slate-800 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Journal
                    </Link>
                    <span className="text-sm text-slate-400">Powered by MindShield AI</span>
                </div>

                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Emotional Insights</h1>
                    <p className="text-slate-600 mt-2">Here is what we noticed in your reflection.</p>
                </div>

                {/* Primary Insight */}
                <Card className="border-l-4 border-l-teal-500 shadow-sm glass-card">
                    <CardHeader>
                        <div className="flex items-center gap-2 text-teal-700 font-medium">
                            <CheckCircle2 className="w-5 h-5" />
                            <span>Primary Emotion: {data.primaryEmotion}</span>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-slate-600 leading-relaxed font-medium">
                            {data.insight}
                        </p>
                    </CardContent>
                </Card>

                {/* Cognitive Load & Breakdown (11.2) */}
                <div className="grid md:grid-cols-2 gap-6">
                    <Card className="border-slate-100 shadow-sm glass-card">
                        <CardHeader>
                            <CardTitle className="text-base text-slate-800 flex items-center gap-2">
                                <Brain className="w-4 h-4 text-slate-500" />
                                Strain Indicators
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <IndicatorBar
                                label="Cognitive Fatigue"
                                value={data.strainIndicators.cognitiveFatigue}
                                color="amber"
                                desc="Mental exhaustion level"
                            />
                            <IndicatorBar
                                label="Anxiety"
                                value={data.strainIndicators.anxiety}
                                color="teal"
                                desc="Nervous system arousal"
                            />
                            <IndicatorBar
                                label="Burnout Risk"
                                value={data.strainIndicators.burnoutRisk}
                                color="purple"
                                desc="Long-term depletion risk"
                            />
                        </CardContent>
                    </Card>

                    <Card className="border-slate-100 shadow-sm bg-indigo-50/50 glass-card">
                        <CardHeader>
                            <div className="flex items-center gap-2 text-indigo-700 font-medium">
                                <Zap className="w-4 h-4" />
                                <span>Preventive Suggestion</span>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-indigo-900 text-sm leading-relaxed">
                                {data.suggestion}
                            </p>
                            <div className="pt-2">
                                <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wide mb-2">Recommended Action</h4>
                                <Link href="/breathing">
                                    <Button variant="secondary" className="w-full bg-white hover:bg-indigo-50 text-indigo-700 shadow-sm">
                                        Start Breathing Exercise
                                    </Button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Explainability Footer */}
                <div className="flex items-start gap-3 p-4 bg-slate-100 rounded-lg text-sm text-slate-500">
                    <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <p>
                        <strong>Why this analysis?</strong> Our AI detected patterns of high cognitive load in your sentence structure, suggesting you might be overworking your working memory. This is not a diagnosis.
                    </p>
                </div>

            </div>

            {/* CRISIS ESCALATION MODAL (11.8) */}
            {showCrisisModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-4 border border-red-100">
                        <div className="flex items-center gap-3 text-red-600">
                            <div className="bg-red-100 p-2 rounded-full">
                                <AlertTriangle className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-bold">Check-in Required</h3>
                        </div>

                        <p className="text-slate-600 text-sm leading-relaxed">
                            We noticed some heavy emotional patterns in your entry that suggest high distress.
                            MindShield is an AI tool and cannot provide crisis support.
                        </p>

                        <div className="bg-red-50 p-4 rounded-xl space-y-3">
                            <p className="font-semibold text-red-900 text-sm">Would you like to speak to a human?</p>
                            <ul className="text-xs text-red-700 space-y-1 list-disc pl-4">
                                <li>Crisis Text Line: Text HOME to 741741</li>
                                <li>National Helpline: 988</li>
                            </ul>
                        </div>

                        <div className="flex gap-3 pt-2">
                            <Button variant="destructive" className="flex-1" onClick={() => window.open('tel:988')}>
                                Call Helmet/Support
                            </Button>
                            <Button variant="outline" className="flex-1" onClick={() => setShowCrisisModal(false)}>
                                I'm Okay, Dismiss
                            </Button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}

function IndicatorBar({ label, value, color, desc }: { label: string, value: number, color: string, desc: string }) {
    const colorClasses = {
        amber: "bg-amber-400",
        teal: "bg-teal-400",
        purple: "bg-purple-400",
        green: "bg-green-400"
    };

    // Safety check for color key
    const barColor = colorClasses[color as keyof typeof colorClasses] || "bg-slate-400";

    return (
        <div className="space-y-1.5">
            <div className="flex justify-between text-sm">
                <span className="text-slate-700 font-medium">{label}</span>
                <span className="text-slate-900 font-bold">{value}%</span>
            </div>
            <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                    className={`h-full rounded-full transition-all duration-1000 ${barColor}`}
                    style={{ width: `${value}%` }}
                />
            </div>
            <p className="text-[10px] text-slate-400">{desc}</p>
        </div>
    )
}
