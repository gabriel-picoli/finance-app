"use client"

import {
  IconBuildingBank,
  IconCash,
  IconChartLine,
  IconPigMoney,
} from "@tabler/icons-react"

import { accountTypeOptions } from "../../schemas/accounts.schema"
import type { AccountType } from "../../types/account.types"
import {
  ErrorText,
  TypeOptionButton,
  TypeOptionIcon,
  TypeOptionLabel,
  TypeSelectGrid,
} from "./account-form.styles"

const typeIcons: Record<AccountType, typeof IconBuildingBank> = {
  CHECKING: IconBuildingBank,
  SAVINGS_BOX: IconPigMoney,
  BROKERAGE: IconChartLine,
  CASH: IconCash,
}

type AccountTypeSelectProps = {
  value?: AccountType
  onChange: (value: AccountType) => void
  error?: string
}

export function AccountTypeSelect({
  value,
  onChange,
  error,
}: AccountTypeSelectProps) {
  return (
    <>
      <TypeSelectGrid>
        {accountTypeOptions.map((option) => {
          const Icon = typeIcons[option.value]

          const isSelected = value === option.value

          return (
            <TypeOptionButton
              key={option.value}
              type="button"
              $selected={isSelected}
              onClick={() => onChange(option.value)}
            >
              <TypeOptionIcon $selected={isSelected}>
                <Icon size={20} stroke={1.75} />
              </TypeOptionIcon>

              <TypeOptionLabel>{option.label}</TypeOptionLabel>
            </TypeOptionButton>
          )
        })}
      </TypeSelectGrid>

      {error && <ErrorText>{error}</ErrorText>}
    </>
  )
}
