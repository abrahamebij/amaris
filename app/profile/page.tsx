import { ProfileView } from "@/components/measurements/profile-view";
import { Card } from "@/components/ui/card";

export default function ProfilePage() {
  return (
    <Card className="profile">
      <h1 className="section-title">Your measurements</h1>
      <p className="section-text">Use the numbers from your tailor.</p>
      <ProfileView />
    </Card>
  );
}
