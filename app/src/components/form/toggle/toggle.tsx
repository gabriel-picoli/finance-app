import {
  type Control,
  Controller,
  type FieldValues,
  type Path,
} from "react-hook-form"

import { Knob, Switch, ToggleLabel, ToggleRow } from "./toggle.styles"

type ToggleProps<TFieldValues extends FieldValues> = {
  name: Path<TFieldValues>
  control: Control<TFieldValues>
  label: string
}

export function Toggle<TFieldValues extends FieldValues>({
  name,
  control,
  label,
}: ToggleProps<TFieldValues>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => {
        const checked = Boolean(field.value)

        return (
          <ToggleRow>
            <ToggleLabel>{label}</ToggleLabel>

            <Switch
              type="button"
              role="switch"
              aria-checked={checked}
              $checked={checked}
              onClick={() => field.onChange(!checked)}
            >
              <Knob $checked={checked} />
            </Switch>
          </ToggleRow>
        )
      }}
    />
  )
}
