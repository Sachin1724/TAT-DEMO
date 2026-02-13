"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox"; // We need to create this later or mock it for now
import { ShieldAlert, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function ConsentPage() {
    const [agreed, setAgreed] = useState(false);

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
            <Card className="max-w-lg w-full shadow-lg border-teal-100">
                <CardHeader className="text-center space-y-4 pb-2">
                    <div className="mx-auto w-12 h-12 bg-teal-50 rounded-full flex items-center justify-center text-teal-600">
                        <ShieldAlert className="w-6 h-6" />
                    </div>
                    <CardTitle className="text-2xl">Before We Begin</CardTitle>
                    <CardDescription className="text-base text-slate-600">
                        MindShield AI is a tool for self-awareness, not a medical device. Please confirm you understand our ethical guidelines.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-4">
                    <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 text-sm text-slate-700 space-y-3">
                        <p><strong>1. Not a Diagnosis:</strong> This app does not provide medical diagnoses or treatment.</p>
                        <p><strong>2. Privacy First:</strong> Your data is processed locally where possible and stored securely. You own your data.</p>
                        <p><strong>3. Crisis Support:</strong> If you are in immediate danger, please contact emergency services. This AI cannot intervene in crises.</p>
                    </div>

                    <div className="flex items-start space-x-3 pt-4">
                        <input
                            type="checkbox"
                            id="consent"
                            className="mt-1 h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                            checked={agreed}
                            onChange={(e) => setAgreed(e.target.checked)}
                        />
                        <label htmlFor="consent" className="text-sm font-medium leading-none text-slate-700 cursor-pointer select-none">
                            I understand that this is a supportive tool, not a doctor, and I agree to the privacy policy.
                        </label>
                    </div>
                </CardContent>
                <CardFooter>
                    <Link href={agreed ? "/dashboard" : "#"} className="w-full" aria-disabled={!agreed} tabIndex={agreed ? 0 : -1}>
                        <Button className="w-full h-12 text-base" disabled={!agreed}>
                            Continue Safely <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                    </Link>
                </CardFooter>
            </Card>
        </div>
    );
}
