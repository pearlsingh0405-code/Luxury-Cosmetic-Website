"use client";

import { useEffect, useState } from "react";
import { Input } from "@/components/ui/Input";
import { Switch } from "@/components/ui/Switch";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/lib/auth-store";
import { useToast } from "@/lib/toast";
import { getProfile, saveProfile, type Profile } from "@/lib/account-data";

export default function ProfilePage() {
  const { identifier } = useAuth();
  const { push } = useToast();
  const [profile, setProfile] = useState<Profile>({ commsPrefs: { emailMarketing: true, sms: true, whatsapp: false, push: false } });

  useEffect(() => {
    setProfile(getProfile());
  }, []);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    saveProfile(profile);
    push("Profile updated");
  }

  return (
    <form onSubmit={handleSave} className="max-w-lg space-y-8">
      <div>
        <h2 className="mb-4 text-body-md font-medium text-ink">Personal details</h2>
        <div className="space-y-4">
          <Input label="Signed in as" value={identifier ?? ""} disabled hint="Change your email or phone by contacting support." />
          <Input label="Name" value={profile.name ?? ""} onChange={(e) => setProfile({ ...profile, name: e.target.value })} placeholder="Your name" />
          <Input label="Birthday" type="date" value={profile.birthday ?? ""} onChange={(e) => setProfile({ ...profile, birthday: e.target.value })} hint="We'll send you something on your birthday." />
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-body-md font-medium text-ink">Communication preferences</h2>
        <div className="space-y-3">
          <Switch label="Email marketing" checked={profile.commsPrefs.emailMarketing} onChange={(e) => setProfile({ ...profile, commsPrefs: { ...profile.commsPrefs, emailMarketing: e.target.checked } })} />
          <Switch label="SMS" checked={profile.commsPrefs.sms} onChange={(e) => setProfile({ ...profile, commsPrefs: { ...profile.commsPrefs, sms: e.target.checked } })} />
          <Switch label="WhatsApp" checked={profile.commsPrefs.whatsapp} onChange={(e) => setProfile({ ...profile, commsPrefs: { ...profile.commsPrefs, whatsapp: e.target.checked } })} />
          <Switch label="Push notifications" checked={profile.commsPrefs.push} onChange={(e) => setProfile({ ...profile, commsPrefs: { ...profile.commsPrefs, push: e.target.checked } })} />
        </div>
      </div>

      <Button type="submit">Save changes</Button>

      <div className="border-t border-line-subtle pt-6">
        <h2 className="mb-2 text-body-md font-medium text-ink">Your data</h2>
        <div className="flex flex-wrap gap-3">
          <Button type="button" variant="secondary" size="sm" onClick={() => push("We'll email your data export within 30 days, as required by the DPDP Act.")}>
            Download my data
          </Button>
          <Button type="button" variant="destructive" size="sm" onClick={() => push("Account deletion requested — we'll confirm by email once transaction records outside the legal retention window are cleared.")}>
            Delete account
          </Button>
        </div>
      </div>
    </form>
  );
}
