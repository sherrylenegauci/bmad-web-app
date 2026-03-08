import { getCurrentUser } from "@/lib/auth/session"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import { users } from "@/lib/db/schema/users"
import { eq } from "drizzle-orm"
import Link from "next/link"
import { ProfileForm } from "@/components/auth/profile-form"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

export default async function AccountPage() {
  // Note: Layout already guards auth; this call is deduplicated by React Server Components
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

  const createdAt = new Date(user.created_at).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="flex flex-col gap-8">
      <div>
        <Link
          href="/"
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          &larr; Back to home
        </Link>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">My Account</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your personal details
        </p>
      </div>

      <Card className="shadow-[var(--shadow-elevated)]">
        <CardHeader className="space-y-1.5">
          <CardTitle className="text-xl tracking-tight">Profile</CardTitle>
          <CardDescription className="text-sm">
            Update your name and view your account information
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ProfileForm user={{ name: user.name, email: user.email }} />
        </CardContent>
      </Card>

      <p className="text-xs text-muted-foreground">
        Member since {createdAt}
      </p>
    </div>
  )
}
