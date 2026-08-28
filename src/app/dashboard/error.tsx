"use client";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
export default function DashboardError({ reset }: { error: Error & { digest?: string }; reset: () => void }) { return <div className="flex min-h-96 flex-col items-center justify-center text-center"><AlertTriangle className="size-9 text-destructive" /><h1 className="mt-4 text-xl font-semibold">We couldn’t load this page</h1><p className="mt-2 text-sm text-muted-foreground">The service may be temporarily unavailable.</p><Button onClick={reset} className="mt-5">Try again</Button></div>; }
