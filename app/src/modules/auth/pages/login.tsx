"use client"

import { LoginForm } from "../components/form/login-form"
import { AuthSplitLayout } from "../components/layout/auth-split-layout"

export default function LoginPage() {
  return (
    <AuthSplitLayout>
      <LoginForm />
    </AuthSplitLayout>
  )
}
