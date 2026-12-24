"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth/auth-provider";
import { MeasurementForm } from "@/components/measurements/measurement-form";
import { Button } from "@/components/ui/button";
import { loadProfile, type Profile } from "@/lib/measurement-store";

type Loaded = { uid: string; profile: Profile | null; failed: boolean };

export function ProfileView() {
  const { user, loading, signIn } = useAuth();
  const [loaded, setLoaded] = useState<Loaded | null>(null);

  useEffect(() => {
    if (!user) return;
    let active = true;
    const uid = user.uid;
    loadProfile(uid)
      .then((profile) => active && setLoaded({ uid, profile, failed: false }))
      .catch(() => active && setLoaded({ uid, profile: null, failed: true }));
    return () => {
      active = false;
    };
  }, [user]);

  if (loading) return <div className="flex min-h-[calc(100svh-8rem)] w-full flex-col items-center justify-center gap-3 text-center" role="status">Loading…</div>;
  if (!user) {
    return (
      <div className="form">
        <p className="section-text">Sign in to save your measurements.</p>
        <Button onClick={() => signIn()}>Sign in with Google</Button>
      </div>
    );
  }
  if (loaded?.uid !== user.uid) return <div className="flex min-h-[calc(100svh-8rem)] w-full flex-col items-center justify-center gap-3 text-center" role="status">Loading…</div>;
  if (loaded.failed)
    return (
      <p className="form-error">
        Could not load your measurements. Refresh to try again.
      </p>
    );
  return (
    <MeasurementForm key={user.uid} uid={user.uid} profile={loaded.profile} />
  );
}
