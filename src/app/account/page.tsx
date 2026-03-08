import { getCurrentUser } from "@/lib/auth/session"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import { users } from "@/lib/db/schema/users"
import { eq } from "drizzle-orm"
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
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold">My Account</h1>

      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Manage your personal details</CardDescription>
        </CardHeader>
        <CardContent>
          <ProfileForm user={{ name: user.name, email: user.email }} />
        </CardContent>
      </Card>

      <p className="text-sm text-muted-foreground">
        Member since {createdAt}
      </p>
    </div>
  )
}
