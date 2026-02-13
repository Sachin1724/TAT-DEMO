"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Send, Sparkles, Bot, User } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { chatWithCompanion } from "@/app/actions/chat";

interface Message {
    id: string;
    role: "user" | "ai";
    content: string;
}

export default function CompanionPage() {
    const [messages, setMessages] = useState<Message[]>([
        { id: "welcome", role: "ai", content: "Hello. I'm here to listen without judgment. How are you feeling right now?" }
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || loading) return;

        const userMsg: Message = { id: Date.now().toString(), role: "user", content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setLoading(true);

        // Prepare history for context (last 5 messages)
        const history = messages.slice(-5).map(m => m.content);

        try {
            const { reply, error } = await chatWithCompanion(userMsg.content, history);

            if (error) {
                // Handle error gracefully in UI
                setMessages(prev => [...prev, { id: Date.now().toString(), role: "ai", content: "I'm having a little trouble connecting right now, but I hear you." }]);
            } else if (reply) {
                setMessages(prev => [...prev, { id: Date.now().toString(), role: "ai", content: reply }]);
            }

        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 font-[family-name:var(--font-outfit)] flex flex-col">

            {/* Header */}
            <header className="bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 h-16 flex items-center justify-between sticky top-0 z-40 shadow-sm">
                <div className="flex items-center gap-4">
                    <Link href="/dashboard" className="text-slate-500 hover:text-slate-800 transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center text-teal-600">
                            <Bot className="w-5 h-5" />
                        </div>
                        <div>
                            <h1 className="font-semibold text-slate-800 leading-tight">MindShield Companion</h1>
                            <p className="text-xs text-green-600 flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> Online
                            </p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
                <div className="max-w-3xl mx-auto space-y-6 pb-4">
                    {messages.map((msg) => (
                        <div
                            key={msg.id}
                            className={cn(
                                "flex gap-3 max-w-[85%] md:max-w-[70%]",
                                msg.role === "user" ? "ml-auto flex-row-reverse" : ""
                            )}
                        >
                            <div className={cn(
                                "w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center",
                                msg.role === "user" ? "bg-slate-200 text-slate-600" : "bg-teal-100 text-teal-600"
                            )}>
                                {msg.role === "user" ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                            </div>
                            <div className={cn(
                                "p-4 rounded-2xl text-sm leading-relaxed shadow-sm",
                                msg.role === "user"
                                    ? "bg-slate-900 text-white rounded-tr-none"
                                    : "bg-white text-slate-700 border border-slate-100 rounded-tl-none"
                            )}>
                                {msg.content}
                            </div>
                        </div>
                    ))}

                    {loading && (
                        <div className="flex gap-3 max-w-[85%]">
                            <div className="w-8 h-8 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center">
                                <Sparkles className="w-4 h-4" />
                            </div>
                            <div className="bg-white border border-slate-100 p-4 rounded-2xl rounded-tl-none flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                            </div>
                        </div>
                    )}
                    <div ref={scrollRef} />
                </div>
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-slate-100">
                <div className="max-w-3xl mx-auto relative">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSend()}
                        placeholder="Type a message..."
                        className="w-full pl-6 pr-14 py-4 bg-slate-50 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all text-slate-700 placeholder:text-slate-400"
                        disabled={loading}
                        autoFocus
                    />
                    <Button
                        size="icon"
                        className={cn(
                            "absolute right-2 top-2 rounded-full transition-all",
                            input.trim() ? "bg-teal-600 hover:bg-teal-700" : "bg-slate-200 text-slate-400 hover:bg-slate-300"
                        )}
                        onClick={handleSend}
                        disabled={!input.trim() || loading}
                    >
                        <Send className="w-4 h-4" />
                    </Button>
                </div>
                <p className="text-center text-[10px] text-slate-400 mt-2">
                    AI Companion is for support only and does not replace professional care.
                </p>
            </div>

        </div>
    );
}
