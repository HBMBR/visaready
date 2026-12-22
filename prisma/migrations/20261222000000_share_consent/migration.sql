-- Consent to share a member's profile and CV with employers hiring for
-- visa-sponsored roles.
--   shareConsentAt           when they ticked the (optional) box on the sign-up
--                            form, or agreed later on their member page.
--                            Empty means no consent, including everyone who
--                            joined before the box existed.
--   shareConsentWithdrawnAt  when they withdrew it on their member page.
ALTER TABLE "Signup" ADD COLUMN     "shareConsentAt" TIMESTAMP(3),
ADD COLUMN     "shareConsentWithdrawnAt" TIMESTAMP(3);
