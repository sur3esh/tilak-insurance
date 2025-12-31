// app/api/policy-request/route.ts
import  prisma  from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    console.log("Received data:", body);  // Terminal mein dekho data aa raha hai ya nahi

    const newRequest = await prisma.policyRequest.create({
      data: {
        name: body.name,
        phone: body.phone,
        email: body.email,
        policyType: body.policyType,
        goal: body.goal || "",
      },
    });

    return NextResponse.json({ success: true, data: newRequest });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ success: false, error: "Failed to save" }, { status: 500 });
  }
}

// GET method optional (testing ke liye)
export async function GET() {
  const requests = await prisma.policyRequest.findMany();
  return NextResponse.json(requests);
}