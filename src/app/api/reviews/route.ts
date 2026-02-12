import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const applicationId = searchParams.get("applicationId");

  const where: Record<string, unknown> = {};
  if (status) where.status = status;
  if (applicationId) where.applicationId = applicationId;

  const reviews = await prisma.review.findMany({
    where,
    include: {
      application: { select: { id: true, companyName: true, applicationType: true, status: true } },
    },
    orderBy: { reviewDate: "desc" },
  });

  return NextResponse.json(reviews);
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const review = await prisma.review.create({
    data: {
      applicationId: body.applicationId,
      reviewerName: body.reviewerName,
      status: body.status || "in_progress",
      decision: body.decision,
      meetsMarketShare: body.meetsMarketShare || false,
      meetsTechnical: body.meetsTechnical || false,
      meetsCompliance: body.meetsCompliance || false,
      meetsUserExperience: body.meetsUserExperience || false,
      meetsPrivacy: body.meetsPrivacy || false,
      notes: body.notes,
    },
  });

  return NextResponse.json(review, { status: 201 });
}
