"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, Sparkles, Lock, Loader2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { analyzeJournalEntry } from "@/app/actions/analyze";

export default function JournalPage() {
    const [text, setText] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleAnalysis = async () => {
        setLoading(true);
        try {
            const result = await analyzeJournalEntry(text);
            if (result.error) {
                alert(result.error);
                setLoading(false);
                return;
            }

            // Store result in localStorage to pass to the next page without massive URL params
            localStorage.setItem("analysisResult", JSON.stringify(result));
            router.push("/analysis");
        } catch (error) {
            console.error(error);
            alert("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 font-[family-name:var(--font-outfit)] p-6">
            <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">

                <Link href="/dashboard" className="inline-flex items-center text-slate-500 hover:text-slate-800 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
                </Link>

                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Mental Clarity Journal</h1>
                    <p className="text-slate-500 mt-2">Write freely. Our AI looks for emotional patterns, not keywords.</p>
                </div>

                <Card className="border-teal-100 shadow-md">
                    <CardHeader className="pb-3 border-b border-slate-50">
                        <div className="flex justify-between items-center">
                            <CardTitle className="text-lg text-slate-700">Today's Entry</CardTitle>
                            <div className="flex items-center text-xs text-slate-400">
                                <Lock className="w-3 h-3 mr-1" />
                                Private & Local Analysis
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0">
                        <textarea
                            className="w-full h-64 p-6 resize-none focus:outline-none text-slate-700 text-lg leading-relaxed placeholder:text-slate-300 rounded-b-2xl"
                            placeholder="How are you feeling today? What's on your mind? (Min 10 chars)"
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            disabled={loading}
                        ></textarea>
                    </CardContent>
                </Card>

                <div className="flex justify-end">
                    <Button
                        size="lg"
                        className="shadow-lg shadow-teal-900/10 min-w-[200px]"
                        disabled={text.length < 10 || loading}
                        onClick={handleAnalysis}
                    >
                        {loading ? (
                            <>
                                <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Analyzing...
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-4 h-4 mr-2" /> Analyze Emotional State
                            </>
                        )}
                    </Button>
                </div>

            </div>
        </div>
    );
}
