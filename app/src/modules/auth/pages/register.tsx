"use client"

import { RegisterForm } from "../components/form/register-form"
import { AuthSplitLayout } from "../components/layout/auth-split-layout"

export default function RegisterPage() {
  return (
    <AuthSplitLayout>
      <RegisterForm />
    </AuthSplitLayout>
  )
}
