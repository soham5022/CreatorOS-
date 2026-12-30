import { createContext, useContext, useState, type ReactNode } from 'react'
import { workspace, profile } from '../workspace'
import { signOut } from '../Profile'

const AuthContext = createContext<{ isOnboarded: boolean, logout: () => void, completeOnboarding: () => void } | null>(null)
export function AuthProvider({ children }: { children: ReactNode }) {
  const [isOnboarded, update] = useState(() => !profile() || workspace.getItem('creatoros_onboarded') === 'true')
  const completeOnboarding = () => { workspace.setItem('creatoros_onboarded','true'); update(true) }
  return <AuthContext.Provider value={{ isOnboarded, logout: signOut, completeOnboarding }}>{children}</AuthContext.Provider>
}
export function useAuth() {
  const auth = useContext(AuthContext)
  if (!auth) throw Error('AuthProvider required')
  return auth
}
