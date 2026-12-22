"use client";

import Link from "next/link";
import { useAuth } from "@/components/auth/auth-provider";
import { Button } from "@/components/ui/button";

export function AuthButton() {
  const { user, loading, signIn, logOut } = useAuth();

  async function handleSignIn() {
    await signIn();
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
