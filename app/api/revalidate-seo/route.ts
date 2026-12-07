import crypto from "node:crypto"
import { revalidatePath, revalidateTag } from "next/cache"
import { NextResponse } from "next/server"
import { normalizeSeoPath } from "@/lib/mydailykit"

export const runtime = "nodejs"

const MAX_TIMESTAMP_AGE_SECONDS = 300

interface RevalidateSeoEvent {
  event?: string
  paths?: unknown
}

function parseTimestampSeconds(rawTimestamp: string): number | null {
  const trimmed = rawTimestamp.trim()
  if (!/^\d+$/.test(trimmed)) return null

  const value = Number(trimmed)
  if (!Number.isFinite(value)) return null

  // Support both unix seconds and unix milliseconds
  return value > 1e12 ? Math.floor(value / 1000) : value
}

function verifySignature(secret: string, timestamp: string, rawBody: string, signatureHeader: string): boolean {
  const expected = `sha256=${crypto.createHmac("sha256", secret).update(`${timestamp}.${rawBody}`).digest("hex")}`
  const expectedBuffer = Buffer.from(expected, "utf8")
  const actualBuffer = Buffer.from(signatureHeader.trim(), "utf8")

  if (expectedBuffer.length !== actualBuffer.length) {
    return false
  }

  return crypto.timingSafeEqual(expectedBuffer, actualBuffer)
}

export async function POST(request: Request) {
  const webhookSecret = process.env.MYDAILYKIT_WEBHOOK_SECRET
  if (!webhookSecret) {
    return NextResponse.json({ error: "Webhook secret not configured" }, { status: 500 })
  }

  const signature = request.headers.get("x-mydailykit-signature")
  const timestamp = request.headers.get("x-mydailykit-timestamp")

  if (!signature || !timestamp) {
    return NextResponse.json({ error: "Missing signature or timestamp header" }, { status: 401 })
  }

  const tsSeconds = parseTimestampSeconds(timestamp)
  if (tsSeconds === null) {
    return NextResponse.json({ error: "Invalid timestamp header" }, { status: 401 })
  }

  const nowSeconds = Math.floor(Date.now() / 1000)
  if (Math.abs(nowSeconds - tsSeconds) > MAX_TIMESTAMP_AGE_SECONDS) {
    return NextResponse.json({ error: "Webhook timestamp expired" }, { status: 401 })
  }

  const rawBody = await request.text()

  if (!verifySignature(webhookSecret, timestamp, rawBody, signature)) {
    return NextResponse.json({ error: "Invalid webhook signature" }, { status: 401 })
  }

  let payload: RevalidateSeoEvent = {}
  if (rawBody.trim()) {
    try {
      payload = JSON.parse(rawBody) as RevalidateSeoEvent
    } catch {
      return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 })
    }
  }

  const rawPaths = Array.isArray(payload.paths)
    ? payload.paths.filter((p): p is string => typeof p === "string" && p.trim().length > 0)
    : []

  const revalidatedTags: string[] = []
  const uniquePaths = Array.from(new Set(rawPaths.map((path) => normalizeSeoPath(path))))
  const isDefaultsUpdate =
    payload.event === "seo.defaults.updated" || uniquePaths.includes("/") || uniquePaths.length === 0

  if (isDefaultsUpdate) {
    revalidateTag("mydailykit-seo", { expire: 0 })
    revalidatedTags.push("mydailykit-seo")
    revalidatePath("/", "layout")
  }

  for (const path of uniquePaths) {
    const tag = `mydailykit-seo:${path}`
    revalidateTag(tag, { expire: 0 })
    revalidatedTags.push(tag)
    if (!isDefaultsUpdate) {
      revalidatePath(path)
    }
  }

  return NextResponse.json({
    revalidated: true,
    tags: revalidatedTags,
    revalidatedLayout: isDefaultsUpdate,
    timestamp: new Date().toISOString(),
  })
}
