import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();

  const review = await prisma.review.update({
    where: { id },
    data: body,
  });

  // If review is completed with a decision, update the application status
  if (body.status === "completed" && body.decision) {
    const newStatus = body.decision === "eligible" ? "approved" : body.decision === "not_eligible" ? "rejected" : undefined;
    if (newStatus) {
      await prisma.application.update({
        where: { id: review.applicationId },
        data: { status: newStatus },
      });
      await prisma.auditLog.create({
        data: {
          entityType: "application",
          entityId: review.applicationId,
          action: "status_changed",
          details: `Review completed. Decision: ${body.decision}. Application status changed to ${newStatus}.`,
          performedBy: body.reviewerName || "System",
        },
      });
    }
  }

  return NextResponse.json(review);
}
