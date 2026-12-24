"use client"

import {
  type PropsWithChildren,
  type ReactNode,
  useCallback,
  useState,
} from "react"

import { Drawer } from "@/components/drawer"

import { CreateDrawerContext } from "./create-drawer.context"

export function CreateDrawerProvider({ children }: PropsWithChildren) {
  const [isOpen, setIsOpen] = useState(false)
  const [title, setTitle] = useState("")
  const [content, setContent] = useState<ReactNode>(null)

  const open = useCallback((newTitle: string, newContent: ReactNode) => {
    setTitle(newTitle)
    setContent(newContent)
    setIsOpen(true)
  }, [])

  const close = useCallback(() => {
    setIsOpen(false)
  }, [])

  return (
    <CreateDrawerContext.Provider
      value={{ isOpen, title, content, open, close }}
    >
      {children}

      <Drawer isOpen={isOpen} title={title} onClose={close}>
        {content}
      </Drawer>
    </CreateDrawerContext.Provider>
  )
}
