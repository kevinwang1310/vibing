import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const type = searchParams.get("type");
  const search = searchParams.get("search");

  const where: Record<string, unknown> = {};
  if (status) where.status = status;
  if (type) where.applicationType = type;
  if (search) {
    where.OR = [
      { companyName: { contains: search } },
      { description: { contains: search } },
      { country: { contains: search } },
    ];
  }

  const applications = await prisma.application.findMany({
    where,
    include: {
      contacts: true,
      reviews: true,
      _count: { select: { notes: true } },
    },
    orderBy: { submittedAt: "desc" },
  });

  return NextResponse.json(applications);
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const application = await prisma.application.create({
    data: {
      companyName: body.companyName,
      applicationType: body.applicationType,
      website: body.website,
      description: body.description,
      country: body.country,
      status: body.status || "pending",
    },
  });

  await prisma.auditLog.create({
    data: {
      entityType: "application",
      entityId: application.id,
      action: "created",
      details: `New ${body.applicationType} application from ${body.companyName}`,
      performedBy: "System",
    },
  });

  return NextResponse.json(application, { status: 201 });
}
