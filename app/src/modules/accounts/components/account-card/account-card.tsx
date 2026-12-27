"use client"

import { IconDotsVertical, IconEdit, IconTrash } from "@tabler/icons-react"
import { useEffect, useRef, useState } from "react"

import { useCreateDrawer } from "@/providers/create-drawer"
import { formatCurrency } from "@/utils/currency.utils"

import { useDeleteAccountMutation } from "../../queries/accounts.mutations"
import type { Account } from "../../types/account.types"
import { AccountForm } from "../account-form"
import {
  AccountMeta,
  AccountName,
  ActionsMenu,
  Balance,
  Card,
  CardBody,
  CardTop,
  ConfirmActions,
  ConfirmBar,
  ConfirmButton,
  ConfirmText,
  Dropdown,
  DropdownItem,
  IconBadge,
  MenuTrigger,
  ProgressFill,
  ProgressLabel,
  ProgressSection,
  ProgressTrack,
} from "./account-card.styles"
import { AccountTypeIcon, getAccountTypeLabel } from "./account-type-icon"

type AccountCardProps = {
  account: Account
}

export function AccountCard({ account }: AccountCardProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false)

  const menuRef = useRef<HTMLDivElement>(null)

  const { open, close } = useCreateDrawer()

  const deleteMutation = useDeleteAccountMutation()

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false)
      }
    }

    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    }

    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [isMenuOpen])

  function handleEdit() {
    setIsMenuOpen(false)

    open("Editar conta", <AccountForm account={account} onSuccess={close} />)
  }

  function handleDeleteClick() {
    setIsMenuOpen(false)
    setIsConfirmingDelete(true)
  }

  function handleConfirmDelete() {
    deleteMutation.mutate(account.id)

    setIsConfirmingDelete(false)
  }

  const color = account.color ?? "#8A05BE"

  return (
    <Card>
      <CardTop>
        <IconBadge $color={color}>
          <AccountTypeIcon type={account.type} color={color} />
        </IconBadge>

        <ActionsMenu ref={menuRef}>
          <MenuTrigger
            type="button"
            aria-label="Mais ações"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <IconDotsVertical size={18} />
          </MenuTrigger>

          {isMenuOpen && (
            <Dropdown role="menu">
              <DropdownItem type="button" role="menuitem" onClick={handleEdit}>
                <IconEdit size={15} />
                Editar
              </DropdownItem>

              <DropdownItem
                type="button"
                role="menuitem"
                $danger
                onClick={handleDeleteClick}
              >
                <IconTrash size={15} />
                Excluir
              </DropdownItem>
            </Dropdown>
          )}
        </ActionsMenu>
      </CardTop>

      <CardBody>
        <AccountName>{account.name}</AccountName>

        <AccountMeta>
          {account.institution} · {getAccountTypeLabel(account.type)}
        </AccountMeta>

        {account.targetAmount && (
          <ProgressSection>
            <ProgressTrack>
              <ProgressFill
                $percent={Math.min(
                  (account.balance / account.targetAmount) * 100,
                  100,
                )}
              />
            </ProgressTrack>

            <ProgressLabel>
              {Math.round((account.balance / account.targetAmount) * 100)}% de{" "}
              {formatCurrency(account.targetAmount)}
            </ProgressLabel>
          </ProgressSection>
        )}
      </CardBody>

      <Balance>{formatCurrency(account.balance)}</Balance>

      {isConfirmingDelete && (
        <ConfirmBar>
          <ConfirmText>Excluir conta?</ConfirmText>

          <ConfirmActions>
            <ConfirmButton
              type="button"
              onClick={() => setIsConfirmingDelete(false)}
            >
              Cancelar
            </ConfirmButton>

            <ConfirmButton
              type="button"
              $danger
              onClick={handleConfirmDelete}
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? "Excluindo..." : "Excluir"}
            </ConfirmButton>
          </ConfirmActions>
        </ConfirmBar>
      )}
    </Card>
  )
}
