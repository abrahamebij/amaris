"use client";

import Link from "next/link";
import { useAuth } from "@/components/auth/auth-provider";
import { useProfileChecking } from "@/components/auth/profile-status";
import { Button } from "@/components/ui/button";
import { FaGoogle } from "react-icons/fa";

export function AuthButton() {
  const { user, loading, signIn, logOut } = useAuth();
  const profileChecking = useProfileChecking();

  async function handleSignIn() {
    await signIn();
  }

  if (loading || (user && profileChecking)) {
    return (
      <span className="nav-status" role="status">
        Checking account…
      </span>
    );
  }

  if (!user) {
    return (
      <Button
        variant="secondary"
        onClick={handleSignIn}
        className="flex items-center gap-2"
      >
        <FaGoogle size={12} /> Sign in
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
