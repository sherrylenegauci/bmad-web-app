import type { Metadata } from "next"
import Link from "next/link"
import { DeleteAccountSection } from "@/components/account/DeleteAccountSection"

export const metadata: Metadata = {
  title: "Privacy Settings | Brew & Bass",
  description: "Manage your privacy settings and account data.",
}

export default function AccountPrivacyPage() {
  return (
    <>
      <Link
        href="/account"
        className="font-body text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        &larr; Back to account
      </Link>

      <h1 className="mt-6 text-2xl font-semibold tracking-tight">Privacy Settings</h1>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Your Data Rights</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Under the UK GDPR, you have the right to access, correct, and delete your personal data.
          Read our full{" "}
          <Link href="/privacy" className="underline hover:text-foreground">
            privacy policy
          </Link>{" "}
          for details.
        </p>
      </section>

      <DeleteAccountSection />
    </>
  )
}
