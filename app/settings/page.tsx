"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, User, Bell, Lock, LogOut, ChevronRight, Download, Trash2 } from "lucide-react";
import Link from "next/link";
import { Checkbox } from "@/components/ui/checkbox";

export default function SettingsPage() {
    return (
        <div className="min-h-screen bg-slate-50 font-[family-name:var(--font-outfit)] p-6">
            <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">

                <Link href="/dashboard" className="inline-flex items-center text-slate-500 hover:text-slate-800 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
                </Link>

                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Settings</h1>
                    <p className="text-slate-500 mt-2">Manage your account, privacy, and preferences.</p>
                </div>

                {/* Profile Section */}
                <Card className="border-slate-100 shadow-sm">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <User className="w-5 h-5 text-slate-500" /> Account Profile
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center gap-4">
                            <div className="h-16 w-16 bg-teal-100 rounded-full flex items-center justify-center text-teal-700 text-xl font-bold">
                                U
                            </div>
                            <div>
                                <div className="font-medium text-slate-900">User Account</div>
                                <div className="text-sm text-slate-400">user@example.com</div>
                            </div>
                            <Button variant="outline" size="sm" className="ml-auto">Edit</Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Privacy & Data */}
                <Card className="border-slate-100 shadow-sm">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Lock className="w-5 h-5 text-slate-500" /> Privacy & Data
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">

                        <div className="flex items-start space-x-3 p-3 bg-slate-50 rounded-lg">
                            <Checkbox id="local-only" checked disabled />
                            <div className="grid gap-1.5 leading-none">
                                <label htmlFor="local-only" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                    Local-First Processing
                                </label>
                                <p className="text-xs text-slate-500">
                                    Journals are analyzed in real-time. We do not store your raw entry text on our servers long-term.
                                </p>
                            </div>
                        </div>

                        <div className="pt-2 space-y-2">
                            <Button variant="ghost" className="w-full justify-start text-slate-600">
                                <Download className="w-4 h-4 mr-2" /> Download My Data
                            </Button>
                            <Button variant="ghost" className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50">
                                <Trash2 className="w-4 h-4 mr-2" /> Delete Account & Data
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Preferences */}
                <Card className="border-slate-100 shadow-sm">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Bell className="w-5 h-5 text-slate-500" /> Notifications
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between py-2">
                            <span className="text-sm text-slate-700">Daily Mindfulness Reminder</span>
                            <Checkbox />
                        </div>
                        <div className="flex items-center justify-between py-2">
                            <span className="text-sm text-slate-700">Weekly Insight Summary</span>
                            <Checkbox checked />
                        </div>
                    </CardContent>
                </Card>

                <div className="pt-6">
                    <Button variant="secondary" className="w-full text-slate-500 hover:text-slate-800">
                        <LogOut className="w-4 h-4 mr-2" /> Log Out
                    </Button>
                    <div className="text-center mt-4 text-xs text-slate-300">
                        MindShield AI v0.2.0 (Beta)
                    </div>
                </div>

            </div>
        </div>
    );
}
