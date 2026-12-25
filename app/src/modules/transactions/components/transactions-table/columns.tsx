"use client"

import { IconEdit, IconTrash } from "@tabler/icons-react"
import type { ColumnDef } from "@tanstack/react-table"

import { formatCurrency } from "@/utils/currency.utils"
import { formatDateShort } from "@/utils/date.utils"
import { formatTime } from "@/utils/time.utils"

import type { Transaction } from "../../types/transaction.types"
import {
  AmountCell,
  DescriptionCell,
  RowActionButton,
  RowActions,
} from "./transactions-table.styles"

type ColumnActions = {
  onEdit: (transaction: Transaction) => void
  onDelete: (transaction: Transaction) => void
}

export function buildColumns({
  onEdit,
  onDelete,
}: ColumnActions): ColumnDef<Transaction>[] {
  return [
    {
      accessorKey: "date",
      header: "Data",
      cell: ({ row }) => {
        const dateLabel = formatDateShort(row.original.date)
        const timeLabel = formatTime(row.original.createdAt)

        return `${dateLabel}, ${timeLabel}`
      },
    },
    {
      accessorKey: "description",
      header: "Descrição",
      cell: ({ row }) => (
        <DescriptionCell>{row.original.description}</DescriptionCell>
      ),
    },
    {
      accessorKey: "category",
      header: "Categoria",
      cell: ({ row }) => (
        <DescriptionCell>{row.original.category?.name ?? "—"}</DescriptionCell>
      ),
    },
    {
      accessorKey: "account",
      header: "Conta",
      cell: ({ row }) => (
        <DescriptionCell>{row.original.account?.name ?? "—"}</DescriptionCell>
      ),
    },
    {
      accessorKey: "instituition",
      header: "Instituição",
      cell: ({ row }) => (
        <DescriptionCell>
          {row.original.account?.institution ?? "—"}
        </DescriptionCell>
      ),
    },
    {
      accessorKey: "paymentMethod",
      header: "Pagamento",
      cell: ({ row }) => (
        <DescriptionCell>
          {row.original.paymentMethod?.name ?? "—"}
        </DescriptionCell>
      ),
    },
    {
      accessorKey: "amount",
      header: "Valor",
      cell: ({ row }) => (
        <AmountCell $type={row.original.type}>
          {row.original.type === "INCOME" ? "+" : "-"}

          {formatCurrency(row.original.amount)}
        </AmountCell>
      ),
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <RowActions>
          <RowActionButton
            type="button"
            onClick={() => onEdit(row.original)}
            aria-label="Editar transação"
          >
            <IconEdit size={15} stroke={1.75} />
          </RowActionButton>

          <RowActionButton
            type="button"
            $danger
            onClick={() => onDelete(row.original)}
            aria-label="Excluir transação"
          >
            <IconTrash size={15} stroke={1.75} />
          </RowActionButton>
        </RowActions>
      ),
    },
  ]
}
