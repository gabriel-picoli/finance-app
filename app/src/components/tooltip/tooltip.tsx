"use client"

import { IconInfoCircle } from "@tabler/icons-react"
import { type ReactNode, useCallback, useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"

import {
  InfoIconSlot,
  TooltipBubble,
  type TooltipPlacement,
  TriggerWrapper,
} from "./tooltip.styles"

type TooltipProps = {
  /** texto simples (ex: nome completo de um item truncado) */
  content?: ReactNode
  /** texto explicativo exibido com icone de informaçao */
  info?: ReactNode
  placement?: TooltipPlacement
  fullWidth?: boolean
  /** só exibe o tooltip quando o texto estiver cortado com ellipsis */
  onlyWhenTruncated?: boolean
  children: ReactNode
}

const GAP = 8

export function Tooltip({
  content,
  info,
  placement = "top",
  fullWidth = false,
  onlyWhenTruncated = false,
  children,
}: TooltipProps) {
  const [coords, setCoords] = useState<{ top: number; left: number } | null>(
    null,
  )

  const triggerRef = useRef<HTMLSpanElement>(null)

  const isInfo = Boolean(info)
  const displayContent = info ?? content
  const isVisible = coords !== null

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current
    if (!trigger) return

    if (onlyWhenTruncated) {
      const target = (trigger.firstElementChild as HTMLElement) ?? trigger
      const isTruncated = target.scrollWidth > target.clientWidth
      if (!isTruncated) {
        setCoords(null)
        return
      }
    }

    const rect = trigger.getBoundingClientRect()

    if (placement === "top") {
      setCoords({ top: rect.top - GAP, left: rect.left + rect.width / 2 })
    } else if (placement === "bottom") {
      setCoords({ top: rect.bottom + GAP, left: rect.left + rect.width / 2 })
    } else if (placement === "left") {
      setCoords({ top: rect.top + rect.height / 2, left: rect.left - GAP })
    } else {
      setCoords({ top: rect.top + rect.height / 2, left: rect.right + GAP })
    }
  }, [placement, onlyWhenTruncated])

  useEffect(() => {
    if (!isVisible) return

    window.addEventListener("scroll", updatePosition, true)
    window.addEventListener("resize", updatePosition)

    return () => {
      window.removeEventListener("scroll", updatePosition, true)
      window.removeEventListener("resize", updatePosition)
    }
  }, [isVisible, updatePosition])

  if (!displayContent) {
    return <>{children}</>
  }

  return (
    <>
      <TriggerWrapper
        ref={triggerRef}
        $fullWidth={fullWidth}
        onMouseEnter={updatePosition}
        onMouseLeave={() => setCoords(null)}
      >
        {children}
      </TriggerWrapper>

      {coords &&
        typeof document !== "undefined" &&
        createPortal(
          <TooltipBubble
            role="tooltip"
            $top={coords.top}
            $left={coords.left}
            $placement={placement}
            $variant={isInfo ? "info" : "default"}
          >
            {isInfo && (
              <InfoIconSlot>
                <IconInfoCircle size={13} />
              </InfoIconSlot>
            )}

            <span>{displayContent}</span>
          </TooltipBubble>,
          document.body,
        )}
    </>
  )
}
