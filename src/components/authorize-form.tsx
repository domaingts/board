import { useState } from "react"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export type Scope = {
  id: string
  label: string
  description: string
}

export function AuthorizeForm({
  className,
  appName,
  appLogo,
  userEmail,
  scopes,
  onAllow,
  onDeny,
  ...props
}: React.ComponentProps<"div"> & {
  appName: string
  appLogo?: string
  userEmail: string
  scopes: Scope[]
  onAllow: () => Promise<void> | void
  onDeny: () => void
}) {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleAllow = async () => {
    setError(null)
    setPending(true)
    try {
      await onAllow()
    } catch (e) {
      setError(e instanceof Error ? e.message : "Authorization failed")
    } finally {
      setPending(false)
    }
  }

  return (
    <div className={cn("mx-auto w-full max-w-md", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          {appLogo && (
            <img
              src={appLogo}
              alt={`${appName} logo`}
              className="mx-auto h-12 w-12 rounded-lg"
            />
          )}
          <CardTitle className="text-xl">
            {appName} wants to access your account
          </CardTitle>
          <CardDescription>Signed in as {userEmail}</CardDescription>
        </CardHeader>

        <Separator />

        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            This will allow {appName} to:
          </p>
          <ul className="space-y-3">
            {scopes.map((scope) => (
              <li key={scope.id} className="flex gap-3">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                <div className="space-y-0.5">
                  <p className="text-sm font-medium leading-none">
                    {scope.label}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {scope.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          {error && (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          )}
        </CardContent>

        <Separator />

        <CardFooter className="flex flex-col gap-2">
          <Button
            onClick={handleAllow}
            disabled={pending}
            className="w-full"
          >
            {pending ? "Authorizing…" : `Authorize ${appName}`}
          </Button>
          <Button
            onClick={onDeny}
            variant="outline"
            disabled={pending}
            className="w-full"
          >
            Cancel
          </Button>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            You can revoke access anytime in account settings.
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
