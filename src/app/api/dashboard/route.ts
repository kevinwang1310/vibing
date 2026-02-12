import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const [
    totalApplications,
    pendingApplications,
    underReviewApplications,
    approvedApplications,
    rejectedApplications,
    searchEngineApps,
    browserApps,
    totalContacts,
    pendingReviews,
    completedReviews,
    recentApplications,
    recentAuditLog,
  ] = await Promise.all([
    prisma.application.count(),
    prisma.application.count({ where: { status: "pending" } }),
    prisma.application.count({ where: { status: "under_review" } }),
    prisma.application.count({ where: { status: "approved" } }),
    prisma.application.count({ where: { status: "rejected" } }),
    prisma.application.count({ where: { applicationType: "search_engine" } }),
    prisma.application.count({ where: { applicationType: "browser" } }),
    prisma.contact.count(),
    prisma.review.count({ where: { status: "in_progress" } }),
    prisma.review.count({ where: { status: "completed" } }),
    prisma.application.findMany({
      take: 5,
      orderBy: { submittedAt: "desc" },
      include: { _count: { select: { contacts: true, reviews: true } } },
    }),
    prisma.auditLog.findMany({
      take: 10,
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return NextResponse.json({
    stats: {
      totalApplications,
      pendingApplications,
      underReviewApplications,
      approvedApplications,
      rejectedApplications,
      searchEngineApps,
      browserApps,
      totalContacts,
      pendingReviews,
      completedReviews,
    },
    recentApplications,
    recentAuditLog,
  });
}
