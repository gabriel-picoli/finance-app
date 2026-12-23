"use client"

import { AuthSplitLayout } from "../components/layout/auth-split-layout"
import { LoginForm } from "../components/login-form"

export default function LoginPage() {
  return (
    <AuthSplitLayout>
      <LoginForm />
    </AuthSplitLayout>
  )
}
