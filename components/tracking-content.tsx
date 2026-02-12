"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import {
  Search,
  CheckCircle2,
  Circle,
  Clock,
  AlertTriangle,
  MapPin,
  Brain,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  type Complaint,
  type ComplaintStatus,
  CATEGORY_LABELS,
  STATUS_LABELS,
  getComplaintById,
  getSlaStatus,
  calculatePriority,
} from "@/lib/data"

const STATUS_ORDER: ComplaintStatus[] = [
  "submitted",
  "assigned",
  "in-progress",
  "resolved",
]

function getStatusIndex(status: ComplaintStatus): number {
  return STATUS_ORDER.indexOf(status)
}

function SlaCountdown({ deadline, status }: { deadline: string; status: ComplaintStatus }) {
  const [sla, setSla] = useState(getSlaStatus(deadline))

  useEffect(() => {
    if (status === "resolved") return
    const interval = setInterval(() => {
      setSla(getSlaStatus(deadline))
    }, 60000)
    return () => clearInterval(interval)
  }, [deadline, status])

  if (status === "resolved") {
    return (
      <div className="rounded-lg border border-success/30 bg-success/5 p-4">
        <div className="flex items-center gap-2 text-sm font-medium text-success">
          <CheckCircle2 className="h-4 w-4" />
          Complaint Resolved
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          This complaint has been successfully resolved.
        </p>
      </div>
    )
  }

  if (sla.isViolated) {
    return (
      <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4">
        <div className="flex items-center gap-2 text-sm font-medium text-destructive">
          <AlertTriangle className="h-4 w-4" />
          SLA VIOLATED
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          This complaint has exceeded its SLA deadline by{" "}
          {Math.abs(sla.hoursRemaining)} hours. Escalation is in progress.
        </p>
      </div>
    )
  }

  const hours = Math.floor(sla.hoursRemaining)
  const minutes = Math.round((sla.hoursRemaining - hours) * 60)
  const isUrgent = sla.hoursRemaining < 12

  return (
    <div
      className={`rounded-lg border p-4 ${
        isUrgent
          ? "border-warning/30 bg-warning/5"
          : "border-border bg-muted/30"
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          <Clock className="h-4 w-4 text-muted-foreground" />
          SLA Countdown
        </div>
        {isUrgent && (
          <Badge className="bg-warning text-warning-foreground">Urgent</Badge>
        )}
      </div>
      <div className="mt-2 flex items-baseline gap-1">
        <span className="text-3xl font-bold text-foreground">{hours}</span>
        <span className="text-sm text-muted-foreground">hrs</span>
        <span className="text-3xl font-bold text-foreground">{minutes}</span>
        <span className="text-sm text-muted-foreground">min remaining</span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-secondary">
        <div
          className={`h-full rounded-full transition-all ${
            isUrgent ? "bg-warning" : "bg-primary"
          }`}
          style={{ width: `${Math.min(sla.percentUsed, 100)}%` }}
        />
      </div>
    </div>
  )
}

export function TrackingContent() {
  const searchParams = useSearchParams()
  const [searchId, setSearchId] = useState(searchParams.get("id") || "")
  const [complaint, setComplaint] = useState<Complaint | null>(null)
  const [notFound, setNotFound] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  useEffect(() => {
    const id = searchParams.get("id")
    if (id) {
      const found = getComplaintById(id)
      setComplaint(found || null)
      setNotFound(!found)
      setHasSearched(true)
      setSearchId(id)
    }
  }, [searchParams])

  function handleSearch() {
    if (!searchId.trim()) return
    const found = getComplaintById(searchId.trim().toUpperCase())
    setComplaint(found || null)
    setNotFound(!found)
    setHasSearched(true)
  }

  const priorityInfo = complaint
    ? calculatePriority(
        complaint.description,
        complaint.duplicateCount,
        (Date.now() - new Date(complaint.createdAt).getTime()) / 3600000
      )
    : null

  return (
    <div className="space-y-6">
      {/* Search */}
      <Card>
        <CardContent className="p-6">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleSearch()
            }}
            className="flex gap-2"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Enter Complaint ID (e.g., GRV-1001)"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                className="pl-9"
              />
            </div>
            <Button type="submit" className="gap-2">
              Track
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
          {!hasSearched && (
            <p className="mt-3 text-xs text-muted-foreground">
              Try searching for: GRV-1001, GRV-1002, GRV-1003, GRV-1005
            </p>
          )}
        </CardContent>
      </Card>

      {/* Not Found */}
      {notFound && hasSearched && (
        <Card className="border-destructive/20">
          <CardContent className="py-12 text-center">
            <p className="text-sm font-medium text-destructive">
              Complaint not found
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Please check the complaint ID and try again.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Result */}
      {complaint && (
        <div className="space-y-4">
          {/* Complaint Details */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-lg font-bold text-foreground">
                      {complaint.id}
                    </span>
                    <Badge
                      className={
                        complaint.priority === "high"
                          ? "bg-destructive text-destructive-foreground"
                          : complaint.priority === "medium"
                            ? "bg-warning text-warning-foreground"
                            : "bg-secondary text-secondary-foreground"
                      }
                    >
                      {complaint.priority.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {CATEGORY_LABELS[complaint.category]} | {complaint.department}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground">
                  {new Date(complaint.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-foreground">
                {complaint.description}
              </p>
              <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {complaint.latitude.toFixed(4)}, {complaint.longitude.toFixed(4)}
                </span>
                {complaint.duplicateCount > 0 && (
                  <span>
                    {complaint.duplicateCount} similar complaint(s) reported
                  </span>
                )}
              </div>
            </CardContent>
          </Card>

          {/* SLA */}
          <SlaCountdown deadline={complaint.slaDeadline} status={complaint.status} />

          {/* Status Timeline */}
          <Card>
            <CardContent className="p-6">
              <h3 className="mb-6 text-sm font-medium text-foreground">
                Status Timeline
              </h3>
              <div className="space-y-0">
                {STATUS_ORDER.map((step, index) => {
                  const currentIndex = getStatusIndex(complaint.status)
                  const isDone = index <= currentIndex
                  const isCurrent = index === currentIndex
                  const isLast = index === STATUS_ORDER.length - 1

                  return (
                    <div key={step} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        {isDone ? (
                          <div
                            className={`flex h-8 w-8 items-center justify-center rounded-full ${
                              isCurrent
                                ? "bg-primary text-primary-foreground"
                                : "bg-success/10 text-success"
                            }`}
                          >
                            <CheckCircle2 className="h-4 w-4" />
                          </div>
                        ) : (
                          <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-border bg-background">
                            <Circle className="h-3 w-3 text-muted-foreground" />
                          </div>
                        )}
                        {!isLast && (
                          <div
                            className={`h-10 w-0.5 ${
                              index < currentIndex
                                ? "bg-success"
                                : "bg-border"
                            }`}
                          />
                        )}
                      </div>
                      <div className="pb-10">
                        <p
                          className={`text-sm font-medium ${
                            isDone ? "text-foreground" : "text-muted-foreground"
                          }`}
                        >
                          {STATUS_LABELS[step]}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {isDone
                            ? isCurrent && step !== "resolved"
                              ? "Currently at this stage"
                              : step === "resolved" && isDone
                                ? "Completed"
                                : "Completed"
                            : "Pending"}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* AI Priority Analysis */}
          {priorityInfo && priorityInfo.reasons.length > 0 && (
            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex items-center gap-2 text-sm font-medium text-foreground">
                  <Brain className="h-4 w-4 text-primary" />
                  AI Priority Analysis
                  <Badge variant="outline" className="ml-auto font-mono text-xs">
                    Score: {priorityInfo.score}
                  </Badge>
                </div>
                <ul className="space-y-2">
                  {priorityInfo.reasons.map((reason) => (
                    <li
                      key={reason}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {reason}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  )
}
