"use client"

import { IconCheck, IconChevronDown, IconSearch } from "@tabler/icons-react"
import { useEffect, useId, useMemo, useRef, useState } from "react"
import {
  type Control,
  Controller,
  type FieldPath,
  type FieldValues,
} from "react-hook-form"

import { Tooltip } from "@/components/tooltip/tooltip"

import {
  ErrorText,
  FieldContainer,
  HelperText,
  IconSlot,
  InputShell,
  Label,
} from "../field.styles"
import type { BaseFieldProps } from "../field.types"
import {
  ChevronSlot,
  Dropdown,
  EmptyMessage,
  OptionItem,
  OptionLabel,
  OptionsList,
  SearchContainer,
  SearchInput,
  SelectWrapper,
  TriggerButton,
  TriggerValue,
} from "./select.styles"

export type SelectOption = {
  value: string
  label: string
}

type SelectProps<T extends FieldValues> = BaseFieldProps & {
  name: FieldPath<T>
  control: Control<T>
  options: SelectOption[]
  placeholder?: string
  searchPlaceholder?: string
  emptyMessage?: string
  searchable?: boolean
  disabled?: boolean
}

export function Select<T extends FieldValues>({
  name,
  control,
  label,
  error,
  helperText,
  leftIcon,
  fieldSize = "md",
  options,
  placeholder = "Selecione...",
  searchPlaceholder = "Buscar...",
  emptyMessage = "Nenhum resultado encontrado.",
  searchable = true,
  disabled = false,
}: SelectProps<T>) {
  const id = useId()
  const wrapperRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)

  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState("")

  const filteredOptions = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return options
    return options.filter((opt) => opt.label.toLowerCase().includes(query))
  }, [options, search])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside)
      document.addEventListener("keydown", handleKeyDown)
      if (searchable) {
        requestAnimationFrame(() => searchRef.current?.focus())
      }
    } else {
      setSearch("")
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [isOpen, searchable])

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const selectedOption = options.find((opt) => opt.value === field.value)
        const errorMessage = error ?? fieldState.error?.message

        return (
          <FieldContainer>
            {label && <Label htmlFor={id}>{label}</Label>}

            <SelectWrapper ref={wrapperRef}>
              <InputShell
                $hasError={Boolean(errorMessage)}
                $disabled={disabled}
                $size={fieldSize}
              >
                {leftIcon && <IconSlot $size={fieldSize}>{leftIcon}</IconSlot>}

                <TriggerButton
                  id={id}
                  type="button"
                  disabled={disabled}
                  aria-haspopup="listbox"
                  aria-expanded={isOpen}
                  onClick={() => !disabled && setIsOpen((prev) => !prev)}
                >
                  <TriggerValue $isPlaceholder={!selectedOption}>
                    {selectedOption ? (
                      <Tooltip
                        content={selectedOption.label}
                        placement="top"
                        fullWidth
                        onlyWhenTruncated
                      >
                        <span
                          style={{
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {selectedOption.label}
                        </span>
                      </Tooltip>
                    ) : (
                      placeholder
                    )}
                  </TriggerValue>

                  <ChevronSlot $isOpen={isOpen}>
                    <IconChevronDown size={16} />
                  </ChevronSlot>
                </TriggerButton>
              </InputShell>

              {isOpen && (
                <Dropdown>
                  {searchable && (
                    <SearchContainer>
                      <IconSearch size={15} />
                      <SearchInput
                        ref={searchRef}
                        type="text"
                        value={search}
                        placeholder={searchPlaceholder}
                        onChange={(e) => setSearch(e.target.value)}
                      />
                    </SearchContainer>
                  )}

                  <OptionsList role="listbox">
                    {filteredOptions.length === 0 ? (
                      <EmptyMessage>{emptyMessage}</EmptyMessage>
                    ) : (
                      filteredOptions.map((option) => {
                        const isSelected = option.value === field.value

                        return (
                          <OptionItem
                            key={option.value}
                            role="option"
                            aria-selected={isSelected}
                            $selected={isSelected}
                            onClick={() => {
                              field.onChange(option.value)
                              setIsOpen(false)
                            }}
                          >
                            <Tooltip
                              content={option.label}
                              placement="left"
                              fullWidth
                              onlyWhenTruncated
                            >
                              <OptionLabel>{option.label}</OptionLabel>
                            </Tooltip>

                            {isSelected && <IconCheck size={15} />}
                          </OptionItem>
                        )
                      })
                    )}
                  </OptionsList>
                </Dropdown>
              )}
            </SelectWrapper>

            {errorMessage ? (
              <ErrorText>{errorMessage}</ErrorText>
            ) : (
              helperText && <HelperText>{helperText}</HelperText>
            )}
          </FieldContainer>
        )
      }}
    />
  )
}
