import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const entityType = searchParams.get("entityType");
  const limit = parseInt(searchParams.get("limit") || "50");

  const where: Record<string, unknown> = {};
  if (entityType) where.entityType = entityType;

  const logs = await prisma.auditLog.findMany({
    where,
    take: limit,
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(logs);
}
