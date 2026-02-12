"use client"

import { useEffect, useRef } from "react"
import type { Complaint } from "@/lib/data"

interface ComplaintHeatmapProps {
  complaints: Complaint[]
}

// Grid-based heatmap visualization using canvas
export function ComplaintHeatmap({ complaints }: ComplaintHeatmapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    ctx.scale(dpr, dpr)

    const width = rect.width
    const height = rect.height

    // Background
    ctx.fillStyle = "hsl(210, 20%, 98%)"
    ctx.fillRect(0, 0, width, height)

    // Grid
    const gridSize = 20
    ctx.strokeStyle = "hsl(214, 20%, 92%)"
    ctx.lineWidth = 0.5
    for (let x = 0; x < width; x += gridSize) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, height)
      ctx.stroke()
    }
    for (let y = 0; y < height; y += gridSize) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(width, y)
      ctx.stroke()
    }

    // Normalize coordinates
    const lats = complaints.map((c) => c.latitude)
    const lngs = complaints.map((c) => c.longitude)
    const minLat = Math.min(...lats) - 0.005
    const maxLat = Math.max(...lats) + 0.005
    const minLng = Math.min(...lngs) - 0.005
    const maxLng = Math.max(...lngs) + 0.005

    // Draw heatmap blobs
    for (const complaint of complaints) {
      const x = ((complaint.longitude - minLng) / (maxLng - minLng)) * (width - 80) + 40
      const y = ((maxLat - complaint.latitude) / (maxLat - minLat)) * (height - 80) + 40

      const radius = complaint.priority === "high" ? 40 : complaint.priority === "medium" ? 30 : 20
      const opacity = complaint.priority === "high" ? 0.35 : complaint.priority === "medium" ? 0.25 : 0.15

      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius)
      if (complaint.priority === "high") {
        gradient.addColorStop(0, `hsla(0, 72%, 51%, ${opacity + 0.2})`)
        gradient.addColorStop(1, `hsla(0, 72%, 51%, 0)`)
      } else if (complaint.priority === "medium") {
        gradient.addColorStop(0, `hsla(38, 92%, 50%, ${opacity + 0.2})`)
        gradient.addColorStop(1, `hsla(38, 92%, 50%, 0)`)
      } else {
        gradient.addColorStop(0, `hsla(211, 100%, 50%, ${opacity + 0.2})`)
        gradient.addColorStop(1, `hsla(211, 100%, 50%, 0)`)
      }

      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.arc(x, y, radius, 0, Math.PI * 2)
      ctx.fill()
    }

    // Draw dots
    for (const complaint of complaints) {
      const x = ((complaint.longitude - minLng) / (maxLng - minLng)) * (width - 80) + 40
      const y = ((maxLat - complaint.latitude) / (maxLat - minLat)) * (height - 80) + 40

      ctx.fillStyle =
        complaint.priority === "high"
          ? "hsl(0, 72%, 51%)"
          : complaint.priority === "medium"
            ? "hsl(38, 92%, 50%)"
            : "hsl(211, 100%, 50%)"

      ctx.beginPath()
      ctx.arc(x, y, 5, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = "hsl(0, 0%, 100%)"
      ctx.beginPath()
      ctx.arc(x, y, 2, 0, Math.PI * 2)
      ctx.fill()
    }

    // Legend
    const legendY = height - 30
    const legendItems = [
      { color: "hsl(0, 72%, 51%)", label: "High Priority" },
      { color: "hsl(38, 92%, 50%)", label: "Medium Priority" },
      { color: "hsl(211, 100%, 50%)", label: "Low Priority" },
    ]
    let legendX = 16
    ctx.font = "11px system-ui, sans-serif"
    for (const item of legendItems) {
      ctx.fillStyle = item.color
      ctx.beginPath()
      ctx.arc(legendX + 5, legendY, 5, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = "hsl(220, 10%, 46%)"
      ctx.fillText(item.label, legendX + 14, legendY + 4)
      legendX += ctx.measureText(item.label).width + 30
    }
  }, [complaints])

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        className="h-80 w-full rounded-lg"
        style={{ imageRendering: "auto" }}
      />
      <p className="mt-2 text-xs text-muted-foreground">
        Showing complaint density across city coordinates. Larger, warmer zones
        indicate higher-priority clusters.
      </p>
    </div>
  )
}
