"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth/auth-provider";
import { ProfileStatusProvider } from "@/components/auth/profile-status";
import { OnboardingForm } from "@/components/measurements/onboarding-form";
import { loadProfile, type Profile } from "@/lib/measurement-store";

export function OnboardingGate({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [checking, setChecking] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!user) {
      setProfile(null);
      setFailed(false);
      setChecking(false);
      return;
    }
    let active = true;
    setChecking(true);
    setFailed(false);
    loadProfile(user.uid)
      .then((result) => active && setProfile(result))
      .catch(() => active && setFailed(true))
      .finally(() => active && setChecking(false));
    return () => {
      active = false;
    };
  }, [user]);

  const complete = Boolean(
    profile?.name && profile.referenceImageUrl && profile.measurements,
  );
  const showOnboarding = Boolean(
    user && !loading && !checking && !complete && pathname !== "/privacy",
  );

  return (
    <ProfileStatusProvider checking={loading || Boolean(user && checking)}>
      {children}
      {showOnboarding && user && (
        <div
          className="onboarding-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="onboarding-title"
        >
          {failed ? (
            <div className="onboarding-panel">
              <h1 id="onboarding-title" className="section-title">
                We couldn’t load your profile
              </h1>
              <p className="section-text">
                Check your connection and refresh the page to try again.
              </p>
            </div>
          ) : (
            <OnboardingForm
              key={user.uid}
              uid={user.uid}
              initialName={user.displayName ?? ""}
            />
          )}
        </div>
      )}
    </ProfileStatusProvider>
  );
}
