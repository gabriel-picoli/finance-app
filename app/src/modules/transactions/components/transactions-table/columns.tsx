"use client"

import { IconArrowRight, IconEdit, IconTrash } from "@tabler/icons-react"
import type { ColumnDef } from "@tanstack/react-table"

import { formatCurrency } from "@/utils/currency.utils"
import { formatDateShort } from "@/utils/date.utils"

import type { TimelineItem } from "../../types/timeline-item.types"
import {
  AmountCell,
  DescriptionCell,
  RowActionButton,
  RowActions,
  TransferBadge,
} from "./transactions-table.styles"

type ColumnActions = {
  onEditTransaction: (id: string) => void
  onDeleteTransaction: (id: string) => void
  onDeleteTransfer: (id: string) => void
}

export function buildColumns({
  onEditTransaction,
  onDeleteTransaction,
  onDeleteTransfer,
}: ColumnActions): ColumnDef<TimelineItem>[] {
  return [
    {
      id: "date",
      header: "Data",
      cell: ({ row }) => formatDateShort(row.original.data.date),
    },
    {
      id: "description",
      header: "Descrição",
      cell: ({ row }) => {
        const item = row.original

        if (item.kind === "transfer") {
          return (
            <DescriptionCell>
              <TransferBadge>Transferência</TransferBadge>{" "}
              {item.data.description ?? "Entre contas"}
            </DescriptionCell>
          )
        }

        return <DescriptionCell>{item.data.description}</DescriptionCell>
      },
    },
    {
      id: "category",
      header: "Categoria",
      cell: ({ row }) => {
        const item = row.original
        if (item.kind === "transfer") return "—"
        return item.data.category?.name ?? "—"
      },
    },
    {
      id: "account",
      header: "Conta",
      cell: ({ row }) => {
        const item = row.original

        if (item.kind === "transfer") {
          return (
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
              {item.data.fromAccount?.name}
              <IconArrowRight size={12} />
              {item.data.toAccount?.name}
            </span>
          )
        }

        return item.data.account?.name ?? "—"
      },
    },
    {
      id: "amount",
      header: "Valor",
      cell: ({ row }) => {
        const item = row.original

        if (item.kind === "transfer") {
          return (
            <AmountCell $type="TRANSFER">
              {formatCurrency(item.data.amount)}
            </AmountCell>
          )
        }

        return (
          <AmountCell $type={item.data.type}>
            {item.data.type === "INCOME" ? "+" : "-"}
            {formatCurrency(item.data.amount)}
          </AmountCell>
        )
      },
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => {
        const item = row.original

        if (item.kind === "transfer") {
          return (
            <RowActions>
              <RowActionButton
                type="button"
                $danger
                onClick={() => onDeleteTransfer(item.data.id)}
                aria-label="Excluir transferência"
              >
                <IconTrash size={15} stroke={1.75} />
              </RowActionButton>
            </RowActions>
          )
        }

        return (
          <RowActions>
            <RowActionButton
              type="button"
              onClick={() => onEditTransaction(item.data.id)}
              aria-label="Editar"
            >
              <IconEdit size={15} stroke={1.75} />
            </RowActionButton>
            <RowActionButton
              type="button"
              $danger
              onClick={() => onDeleteTransaction(item.data.id)}
              aria-label="Excluir"
            >
              <IconTrash size={15} stroke={1.75} />
            </RowActionButton>
          </RowActions>
        )
      },
    },
  ]
}
