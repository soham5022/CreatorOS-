import { ProfileForm } from '../Profile'
export function SignupPage({ onSuccess }: { onSuccess: () => void; onSwitchToLogin: () => void }) {
  return <ProfileForm create={true} done={onSuccess} />
}
