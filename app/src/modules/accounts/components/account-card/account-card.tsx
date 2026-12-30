"use client"

import { IconEdit, IconTrash } from "@tabler/icons-react"
import { useState } from "react"
import { useTheme } from "styled-components"

import { Tooltip } from "@/components/tooltip/tooltip"
import { useCreateDrawer } from "@/providers/create-drawer"
import { formatCurrency } from "@/utils/currency.utils"

import { useDeleteAccountMutation } from "../../queries/accounts.mutations"
import type { Account } from "../../types/account.types"
import { AccountForm } from "../account-form"
import {
  AccountIcon,
  AccountInfo,
  AccountName,
  Balance,
  Card,
  CardBottom,
  CardTop,
  ConfirmActions,
  ConfirmButton,
  ConfirmOverlay,
  ConfirmText,
  InstitutionText,
  NameGroup,
  ProgressFill,
  ProgressLabel,
  ProgressSection,
  ProgressTrack,
  RowActionButton,
  RowActions,
} from "./account-card.styles"
import { AccountTypeIcon } from "./account-type-icon"

type AccountCardProps = {
  account: Account
}

export function AccountCard({ account }: AccountCardProps) {
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false)

  const theme = useTheme()

  const { open, close } = useCreateDrawer()

  const deleteMutation = useDeleteAccountMutation()

  function handleEdit() {
    open("Editar conta", <AccountForm account={account} onSuccess={close} />)
  }

  function handleConfirmDelete() {
    deleteMutation.mutate(account.id)

    setIsConfirmingDelete(false)
  }

  const color = account.color ?? "#8A05BE"

  const progress = account.targetAmount
    ? Math.min((account.balance / account.targetAmount) * 100, 100)
    : 0

  return (
    <Card $confirming={isConfirmingDelete}>
      <CardTop>
        <AccountInfo>
          <AccountIcon $color={color}>
            <AccountTypeIcon
              type={account.type}
              color={theme.colors.background}
            />
          </AccountIcon>

          <NameGroup>
            <Tooltip content={account.name} onlyWhenTruncated>
              <AccountName>{account.name}</AccountName>
            </Tooltip>

            <InstitutionText>{account.institution}</InstitutionText>
          </NameGroup>
        </AccountInfo>

        <RowActions>
          <RowActionButton
            type="button"
            onClick={handleEdit}
            aria-label="Editar conta"
          >
            <IconEdit size={15} stroke={1.75} />
          </RowActionButton>

          <RowActionButton
            type="button"
            $danger
            onClick={() => setIsConfirmingDelete(true)}
            aria-label="Excluir conta"
          >
            <IconTrash size={15} stroke={1.75} />
          </RowActionButton>
        </RowActions>
      </CardTop>

      <CardBottom>
        <Balance>{formatCurrency(account.balance)}</Balance>

        {account.targetAmount && (
          <ProgressSection>
            <ProgressTrack>
              <ProgressFill $percent={progress} $color={color} />
            </ProgressTrack>

            <ProgressLabel>
              {Math.round(progress)}% de {formatCurrency(account.targetAmount)}
            </ProgressLabel>
          </ProgressSection>
        )}
      </CardBottom>

      {isConfirmingDelete && (
        <ConfirmOverlay>
          <ConfirmText>Remover esta conta?</ConfirmText>

          <ConfirmActions>
            <ConfirmButton
              type="button"
              $danger
              onClick={handleConfirmDelete}
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? "Removendo..." : "Sim"}
            </ConfirmButton>

            <ConfirmButton
              type="button"
              onClick={() => setIsConfirmingDelete(false)}
            >
              Não
            </ConfirmButton>
          </ConfirmActions>
        </ConfirmOverlay>
      )}
    </Card>
  )
}
