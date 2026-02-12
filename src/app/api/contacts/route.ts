import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search");
  const company = searchParams.get("company");

  const where: Record<string, unknown> = {};
  if (company) where.company = company;
  if (search) {
    where.OR = [
      { firstName: { contains: search } },
      { lastName: { contains: search } },
      { email: { contains: search } },
      { company: { contains: search } },
    ];
  }

  const contacts = await prisma.contact.findMany({
    where,
    include: { application: { select: { id: true, companyName: true, status: true } } },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(contacts);
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const contact = await prisma.contact.create({
    data: {
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email,
      phone: body.phone,
      company: body.company,
      title: body.title,
      role: body.role || "primary",
      applicationId: body.applicationId,
    },
  });

  return NextResponse.json(contact, { status: 201 });
}
