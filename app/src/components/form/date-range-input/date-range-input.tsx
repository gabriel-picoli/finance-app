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
  format,
  formatRangeDisplay,
  formatSingleDate,
  nextSelection,
  parseSingleDate,
} from "./date-range-input.utils"

type DateRangeInputProps<TFieldValues extends FieldValues> = BaseFieldProps & {
  name: Path<TFieldValues>
  control: Control<TFieldValues>
  mode?: "single" | "range"
  placeholder?: string
  disabled?: boolean
}

export function DateRangeInput<TFieldValues extends FieldValues>({
  label,
  error,
  helperText,
  name,
  control,
  mode = "range",
  placeholder,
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

  const defaultPlaceholder =
    mode === "single" ? "Selecione a data" : "Selecione o período"

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const errorMessage = error ?? fieldState.error?.message

        const singleDate =
          mode === "single" ? parseSingleDate(field.value) : undefined

        const range: DateRange =
          mode === "single"
            ? { from: singleDate, to: undefined }
            : (field.value ?? {})

        const displayValue =
          mode === "single"
            ? formatSingleDate(field.value)
            : formatRangeDisplay(range)

        function handleSelectDay(day: Date) {
          if (mode === "single") {
            // salva no formato "YYYY-MM-DD"
            field.onChange(format(day, "yyyy-MM-dd"))
            setIsOpen(false)

            return
          }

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
                $hasError={Boolean(errorMessage)}
                $disabled={disabled}
                onClick={() => !disabled && setIsOpen((prev) => !prev)}
              >
                <IconSlot>
                  <IconCalendar size={18} stroke={1.75} />
                </IconSlot>

                <BareInput
                  readOnly
                  disabled={disabled}
                  placeholder={placeholder ?? defaultPlaceholder}
                  value={displayValue}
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
