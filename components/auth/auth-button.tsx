"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/auth-provider";
import { Button } from "@/components/ui/button";
import { loadProfile } from "@/lib/measurement-store";

export function AuthButton() {
  const { user, loading, signIn, logOut } = useAuth();
  const router = useRouter();

  async function handleSignIn() {
    const signedIn = await signIn();
    if (!signedIn) return;
    const profile = await loadProfile(signedIn.uid).catch(() => null);
    if (!profile) router.push("/profile");
  }

  if (!user) {
    return (
      <Button variant="secondary" disabled={loading} onClick={handleSignIn}>
        Sign in
      </Button>
    );
  }

  return (
    <div className="account">
      <Link href="/profile" className="button button-primary">
        My fit
      </Link>
      <Button variant="secondary" onClick={logOut}>
        Sign out
      </Button>
    </div>
  );
}
