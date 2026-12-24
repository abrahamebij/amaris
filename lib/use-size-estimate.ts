import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/components/auth/auth-provider";
import { loadProfile } from "@/lib/measurement-store";
import { estimateSize, type Garment } from "@/lib/size-estimator";

export function useSizeEstimate(garment: Garment | null) {
  const { user, signIn } = useAuth();
  const profile = useQuery({ queryKey: ["profile", user?.uid], queryFn: () => loadProfile(user!.uid), enabled: !!user });
  const body = profile.data?.measurements;
  return {
    user,
    signIn,
    ready: !!user && profile.isSuccess,
    unit: profile.data?.unit ?? ("cm" as const),
    estimate: body && garment ? estimateSize(body, garment) : null,
  };
}
