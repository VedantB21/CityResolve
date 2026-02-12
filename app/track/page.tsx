"use client";

export const dynamic = "force-dynamic";

import Link from "next/link";
import { ArrowLeft, Zap } from "lucide-react";
import { Suspense } from "react";
import { TrackingContent } from "@/components/tracking-content";

export default function TrackPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Zap className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">
              CityResolve
            </span>
          </Link>

          <Link
            href="/"
            className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-12 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">
            Track Your Complaint
          </h1>
          <p className="mt-2 text-muted-foreground">
            Enter your complaint ID to view real-time status, SLA countdown,
            and resolution timeline.
          </p>
        </div>

        <Suspense fallback={<div>Loading...</div>}>
          <TrackingContent />
        </Suspense>
      </main>
    </div>
  );
}
