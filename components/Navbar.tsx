"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Leaf } from "lucide-react";

export function Navbar() {
    return (
        <nav className="border-b border-transparent glass sticky top-0 z-50">
            <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                    <Leaf className="h-6 w-6 text-teal-600" />
                    <span className="text-xl font-semibold text-slate-800 tracking-tight">MindShield AI</span>
                </Link>

                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
                    <Link href="#features" className="hover:text-teal-600 transition-colors">Features</Link>
                    <Link href="#privacy" className="hover:text-teal-600 transition-colors">Privacy</Link>
                    <Link href="#about" className="hover:text-teal-600 transition-colors">Our Mission</Link>
                </div>

                <div className="flex items-center gap-4">
                    {/* For the prototype, we link directly to Dashboard/Consent */}
                    <Link href="/consent">
                        <Button>Get Started</Button>
                    </Link>
                </div>
            </div>
        </nav>
    );
}
