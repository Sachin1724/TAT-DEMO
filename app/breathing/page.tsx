"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { ArrowLeft, Play, Pause, RefreshCw } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function BreathingPage() {
    const [isActive, setIsActive] = useState(false);
    const [instruction, setInstruction] = useState("Ready?");
    const [timeLeft, setTimeLeft] = useState(4); // Start with inhale duration

    // Breathing Cycle: Inhale (4s), Hold (7s), Exhale (8s)
    const [phase, setPhase] = useState<"inhale" | "hold" | "exhale" | "idle">("idle");

    useEffect(() => {
        let interval: NodeJS.Timeout;

        if (isActive) {
            if (phase === "idle") {
                setPhase("inhale");
                setInstruction("Inhale...");
                setTimeLeft(4);
            }

            interval = setInterval(() => {
                setTimeLeft((prev) => {
                    if (prev === 1) {
                        // Transition logic
                        if (phase === "inhale") {
                            setPhase("hold");
                            setInstruction("Hold...");
                            return 7;
                        } else if (phase === "hold") {
                            setPhase("exhale");
                            setInstruction("Exhale...");
                            return 8;
                        } else if (phase === "exhale") {
                            setPhase("inhale");
                            setInstruction("Inhale...");
                            return 4;
                        }
                    }
                    return prev - 1;
                });
            }, 1000);
        } else {
            setInstruction("Ready?");
            setPhase("idle");
            setTimeLeft(4);
        }

        return () => clearInterval(interval);
    }, [isActive, phase]);

    // Animation Variants
    const circleVariants = {
        idle: { scale: 1, opacity: 0.8 },
        inhale: { scale: 1.5, opacity: 1, transition: { duration: 4 } },
        hold: { scale: 1.5, opacity: 1, transition: { duration: 7 } }, // Keep expanded
        exhale: { scale: 1, opacity: 0.8, transition: { duration: 8 } }
    };

    return (
        <div className="min-h-screen bg-slate-50 font-[family-name:var(--font-outfit)] flex flex-col items-center justify-center relative overflow-hidden">

            {/* Background Ambience */}
            <div className="absolute inset-0 bg-gradient-to-b from-teal-50/50 to-indigo-50/50 pointer-events-none" />

            <div className="z-10 w-full max-w-md px-6 space-y-12 text-center">

                <div className="absolute top-6 left-6">
                    <Link href="/dashboard" className="inline-flex items-center text-slate-500 hover:text-slate-800 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back
                    </Link>
                </div>

                <div>
                    <h1 className="text-3xl font-bold text-slate-900">4-7-8 Breathing</h1>
                    <p className="text-slate-500 mt-2">A natural tranquilizer for the nervous system.</p>
                </div>

                {/* Animation Circle */}
                <div className="relative h-64 w-64 mx-auto flex items-center justify-center">
                    {/* Outer Rings */}
                    <motion.div
                        animate={phase}
                        variants={circleVariants}
                        className="absolute inset-0 rounded-full bg-teal-200/20 blur-2xl"
                    />
                    <motion.div
                        animate={phase}
                        variants={circleVariants}
                        className="absolute inset-4 rounded-full bg-teal-300/30 blur-xl"
                    />

                    {/* Core Circle */}
                    <motion.div
                        animate={phase}
                        variants={circleVariants}
                        className="relative h-40 w-40 bg-gradient-to-tr from-teal-400 to-indigo-400 rounded-full shadow-2xl flex items-center justify-center text-white font-bold text-2xl z-10"
                    >
                        {isActive ? timeLeft : "Start"}
                    </motion.div>
                </div>

                <div className="space-y-4">
                    <div className="text-2xl font-medium text-slate-700 h-8">
                        {instruction}
                    </div>

                    <div className="flex justify-center gap-4">
                        <Button
                            className="bg-slate-900 text-white hover:bg-slate-800 h-12 px-8 rounded-full text-lg shadow-lg"
                            onClick={() => setIsActive(!isActive)}
                        >
                            {isActive ? <><Pause className="w-4 h-4 mr-2" /> Pause</> : <><Play className="w-4 h-4 mr-2" /> Begin</>}
                        </Button>
                        <Button
                            variant="outline"
                            className="h-12 w-12 rounded-full p-0"
                            onClick={() => { setIsActive(false); setPhase("idle"); setTimeLeft(4); }}
                        >
                            <RefreshCw className="w-4 h-4 text-slate-500" />
                        </Button>
                    </div>
                </div>

            </div>
        </div>
    );
}
