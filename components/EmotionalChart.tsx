"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const data = [
    { day: "Mon", stress: 30, energy: 80 },
    { day: "Tue", stress: 45, energy: 75 },
    { day: "Wed", stress: 60, energy: 65 }, // Mid-week dip
    { day: "Thu", stress: 50, energy: 70 },
    { day: "Fri", stress: 80, energy: 40 }, // High stress
    { day: "Sat", stress: 40, energy: 85 }, // Recovery
    { day: "Sun", stress: 25, energy: 90 },
];

export function EmotionalChart() {
    return (
        <Card className="h-full border-slate-100 shadow-sm glass-card">
            <CardHeader>
                <CardTitle className="text-slate-800">Emotional Trends (7 Days)</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px] w-full min-h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorEnergy" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorStress" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis
                            dataKey="day"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#64748b", fontSize: 12 }}
                            dy={10}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#64748b", fontSize: 12 }}
                        />
                        <Tooltip
                            contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
                        />
                        <Area
                            type="monotone"
                            dataKey="energy"
                            stroke="#14b8a6"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorEnergy)"
                            name="Energy Level"
                        />
                        <Area
                            type="monotone"
                            dataKey="stress"
                            stroke="#f59e0b"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorStress)"
                            name="Stress Level"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}
