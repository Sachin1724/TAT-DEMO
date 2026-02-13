"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, BookOpen, Moon, Sun, Wind, Brain, Shield } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function ResourcesPage() {
    return (
        <div className="min-h-screen bg-slate-50 font-[family-name:var(--font-outfit)] p-6">
            <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">

                <div className="flex items-center justify-between">
                    <Link href="/dashboard" className="inline-flex items-center text-slate-500 hover:text-slate-800 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
                    </Link>
                </div>

                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Wellness Library</h1>
                    <p className="text-slate-500 mt-2">Curated guides to help you understand your mind and body.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                    <ResourceCard
                        icon={<Brain className="w-6 h-6 text-indigo-500" />}
                        title="Understanding Anxiety"
                        description="Why do we feel anxious? Learn about the fight-or-flight response and how to manage it."
                        color="indigo"
                        readTime="5 min read"
                    />

                    <ResourceCard
                        icon={<Moon className="w-6 h-6 text-purple-500" />}
                        title="The Science of Sleep"
                        description="Discover how sleep cycles affect your emotional regulation and cognitive function."
                        color="purple"
                        readTime="7 min read"
                    />

                    <ResourceCard
                        icon={<Wind className="w-6 h-6 text-teal-500" />}
                        title="Grounding Techniques"
                        description="Simple physical exercises to bring you back to the present moment when you feel overwhelmed."
                        color="teal"
                        readTime="3 min read"
                    />

                    <ResourceCard
                        icon={<Sun className="w-6 h-6 text-amber-500" />}
                        title="Morning Routine Logic"
                        description="How starting your day with intention sets the tone for emotional stability."
                        color="amber"
                        readTime="4 min read"
                    />

                    <ResourceCard
                        icon={<Shield className="w-6 h-6 text-slate-500" />}
                        title="Digital Boundaries"
                        description="strategies for protecting your peace in an always-connected world."
                        color="slate"
                        readTime="6 min read"
                    />

                    <ResourceCard
                        icon={<BookOpen className="w-6 h-6 text-rose-500" />}
                        title="Journaling for Clarity"
                        description="How writing down your thoughts can help process complex emotions."
                        color="rose"
                        readTime="4 min read"
                    />

                </div>

                <div className="bg-teal-900 rounded-2xl p-8 text-center text-white space-y-4">
                    <h2 className="text-2xl font-bold">Need Immediate Help?</h2>
                    <p className="text-teal-100 max-w-2xl mx-auto">
                        MindShield AI is a self-help tool. If you are in crisis or need urgent support, please contact professional services.
                    </p>
                    <Button variant="secondary" className="bg-white text-teal-900 hover:bg-teal-50">
                        View Emergency Contacts
                    </Button>
                </div>

            </div>
        </div>
    );
}

function ResourceCard({ icon, title, description, color, readTime }: { icon: any, title: string, description: string, color: string, readTime: string }) {
    const colorClasses = {
        indigo: "bg-indigo-50 border-indigo-100 hover:border-indigo-200",
        purple: "bg-purple-50 border-purple-100 hover:border-purple-200",
        teal: "bg-teal-50 border-teal-100 hover:border-teal-200",
        amber: "bg-amber-50 border-amber-100 hover:border-amber-200",
        slate: "bg-slate-50 border-slate-100 hover:border-slate-200",
        rose: "bg-rose-50 border-rose-100 hover:border-rose-200",
    };

    const cardClass = colorClasses[color as keyof typeof colorClasses] || "bg-white border-slate-100";

    return (
        <Link href="#" className="block h-full">
            <Card className={cn("h-full transition-all hover:-translate-y-1 hover:shadow-md cursor-pointer border", cardClass)}>
                <CardHeader>
                    <div className="bg-white w-12 h-12 rounded-xl flex items-center justify-center shadow-sm mb-2">
                        {icon}
                    </div>
                    <CardTitle className="text-lg text-slate-800">{title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-slate-600 text-sm leading-relaxed">
                        {description}
                    </p>
                    <div className="flex items-center text-xs font-medium text-slate-400 uppercase tracking-wide">
                        <BookOpen className="w-3 h-3 mr-1" /> {readTime}
                    </div>
                </CardContent>
            </Card>
        </Link>
    )
}
