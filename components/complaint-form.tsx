"use client"

import React from "react"

import { useState } from "react"
import Link from "next/link"
import { MapPin, Upload, CheckCircle2, ArrowRight, Brain } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  type Category,
  CATEGORY_LABELS,
  CATEGORY_DEPARTMENT_MAP,
  calculatePriority,
  generateComplaintId,
  getSlaDeadline,
} from "@/lib/data"

interface SubmissionResult {
  id: string
  priority: string
  score: number
  reasons: string[]
  department: string
  slaDeadline: string
}

export function ComplaintForm() {
  const [category, setCategory] = useState<Category | "">("")
  const [description, setDescription] = useState("")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [latitude, setLatitude] = useState("28.6139")
  const [longitude, setLongitude] = useState("77.2090")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [result, setResult] = useState<SubmissionResult | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})

  function validate(): boolean {
    const e: Record<string, string> = {}
    if (!name.trim()) e.name = "Name is required"
    if (!email.trim()) e.email = "Email is required"
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Invalid email"
    if (!category) e.category = "Please select a category"
    if (!description.trim()) e.description = "Description is required"
    else if (description.trim().length < 20)
      e.description = "Please provide more detail (at least 20 characters)"
    setErrors(e)
    return Object.keys(e).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)

    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500))

    const { priority, score, reasons } = calculatePriority(description, 0, 0)
    const department = CATEGORY_DEPARTMENT_MAP[category as Category]
    const id = generateComplaintId()
    const slaDeadline = getSlaDeadline(category as Category)

    setResult({ id, priority, score, reasons, department, slaDeadline })
    setIsSubmitting(false)
  }

  if (result) {
    return (
      <Card className="border-success/30 bg-success/5">
        <CardContent className="p-8">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
              <CheckCircle2 className="h-8 w-8 text-success" />
            </div>
            <h2 className="mt-4 text-2xl font-bold text-foreground">
              Complaint Submitted Successfully
            </h2>
            <p className="mt-2 text-muted-foreground">
              Your complaint has been registered and is being processed.
            </p>

            <div className="mt-6 w-full rounded-lg border border-border bg-card p-4">
              <div className="grid gap-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Complaint ID</span>
                  <span className="font-mono font-bold text-foreground">
                    {result.id}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Priority</span>
                  <Badge
                    className={
                      result.priority === "high"
                        ? "bg-destructive text-destructive-foreground"
                        : result.priority === "medium"
                          ? "bg-warning text-warning-foreground"
                          : "bg-secondary text-secondary-foreground"
                    }
                  >
                    {result.priority.toUpperCase()} (Score: {result.score})
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Department</span>
                  <span className="font-medium text-foreground">
                    {result.department}
                  </span>
                </div>
              </div>
            </div>

            {result.reasons.length > 0 && (
              <div className="mt-4 w-full rounded-lg border border-border bg-card p-4">
                <div className="mb-2 flex items-center gap-2 text-sm font-medium text-foreground">
                  <Brain className="h-4 w-4 text-primary" />
                  AI Priority Analysis
                </div>
                <ul className="space-y-1 text-left text-sm text-muted-foreground">
                  {result.reasons.map((reason) => (
                    <li key={reason} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                      {reason}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6 flex gap-3">
              <Link href={`/track?id=${result.id}`}>
                <Button className="gap-2">
                  Track Complaint
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Button
                variant="outline"
                onClick={() => {
                  setResult(null)
                  setCategory("")
                  setDescription("")
                  setName("")
                  setEmail("")
                }}
              >
                Submit Another
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardContent className="space-y-4 p-6">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
            Your Information
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className={errors.name ? "border-destructive" : ""}
              />
              {errors.name && (
                <p className="text-xs text-destructive">{errors.name}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className={errors.email ? "border-destructive" : ""}
              />
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-4 p-6">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
            Complaint Details
          </h3>
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select
              value={category}
              onValueChange={(v) => setCategory(v as Category)}
            >
              <SelectTrigger
                className={errors.category ? "border-destructive" : ""}
              >
                <SelectValue placeholder="Select complaint category" />
              </SelectTrigger>
              <SelectContent>
                {(
                  Object.entries(CATEGORY_LABELS) as [Category, string][]
                ).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.category && (
              <p className="text-xs text-destructive">{errors.category}</p>
            )}
            {category && (
              <p className="text-xs text-muted-foreground">
                Auto-assigned to:{" "}
                <span className="font-medium text-foreground">
                  {CATEGORY_DEPARTMENT_MAP[category]}
                </span>
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the issue in detail. Include location landmarks, severity, and any relevant information..."
              rows={5}
              className={errors.description ? "border-destructive" : ""}
            />
            {errors.description && (
              <p className="text-xs text-destructive">{errors.description}</p>
            )}
            <p className="text-xs text-muted-foreground">
              Tip: Mention nearby landmarks (hospital, school, market) for
              better priority classification.
            </p>
          </div>
          <div className="space-y-2">
            <Label>Attach Image (optional)</Label>
            <div className="flex h-24 cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-border transition-colors hover:border-primary/30 hover:bg-muted/50">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Upload className="h-4 w-4" />
                Click to upload or drag and drop
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-4 p-6">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
            Location
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="lat">Latitude</Label>
              <Input
                id="lat"
                value={latitude}
                onChange={(e) => setLatitude(e.target.value)}
                placeholder="28.6139"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lng">Longitude</Label>
              <Input
                id="lng"
                value={longitude}
                onChange={(e) => setLongitude(e.target.value)}
                placeholder="77.2090"
              />
            </div>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="gap-2 bg-transparent"
            onClick={() => {
              if ("geolocation" in navigator) {
                navigator.geolocation.getCurrentPosition((pos) => {
                  setLatitude(pos.coords.latitude.toFixed(4))
                  setLongitude(pos.coords.longitude.toFixed(4))
                })
              }
            }}
          >
            <MapPin className="h-3.5 w-3.5" />
            Auto-detect Location
          </Button>
        </CardContent>
      </Card>

      <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
        {isSubmitting ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
            Processing with AI...
          </span>
        ) : (
          "Submit Complaint"
        )}
      </Button>
    </form>
  )
}
