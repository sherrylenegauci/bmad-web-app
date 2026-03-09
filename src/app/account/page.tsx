import { getCurrentUser } from "@/lib/auth/session"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import { users } from "@/lib/db/schema/users"
import { eq } from "drizzle-orm"
import Link from "next/link"
import { ProfileForm } from "@/components/auth/profile-form"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

export default async function AccountPage() {
  const sessionUser = await getCurrentUser()
  if (!sessionUser?.id) redirect("/login")

  const [user] = await db
    .select({
      name: users.name,
      email: users.email,
      created_at: users.created_at,
    })
    .from(users)
    .where(eq(users.id, sessionUser.id))

  if (!user) redirect("/login")

  const createdAt = new Date(user.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="flex flex-col gap-8">
      <div>
        <Link
          href="/"
          className="font-body text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          &larr; Back to home
        </Link>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">My Account</h1>
        <p className="mt-1 font-body text-sm text-muted-foreground">
          Manage your personal details
        </p>
      </div>

      <Card className="shadow-[var(--shadow-elevated)]">
        <CardHeader className="space-y-1.5">
          <CardTitle className="text-xl tracking-tight">Profile</CardTitle>
          <CardDescription className="font-body text-sm">
            Update your name and view your account information
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ProfileForm user={{ name: user.name, email: user.email }} />
        </CardContent>
      </Card>

      <Card className="shadow-[var(--shadow-elevated)]">
        <CardHeader className="space-y-1.5">
          <CardTitle className="text-xl tracking-tight">Coffee Subscription</CardTitle>
          <CardDescription className="font-body text-sm">
            Never run out of your morning ritual
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Link
            href="/account/subscriptions"
            className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Manage Subscription
          </Link>
        </CardContent>
      </Card>

      <Card className="shadow-[var(--shadow-elevated)]">
        <CardHeader className="space-y-1.5">
          <CardTitle className="text-xl tracking-tight">Order History</CardTitle>
          <CardDescription className="font-body text-sm">
            View and track your past orders
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Link
            href="/account/orders"
            className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            View Order History
          </Link>
        </CardContent>
      </Card>

      <Card className="shadow-[var(--shadow-elevated)]">
        <CardHeader className="space-y-1.5">
          <CardTitle className="text-xl tracking-tight">Privacy Settings</CardTitle>
          <CardDescription className="font-body text-sm">
            Manage your data rights and account deletion
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Link
            href="/account/privacy"
            className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Privacy Settings
          </Link>
        </CardContent>
      </Card>

      <p className="font-body text-xs text-muted-foreground">
        Member since {createdAt}
      </p>
    </div>
  )
}
