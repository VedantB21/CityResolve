"use client"

import { useState } from "react"
import {
  AlertTriangle,
  Clock,
  FileText,
  TrendingUp,
  ChevronDown,
  Search,
  Shield,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  type Complaint,
  type ComplaintStatus,
  MOCK_COMPLAINTS,
  CATEGORY_LABELS,
  STATUS_LABELS,
  getSlaStatus,
} from "@/lib/data"

function PriorityBadge({ priority }: { priority: string }) {
  const styles: Record<string, string> = {
    high: "bg-destructive text-destructive-foreground",
    medium: "bg-warning text-warning-foreground",
    low: "bg-secondary text-secondary-foreground",
  }
  return <Badge className={styles[priority] || ""}>{priority.toUpperCase()}</Badge>
}

function StatusBadge({ status }: { status: ComplaintStatus }) {
  const styles: Record<ComplaintStatus, string> = {
    submitted: "bg-muted text-muted-foreground",
    assigned: "bg-primary/10 text-primary border-primary/20",
    "in-progress": "bg-warning/10 text-warning border-warning/20",
    resolved: "bg-success/10 text-success border-success/20",
  }
  return (
    <Badge variant="outline" className={styles[status]}>
      {STATUS_LABELS[status]}
    </Badge>
  )
}

function SlaIndicator({ deadline }: { deadline: string }) {
  const { isViolated, hoursRemaining } = getSlaStatus(deadline)
  if (isViolated) {
    return (
      <span className="flex items-center gap-1 text-xs font-medium text-destructive">
        <AlertTriangle className="h-3 w-3" />
        VIOLATED
      </span>
    )
  }
  if (hoursRemaining < 12) {
    return (
      <span className="flex items-center gap-1 text-xs font-medium text-warning">
        <Clock className="h-3 w-3" />
        {hoursRemaining}h left
      </span>
    )
  }
  return (
    <span className="text-xs text-muted-foreground">
      {hoursRemaining}h left
    </span>
  )
}

function TrustScoreIndicator({ score }: { score: number }) {
  const color =
    score >= 80
      ? "text-success"
      : score >= 60
        ? "text-warning"
        : "text-destructive"
  return (
    <span className={`flex items-center gap-1 text-xs font-medium ${color}`}>
      <Shield className="h-3 w-3" />
      {score}
    </span>
  )
}

const USERS_MAP: Record<string, number> = {
  u1: 92, u2: 87, u3: 74, u4: 95, u5: 68, u6: 81, u7: 45, u8: 90,
}

export function DashboardContent() {
  const [complaints, setComplaints] = useState<Complaint[]>(MOCK_COMPLAINTS)
  const [search, setSearch] = useState("")
  const [filterPriority, setFilterPriority] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")

  const totalComplaints = complaints.length
  const highPriority = complaints.filter((c) => c.priority === "high").length
  const slaViolations = complaints.filter(
    (c) => getSlaStatus(c.slaDeadline).isViolated && c.status !== "resolved"
  ).length
  const resolvedCount = complaints.filter(
    (c) => c.status === "resolved"
  ).length

  const filtered = complaints.filter((c) => {
    if (search && !c.id.toLowerCase().includes(search.toLowerCase()) && !c.description.toLowerCase().includes(search.toLowerCase()) && !c.userName.toLowerCase().includes(search.toLowerCase()))
      return false
    if (filterPriority !== "all" && c.priority !== filterPriority) return false
    if (filterStatus !== "all" && c.status !== filterStatus) return false
    return true
  })

  function updateStatus(id: string, newStatus: ComplaintStatus) {
    setComplaints((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              status: newStatus,
              resolvedAt:
                newStatus === "resolved" ? new Date().toISOString() : c.resolvedAt,
            }
          : c
      )
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Overview of all urban grievances and service requests.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <FileText className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Complaints</p>
              <p className="text-2xl font-bold text-foreground">
                {totalComplaints}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-destructive/10">
              <AlertTriangle className="h-6 w-6 text-destructive" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">High Priority</p>
              <p className="text-2xl font-bold text-foreground">
                {highPriority}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-warning/10">
              <Clock className="h-6 w-6 text-warning" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">SLA Violations</p>
              <p className="text-2xl font-bold text-foreground">
                {slaViolations}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-success/10">
              <TrendingUp className="h-6 w-6 text-success" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Resolved</p>
              <p className="text-2xl font-bold text-foreground">
                {resolvedCount}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters & Table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="text-lg">All Complaints</CardTitle>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search ID, name, description..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-9 w-56 pl-9"
                />
              </div>
              <Select
                value={filterPriority}
                onValueChange={setFilterPriority}
              >
                <SelectTrigger className="h-9 w-32">
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="h-9 w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="submitted">Submitted</SelectItem>
                  <SelectItem value="assigned">Assigned</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>ID</TableHead>
                <TableHead>Citizen</TableHead>
                <TableHead className="hidden md:table-cell">Category</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden lg:table-cell">Department</TableHead>
                <TableHead className="hidden lg:table-cell">SLA</TableHead>
                <TableHead className="hidden md:table-cell">Trust</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="font-mono text-xs font-medium">
                    {c.id}
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {c.userName}
                      </p>
                      <p className="max-w-[200px] truncate text-xs text-muted-foreground">
                        {c.description}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <span className="text-xs text-muted-foreground">
                      {CATEGORY_LABELS[c.category]}
                    </span>
                  </TableCell>
                  <TableCell>
                    <PriorityBadge priority={c.priority} />
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={c.status} />
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    <span className="text-xs">{c.department}</span>
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    <SlaIndicator deadline={c.slaDeadline} />
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <TrustScoreIndicator score={USERS_MAP[c.userId] || 70} />
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <ChevronDown className="h-4 w-4" />
                          <span className="sr-only">Actions</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => updateStatus(c.id, "assigned")}
                        >
                          Mark Assigned
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => updateStatus(c.id, "in-progress")}
                        >
                          Mark In Progress
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => updateStatus(c.id, "resolved")}
                        >
                          Mark Resolved
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={9} className="py-12 text-center">
                    <p className="text-sm text-muted-foreground">
                      No complaints found matching your filters.
                    </p>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
