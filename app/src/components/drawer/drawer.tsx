"use client"

import { IconX } from "@tabler/icons-react"
import { type PropsWithChildren, useEffect, useState } from "react"
import { createPortal } from "react-dom"
import {
  CloseButton,
  Overlay,
  Panel,
  PanelBody,
  PanelHeader,
  PanelTitle,
} from "./drawer.styles"

type DrawerProps = PropsWithChildren<{
  isOpen: boolean
  title: string
  onClose: () => void
}>

export function Drawer({ isOpen, title, onClose, children }: DrawerProps) {
  const [shouldRender, setShouldRender] = useState(isOpen)
  const [isClosing, setIsClosing] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true)
      setIsClosing(false)
    } else if (shouldRender) {
      setIsClosing(true)

      const timeout = setTimeout(() => setShouldRender(false), 200)

      return () => clearTimeout(timeout)
    }
  }, [isOpen, shouldRender])

  useEffect(() => {
    if (!shouldRender) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose()
    }

    document.addEventListener("keydown", handleKeyDown)
    document.body.style.overflow = "hidden"

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = ""
    }
  }, [shouldRender, onClose])

  if (!shouldRender) return null

  return createPortal(
    <>
      <Overlay $closing={isClosing} onClick={onClose} />

      <Panel $closing={isClosing} role="dialog" aria-modal="true">
        <PanelHeader>
          <PanelTitle>{title}</PanelTitle>
          
          <CloseButton type="button" onClick={onClose} aria-label="Fechar">
            <IconX size={18} />
          </CloseButton>
        </PanelHeader>

        <PanelBody>{children}</PanelBody>
      </Panel>
    </>,
    document.body,
  )
}
