"use client";

import { createContext, useContext } from "react";

const ProfileStatusContext = createContext(false);

export function ProfileStatusProvider({
  children,
  checking,
}: {
  children: React.ReactNode;
  checking: boolean;
}) {
  return (
    <ProfileStatusContext.Provider value={checking}>
      {children}
    </ProfileStatusContext.Provider>
  );
}

export function useProfileChecking() {
  return useContext(ProfileStatusContext);
}
