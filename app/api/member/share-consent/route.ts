import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { currentMember } from "@/lib/member-auth";
import { getSiteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

// The signed-in member agrees to, or withdraws from, having their profile and
// CV shared with employers. Posted by the two small forms on the member page.
// The session cookie is SameSite=Lax, so another site can't post this for them.
export async function POST(request: NextRequest) {
  const member = await currentMember().catch(() => null);
  if (!member) return NextResponse.redirect(`${getSiteUrl()}/member/login`, 303);

  const form = await request.formData().catch(() => null);
  const share = form?.get("share");

  try {
    if (share === "on") {
      // Keep the original date if they had already agreed.
      if (!member.shareConsentAt) {
        await prisma.signup.update({
          where: { id: member.id },
          data: { shareConsentAt: new Date(), shareConsentWithdrawnAt: null },
        });
      }
    } else if (share === "off") {
      if (member.shareConsentAt) {
        await prisma.signup.update({
          where: { id: member.id },
          data: { shareConsentAt: null, shareConsentWithdrawnAt: new Date() },
        });
      }
    }
  } catch (err) {
    console.error("[share-consent] update failed:", err);
  }

  return NextResponse.redirect(`${getSiteUrl()}/member`, 303);
}
