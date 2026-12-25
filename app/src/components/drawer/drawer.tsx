"use client"

import { IconX } from "@tabler/icons-react"
import {
  createContext,
  type PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from "react"
import { createPortal } from "react-dom"

import {
  CloseButton,
  Overlay,
  Panel,
  PanelBody,
  PanelFooter,
  PanelHeader,
  PanelTitle,
} from "./drawer.styles"

const DrawerFooterContext = createContext<HTMLElement | null>(null)

type DrawerProps = PropsWithChildren<{
  isOpen: boolean
  title: string
  onClose: () => void
}>

export function Drawer({ isOpen, title, onClose, children }: DrawerProps) {
  const [shouldRender, setShouldRender] = useState(isOpen)
  const [isClosing, setIsClosing] = useState(false)
  const [footerElement, setFooterElement] = useState<HTMLDivElement | null>(
    null,
  )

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

        <DrawerFooterContext.Provider value={footerElement}>
          <PanelBody>{children}</PanelBody>
          <PanelFooter ref={setFooterElement} />
        </DrawerFooterContext.Provider>
      </Panel>
    </>,
    document.body,
  )
}

export function DrawerFooter({ children }: PropsWithChildren) {
  const target = useContext(DrawerFooterContext)

  if (!target) return null

  return createPortal(children, target)
}
