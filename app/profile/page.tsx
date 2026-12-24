import { ProfileView } from "@/components/measurements/profile-view";
import { Card } from "@/components/ui/card";

export default function ProfilePage() {
  return (
    <Card className="profile">
      <h1 className="section-title">Your profile</h1>
      <ProfileView />
    </Card>
  );
}
