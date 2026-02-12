import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const application = await prisma.application.findUnique({
    where: { id },
    include: {
      contacts: true,
      reviews: { orderBy: { reviewDate: "desc" } },
      notes: { orderBy: { createdAt: "desc" } },
    },
  });

  if (!application) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(application);
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();

  const existing = await prisma.application.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const application = await prisma.application.update({
    where: { id },
    data: body,
  });

  if (body.status && body.status !== existing.status) {
    await prisma.auditLog.create({
      data: {
        entityType: "application",
        entityId: id,
        action: "status_changed",
        details: `Status changed from ${existing.status} to ${body.status}`,
        performedBy: body.performedBy || "System",
      },
    });
  }

  return NextResponse.json(application);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  await prisma.application.delete({ where: { id } });

  return NextResponse.json({ success: true });
}
