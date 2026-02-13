"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Database, Lock, Server, Shield, Smartphone, Zap } from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

export default function ArchitecturePage() {
    return (
        <div className="min-h-screen bg-slate-50 font-[family-name:var(--font-outfit)] p-6">
            <div className="max-w-4xl mx-auto space-y-12">

                {/* Header */}
                <header className="flex items-center gap-4">
                    <Link href="/dashboard" className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                        <ArrowLeft className="w-6 h-6 text-slate-600" />
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">System Architecture</h1>
                        <p className="text-slate-500">How MindShield protects your privacy by design.</p>
                    </div>
                </header>

                {/* 1. Privacy First Statement */}
                <section className="bg-teal-900 text-white p-8 rounded-3xl shadow-xl overflow-hidden relative">
                    <div className="relative z-10 max-w-lg">
                        <div className="flex items-center gap-3 mb-4 text-teal-300">
                            <Shield className="w-6 h-6" />
                            <span className="font-semibold tracking-wider uppercase text-xs">Zero-Knowledge Architecture</span>
                        </div>
                        <h2 className="text-3xl font-bold mb-4">Your emotional data never reaches a database.</h2>
                        <p className="text-teal-100 leading-relaxed">
                            MindShield routes your journal entries through a stateless analysis layer.
                            Once insights are generated, the raw text is discarded, and the results are encrypted and stored only on your device.
                        </p>
                    </div>
                    {/* Abstract bg visual */}
                    <div className="absolute right-0 top-0 w-64 h-64 bg-teal-500/20 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />
                    <div className="absolute bottom-0 right-20 w-32 h-32 bg-teal-400/10 blur-2xl rounded-full" />
                </section>

                {/* 2. Data Flow Visualization */}
                <section>
                    <h3 className="text-xl font-bold text-slate-800 mb-8 flex items-center gap-2">
                        <Zap className="w-5 h-5 text-amber-500" />
                        Data Journey
                    </h3>

                    <div className="grid md:grid-cols-3 gap-4 relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-slate-200 via-teal-200 to-slate-200 -translate-y-1/2 -z-10" />

                        {/* Step 1: Client */}
                        <FlowCard
                            icon={<Smartphone className="w-8 h-8 text-blue-500" />}
                            title="1. Your Device"
                            desc="You write a journal entry. It remains in your browser's memory."
                            delay={0}
                        />

                        {/* Step 2: Analysis */}
                        <div className="relative">
                            <motion.div
                                className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded-full"
                                animate={{ opacity: [0, 1, 0] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                ANALYZING...
                            </motion.div>
                            <FlowCard
                                icon={<Server className="w-8 h-8 text-amber-500" />}
                                title="2. Stateless AI"
                                desc="Text is sent to Gemini API for processing. No logs are kept. Input is forgotten immediately."
                                delay={0.2}
                                isProcessing
                            />
                        </div>

                        {/* Step 3: Storage */}
                        <FlowCard
                            icon={<Database className="w-8 h-8 text-teal-500" />}
                            title="3. Local Storage"
                            desc="Insights return to your phone. We save them to localStorage. Nothing stays in the cloud."
                            delay={0.4}
                        />
                    </div>
                </section>

                {/* 3. Tech Stack */}
                <section>
                    <h3 className="text-xl font-bold text-slate-800 mb-6">Built With</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <TechBadge label="Next.js 15" desc="App Router & Server Actions" />
                        <TechBadge label="Tailwind v4" desc="Modern CSS Engine" />
                        <TechBadge label="Gemini Flash" desc="High-Speed AI Model" />
                        <TechBadge label="Framer Motion" desc="Fluid Animations" />
                    </div>
                </section>

            </div>
        </div>
    );
}

function FlowCard({ icon, title, desc, delay, isProcessing = false }: { icon: any, title: string, desc: string, delay: number, isProcessing?: boolean }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.5 }}
            className={`bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-full relative ${isProcessing ? 'ring-2 ring-amber-100 ring-offset-2' : ''}`}
        >
            <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                {icon}
            </div>
            <h4 className="font-bold text-center text-slate-800 mb-2">{title}</h4>
            <p className="text-sm text-slate-500 text-center leading-relaxed">{desc}</p>
        </motion.div>
    );
}

function TechBadge({ label, desc }: { label: string, desc: string }) {
    return (
        <div className="bg-white border border-slate-100 p-4 rounded-xl text-center hover:shadow-md transition-shadow">
            <div className="font-bold text-slate-800">{label}</div>
            <div className="text-xs text-slate-400 mt-1">{desc}</div>
        </div>
    )
}
