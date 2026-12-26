"use client";

import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useAuth } from "@/components/auth/auth-provider";
import { ProfileStatusProvider } from "@/components/auth/profile-status";
import { OnboardingForm } from "@/components/measurements/onboarding-form";
import { loadProfile, type Profile } from "@/lib/measurement-store";

// Reading the URL must sit inside <Suspense> so pages can still be prerendered.
function HideOnPrivacy({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // Friends can vote without filling in measurements first.
  return pathname === "/privacy" || pathname === "/retailers" || pathname.startsWith("/vote/") ? null : children;
}

export function OnboardingGate({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const [loaded, setLoaded] = useState<{ uid: string; profile: Profile | null; failed: boolean } | null>(null);

  useEffect(() => {
    if (!user) return;
    let active = true;
    loadProfile(user.uid)
      .then((profile) => active && setLoaded({ uid: user.uid, profile, failed: false }))
      .catch(() => active && setLoaded({ uid: user.uid, profile: null, failed: true }));
    return () => {
      active = false;
    };
  }, [user]);

  const current = user && loaded?.uid === user.uid ? loaded : null;
  const checking = Boolean(user) && !current;
  const profile = current?.profile;
  const failed = current?.failed;

  const complete = Boolean(
    profile?.name && profile.referenceImageUrl && profile.measurements,
  );
  const showOnboarding = Boolean(user && !loading && !checking && !complete);

  return (
    <ProfileStatusProvider checking={loading || Boolean(user && checking)}>
      {children}
      <Suspense fallback={null}>
        <HideOnPrivacy>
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
        </HideOnPrivacy>
      </Suspense>
    </ProfileStatusProvider>
  );
}
