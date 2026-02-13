"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Smile, Activity, Moon, BookOpen, Plus, Calendar, ChevronRight, Wind, Settings, Flame, Bot, Shield } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { EmotionalChart } from "@/components/EmotionalChart";
import { motion } from "framer-motion";

export default function Dashboard() {
    return (
        <div className="min-h-screen bg-slate-50 font-[family-name:var(--font-outfit)]">
            {/* Navbar */}
            <nav className="bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 h-16 flex items-center justify-between sticky top-0 z-40">
                <span className="font-semibold text-slate-800 tracking-tight">MindShield AI</span>
                <div className="flex gap-4 items-center">
                    {/* Streak Counter */}
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-rose-50 rounded-full border border-rose-100 text-rose-600 text-xs font-medium" title="Current Streak">
                        <Flame className="w-3 h-3 fill-rose-500" />
                        <span>3 Day Streak</span>
                    </div>

                    <Link href="/settings">
                        <Button variant="ghost" size="sm"><Settings className="w-4 h-4" /></Button>
                    </Link>
                    <Link href="/">
                        <Button size="sm" variant="outline">Log Out</Button>
                    </Link>
                </div>
            </nav>

            <main className="container mx-auto px-4 py-8 space-y-8 animate-fade-in">

                {/* Welcome Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">Good Evening, User</h1>
                        <p className="text-slate-500">How are you feeling right now?</p>
                    </div>
                    <Link href="/journal">
                        <Button className="shadow-lg shadow-teal-900/10 transition-transform hover:scale-105">
                            <Plus className="w-4 h-4 mr-2" /> New Journal Entry
                        </Button>
                    </Link>
                </div>

                {/* Vitals Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatusCard
                        title="Emotional Load"
                        value="Low"
                        detail="Stable over last 3 days"
                        icon={<Smile className="w-5 h-5" />}
                        status="good"
                    />
                    <StatusCard
                        title="Stress Drift"
                        value="+12%"
                        detail="Slight increase detected"
                        icon={<Activity className="w-5 h-5" />}
                        status="warning"
                    />
                    <StatusCard
                        title="Sleep Rhythm"
                        value="7.5 hrs"
                        detail="Consistent schedule"
                        icon={<Moon className="w-5 h-5" />}
                        status="good"
                    />
                </div>

                {/* Main Content Area */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Recent Analysis / Chart */}
                    <div className="md:col-span-2 space-y-6">
                        <EmotionalChart />

                        {/* Simulated Past Entries List */}
                        <Card className="border-slate-100 shadow-sm glass-card">
                            <CardHeader>
                                <CardTitle>Recent Insights</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-0">
                                <Link href="/analysis">
                                    <EntryItem date="Today, 9:30 AM" mood="Calm" snippet="Felt good about the progress..." />
                                </Link>
                                <EntryItem date="Yesterday" mood="Anxious" snippet="Deadline pressure is mounting..." />
                                <EntryItem date="Mon, Feb 10" mood="Tired" snippet="Didn't sleep well..." />
                            </CardContent>
                        </Card>
                    </div>

                    {/* Quick Actions / Suggestions */}
                    <div className="space-y-6">

                        {/* Daily Reflection */}
                        <Card className="border-slate-100 shadow-sm bg-gradient-to-br from-teal-50 to-white">
                            <CardHeader>
                                <CardTitle className="text-teal-900">Daily Reflection</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-teal-800 mb-4">
                                    "What is one small thing that brought you peace today?"
                                </p>
                                <Link href="/journal">
                                    <Button variant="secondary" className="w-full bg-white text-teal-700 hover:bg-teal-50">Answer Now</Button>
                                </Link>
                            </CardContent>
                        </Card>

                        {/* Toolbox */}
                        <div className="space-y-3">
                            <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wide px-1">Toolbox</h3>

                            <Link href="/companion" className="block">
                                <ActionItem icon={<Bot className="w-4 h-4" />} title="AI Support Companion" />
                            </Link>

                            <Link href="/breathing" className="block">
                                <ActionItem icon={<Wind className="w-4 h-4" />} title="Breathing Exercise" />
                            </Link>


                            <Link href="/resources" className="block">
                                <ActionItem icon={<BookOpen className="w-4 h-4" />} title="Wellness Library" />
                            </Link>

                            <Link href="/architecture" className="block">
                                <ActionItem icon={<Shield className="w-4 h-4" />} title="System Architecture" />
                            </Link>
                        </div>
                    </div>
                </div>

            </main>
        </div>
    );
}

function StatusCard({ title, value, detail, icon, status }: { title: string, value: string, detail: string, icon: any, status: 'good' | 'warning' | 'alert' }) {
    const colors = {
        good: "bg-teal-50 text-teal-700 border-teal-100",
        warning: "bg-amber-50 text-amber-700 border-amber-100",
        alert: "bg-red-50 text-red-700 border-red-100"
    };

    return (
        <Card className={cn("border shadow-sm transition-all hover:-translate-y-1 hover:shadow-md", colors[status].split(' ').pop()?.replace('bg-', 'border-'))}>
            <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                    <span className="text-slate-500 text-sm font-medium">{title}</span>
                    <div className={cn("p-2 rounded-lg", colors[status])}>
                        {icon}
                    </div>
                </div>
                <div className="text-2xl font-bold text-slate-900 mb-1">{value}</div>
                <div className="text-xs text-slate-500">{detail}</div>
            </div>
        </Card>
    );
}

function ActionItem({ icon, title }: { icon: any, title: string }) {
    return (
        <button className="w-full flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-xl hover:border-teal-200 transition-colors text-left shadow-sm group">
            <div className="text-slate-400 group-hover:text-teal-500 transition-colors">{icon}</div>
            <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900 transition-colors">{title}</span>
        </button>
    )
}

function EntryItem({ date, mood, snippet }: { date: string, mood: string, snippet: string }) {
    return (
        <div className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0 cursor-pointer group">
            <div className="flex items-center gap-4">
                <div className="h-10 w-10 flex items-center justify-center bg-slate-100 rounded-full text-slate-500 group-hover:bg-teal-50 group-hover:text-teal-600 transition-colors">
                    <Calendar className="w-4 h-4" />
                </div>
                <div>
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-slate-900">{date}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium">{mood}</span>
                    </div>
                    <p className="text-slate-500 text-xs truncate max-w-[200px] sm:max-w-xs">{snippet}</p>
                </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-slate-500 transition-colors" />
        </div>
    )
}
