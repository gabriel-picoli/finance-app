"use client"

import { IconCalendar } from "@tabler/icons-react"
import { useEffect, useRef, useState } from "react"
import {
  type Control,
  Controller,
  type FieldValues,
  type Path,
} from "react-hook-form"

import {
  BareInput,
  ErrorText,
  FieldContainer,
  HelperText,
  IconSlot,
  InputShell,
  Label,
} from "../field.styles"
import type { BaseFieldProps } from "../field.types"
import { DateRangeCalendar } from "./date-range-calendar"
import { CalendarPopover, PopoverWrapper } from "./date-range-input.styles"
import {
  type DateRange,
  formatRangeDisplay,
  nextSelection,
} from "./date-range-input.utils"

type DateRangeInputProps<TFieldValues extends FieldValues> = BaseFieldProps & {
  name: Path<TFieldValues>
  control: Control<TFieldValues>
  disabled?: boolean
}

export function DateRangeInput<TFieldValues extends FieldValues>({
  label,
  error,
  helperText,
  name,
  control,
  disabled,
}: DateRangeInputProps<TFieldValues>) {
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

  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => {
        const range: DateRange = field.value ?? {}

        function handleSelectDay(day: Date) {
          const updated = nextSelection(range, day)
          field.onChange(updated)

          if (updated.from && updated.to) {
            setIsOpen(false)
          }
        }

        return (
          <FieldContainer>
            {label && <Label>{label}</Label>}

            <PopoverWrapper ref={wrapperRef}>
              <InputShell
                $hasError={Boolean(error)}
                $disabled={disabled}
                onClick={() => !disabled && setIsOpen((prev) => !prev)}
              >
                <IconSlot>
                  <IconCalendar size={18} stroke={1.75} />
                </IconSlot>

                <BareInput
                  readOnly
                  disabled={disabled}
                  placeholder="Selecione o período"
                  value={formatRangeDisplay(range)}
                  style={{ cursor: "pointer" }}
                />
              </InputShell>

              {isOpen && (
                <CalendarPopover>
                  <DateRangeCalendar
                    range={range}
                    onSelectDay={handleSelectDay}
                  />
                </CalendarPopover>
              )}
            </PopoverWrapper>

            {error ? (
              <ErrorText>{error}</ErrorText>
            ) : (
              helperText && <HelperText>{helperText}</HelperText>
            )}
          </FieldContainer>
        )
      }}
    />
  )
}
