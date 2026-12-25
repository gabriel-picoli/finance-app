"use client"

import Image from "next/image"
import type { PropsWithChildren } from "react"

import {
  FormSection,
  FormWrapper,
  SplitContainer,
  VisualImageWrapper,
  VisualSection,
} from "./auth-split-layout.styles"

type AuthSplitLayoutProps = PropsWithChildren<{
  visualTagline?: string
}>

export function AuthSplitLayout({ children }: AuthSplitLayoutProps) {
  return (
    <SplitContainer>
      <VisualSection>
        <VisualImageWrapper>
          <Image
            src="/illustrations/auth-illustration.svg"
            alt=""
            fill
            style={{ objectFit: "contain" }}
            preload
          />
        </VisualImageWrapper>
      </VisualSection>

      <FormSection>
        <FormWrapper>{children}</FormWrapper>
      </FormSection>
    </SplitContainer>
  )
}
