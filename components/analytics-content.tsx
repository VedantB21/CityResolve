"use client"

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  getComplaintsByCategory,
  getComplaintsByStatus,
  getResolutionTrend,
  getDepartmentPerformance,
  MOCK_COMPLAINTS,
} from "@/lib/data"
import { ComplaintHeatmap } from "@/components/complaint-heatmap"

const categoryData = getComplaintsByCategory()
const statusData = getComplaintsByStatus()
const trendData = getResolutionTrend()
const deptPerformance = getDepartmentPerformance()

const PIE_COLORS = [
  "hsl(211, 100%, 50%)",
  "hsl(160, 84%, 39%)",
  "hsl(38, 92%, 50%)",
  "hsl(0, 72%, 51%)",
  "hsl(262, 52%, 47%)",
]

function DeptScoreBadge({ score }: { score: number }) {
  if (score >= 85)
    return <Badge className="bg-success text-success-foreground">Excellent</Badge>
  if (score >= 70)
    return <Badge className="bg-primary text-primary-foreground">Good</Badge>
  if (score >= 55)
    return <Badge className="bg-warning text-warning-foreground">Average</Badge>
  return <Badge className="bg-destructive text-destructive-foreground">Poor</Badge>
}

export function AnalyticsContent() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Comprehensive insights into grievance patterns, department
          performance, and resolution trends.
        </p>
      </div>

      {/* Charts Row 1 */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Complaints by Category */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Complaints by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
                <XAxis
                  dataKey="category"
                  tick={{ fontSize: 11, fill: "hsl(220, 10%, 46%)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "hsl(220, 10%, 46%)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: "hsl(0, 0%, 100%)",
                    border: "1px solid hsl(214, 20%, 90%)",
                    borderRadius: "8px",
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="count" fill="hsl(211, 100%, 50%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Complaints by Status */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Complaints by Status</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={100}
                  paddingAngle={4}
                  dataKey="count"
                  nameKey="status"
                >
                  {statusData.map((_, index) => (
                    <Cell
                      key={`cell-${
                        // biome-ignore lint: index is fine here
                        index
                      }`}
                      fill={PIE_COLORS[index % PIE_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "hsl(0, 0%, 100%)",
                    border: "1px solid hsl(214, 20%, 90%)",
                    borderRadius: "8px",
                    fontSize: 12,
                  }}
                />
                <Legend
                  verticalAlign="bottom"
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: 12 }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Resolution Trend */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Resolution Trend (Last 6 Months)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 12, fill: "hsl(220, 10%, 46%)" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: "hsl(220, 10%, 46%)" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  background: "hsl(0, 0%, 100%)",
                  border: "1px solid hsl(214, 20%, 90%)",
                  borderRadius: "8px",
                  fontSize: 12,
                }}
              />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
              <Line
                type="monotone"
                dataKey="submitted"
                stroke="hsl(0, 72%, 51%)"
                strokeWidth={2}
                dot={{ r: 4 }}
                name="Submitted"
              />
              <Line
                type="monotone"
                dataKey="resolved"
                stroke="hsl(160, 84%, 39%)"
                strokeWidth={2}
                dot={{ r: 4 }}
                name="Resolved"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Department Performance */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Department Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {deptPerformance.map((dept) => (
              <div key={dept.department} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {dept.department}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {dept.resolved}/{dept.totalComplaints} resolved | Avg{" "}
                      {dept.avgResolutionHours}h | SLA {dept.slaComplianceRate}%
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-bold text-foreground">
                      {dept.score}
                    </span>
                    <DeptScoreBadge score={dept.score} />
                  </div>
                </div>
                <Progress value={dept.score} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Complaint Heatmap */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Complaint Heatmap</CardTitle>
        </CardHeader>
        <CardContent>
          <ComplaintHeatmap complaints={MOCK_COMPLAINTS} />
        </CardContent>
      </Card>
    </div>
  )
}
