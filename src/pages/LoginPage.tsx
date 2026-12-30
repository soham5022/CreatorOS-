import { ProfileForm } from '../Profile'
export function LoginPage({ onSuccess }: { onSuccess: () => void; onSwitchToSignup: () => void }) {
  return <ProfileForm create={false} done={onSuccess} />
}
