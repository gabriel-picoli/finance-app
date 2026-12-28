"use client"

import { IconChevronDown, IconPlus } from "@tabler/icons-react"
import { useEffect, useRef, useState } from "react"

import type { CreateActionOption } from "../create-action.config"
import {
  ChevronIcon,
  DropdownMenu,
  DropdownOption,
  MainButtonPart,
  OptionIconSlot,
  SplitButtonGroup,
  ToggleButtonPart,
  Wrapper,
} from "./create-action-button.styles"

type CreateActionButtonProps = {
  options: CreateActionOption[]
  onSelect: (option: CreateActionOption) => void
}

export function CreateActionButton({
  options,
  onSelect,
}: CreateActionButtonProps) {
  const [isOpen, setIsOpen] = useState(false)
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    }

    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [isOpen])

  if (options.length === 0) {
    return (
      <MainButtonPart
        type="button"
        disabled
        style={{ borderRadius: "var(--radius, 8px)" }}
      >
        <IconPlus size={16} />
        Nova transação
      </MainButtonPart>
    )
  }

  const primaryOption = options[0]

  if (options.length === 1) {
    return (
      <MainButtonPart
        type="button"
        onClick={() => onSelect(primaryOption)}
        style={{ borderRadius: "8px" }}
      >
        <IconPlus size={16} />
        {primaryOption.label}
      </MainButtonPart>
    )
  }

  return (
    <Wrapper ref={wrapperRef}>
      <SplitButtonGroup>
        <MainButtonPart type="button" onClick={() => onSelect(primaryOption)}>
          <IconPlus size={16} />
          {primaryOption.label}
        </MainButtonPart>

        <ToggleButtonPart
          type="button"
          aria-haspopup="menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <ChevronIcon $open={isOpen}>
            <IconChevronDown size={14} stroke={2} />
          </ChevronIcon>
        </ToggleButtonPart>
      </SplitButtonGroup>

      {isOpen && (
        <DropdownMenu role="menu">
          {options.map((option) => (
            <DropdownOption
              key={option.id}
              type="button"
              role="menuitem"
              onClick={() => {
                setIsOpen(false)
                onSelect(option)
              }}
            >
              <OptionIconSlot>
                <IconPlus size={14} stroke={1.75} />
              </OptionIconSlot>
              {option.label}
            </DropdownOption>
          ))}
        </DropdownMenu>
      )}
    </Wrapper>
  )
}
