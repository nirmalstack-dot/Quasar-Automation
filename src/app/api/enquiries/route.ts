import { NextRequest, NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validations";
import { checkRateLimit } from "@/lib/rate-limit";
import { saveEnquiryToMongo } from "@/lib/mongodb";
import { sendEnquiryNotificationEmail } from "@/lib/email";

export async function POST(request: NextRequest) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const clientIp =
      forwardedFor?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "anonymous";

    const rate = checkRateLimit(clientIp);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: `Too many enquiry submissions. Please try again in ${rate.retryAfterSeconds ?? 60} seconds or call us directly.`,
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as unknown;
    const parsed = enquirySchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          ok: false,
          error: firstIssue?.message || "Invalid enquiry details submitted.",
        },
        { status: 400 }
      );
    }

    const {
      name,
      companyName,
      email,
      phone,
      serviceRequired,
      requirementDescription,
      website,
      formLoadedAt,
    } = parsed.data;

    // Honeypot spam trap
    if (website && website.length > 0) {
      return NextResponse.json(
        { ok: false, error: "Spam submission rejected." },
        { status: 400 }
      );
    }

    // Reject ultra-fast automated bot submissions (< 1.5s)
    if (typeof formLoadedAt === "number" && Date.now() - formLoadedAt < 1500) {
      return NextResponse.json(
        {
          ok: false,
          error: "Submission rejected. Please review your details and try again.",
        },
        { status: 400 }
      );
    }

    const cleanRecord = {
      name,
      companyName,
      email,
      phone,
      serviceRequired,
      requirementDescription,
    };

    const mongoResult = await saveEnquiryToMongo({
      ...cleanRecord,
      createdAt: new Date(),
      source: "website-enquiry-form",
    });

    const emailResult = await sendEnquiryNotificationEmail(cleanRecord);

    return NextResponse.json(
      {
        ok: true,
        storedInDatabase: mongoResult.stored,
        emailDispatched: emailResult.sent,
        message:
          emailResult.sent || mongoResult.stored
            ? "Your machining enquiry has been submitted successfully. Our team will respond shortly."
            : "Your enquiry passed validation and was received. Note: configure SMTP or MongoDB environment variables in production to persist and email enquiries automatically.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Enquiry submission failed:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Server error while processing your enquiry. Please contact +91 63809 55499 or email quasarautomation0731@gmail.com.",
      },
      { status: 500 }
    );
  }
}
