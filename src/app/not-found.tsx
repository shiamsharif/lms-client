import Link from "next/link";
import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
export default function NotFound() { return <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center"><SearchX className="size-10 text-primary" /><h1 className="mt-5 text-3xl font-semibold">We couldn’t find that page</h1><p className="mt-2 text-muted-foreground">It may have moved, or it may no longer be available.</p><Button asChild className="mt-6"><Link href="/">Return home</Link></Button></main>; }
