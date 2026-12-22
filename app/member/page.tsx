import CardPage from "@/components/CardPage";
import ShareLinks from "@/components/ShareLinks";
import { prisma } from "@/lib/db";
import { requireMember } from "@/lib/member-auth";
import { SHARE_TEXT, referralUrl } from "@/lib/referral";

export const dynamic = "force-dynamic";

export default async function MemberPage() {
  const member = await requireMember();
  const referred = await prisma.signup.count({ where: { referredById: member.id, referralCounted: true } });

  return (
    <CardPage wide>
      <div className="signup-card member-card">
        <p className="member-hi">Hi {member.firstName}</p>
        <div className="member-badge">
          <span>Founding Member</span>
          <b>You&apos;re on the VisaReady list</b>
        </div>

        <div className="share-block">
          <h3>Your referral link</h3>
          <p>Share VisaReady with friends who are looking for work abroad.</p>
          <ShareLinks link={referralUrl(member.referralCode)} text={SHARE_TEXT} />
          <p className="member-count">
            <b>{referred}</b> friend{referred === 1 ? " has" : "s have"} joined through your link
          </p>
        </div>

        <div className="share-block">
          <h3>Sharing your profile with employers</h3>
          {member.shareConsentAt ? (
            <>
              <p>
                You&apos;ve agreed that VisaReady may share your profile and CV with employers hiring for
                visa-sponsored roles. You can withdraw this at any time.
              </p>
              <form action="/api/member/share-consent" method="post">
                <input type="hidden" name="share" value="off" />
                <button type="submit" className="linkish">Stop sharing my profile</button>
              </form>
            </>
          ) : (
            <>
              <p>
                We don&apos;t share your profile with employers. If you&apos;d like us to, you can agree that
                VisaReady may share your profile and CV with employers hiring for visa-sponsored roles. You can
                withdraw this at any time.
              </p>
              <form action="/api/member/share-consent" method="post">
                <input type="hidden" name="share" value="on" />
                <button type="submit" className="btn btn-fill" style={{ padding: "10px 22px" }}>
                  I agree, share my profile
                </button>
              </form>
            </>
          )}
        </div>

        <p className="member-soon">
          The full platform is coming soon. We&apos;ll email you your early-access link.
        </p>

        <form action="/api/member/logout" method="post" className="member-out">
          <button type="submit" className="linkish">Sign out</button>
        </form>
      </div>
    </CardPage>
  );
}
