"use client"

import {
  IconAdjustments,
  IconArrowRight,
  IconArrowsLeftRight,
  IconEdit,
  IconTrash,
} from "@tabler/icons-react"
import type { ColumnDef } from "@tanstack/react-table"

import { Tooltip } from "@/components/tooltip/tooltip"
import { formatCurrency } from "@/utils/currency.utils"
import { formatDateShort } from "@/utils/date.utils"

import type { TimelineItem } from "../../types/timeline-item.types"
import {
  AmountCell,
  DescriptionWrapper,
  RowActionButton,
  RowActions,
  TableCell,
  TransferIconBadge,
} from "./transactions-table.styles"

type ColumnActions = {
  onEditTransaction: (id: string) => void
  onDeleteTransaction: (id: string) => void
  onDeleteTransfer: (id: string) => void
  onDeleteAdjustment: (id: string) => void
}

export function buildColumns({
  onEditTransaction,
  onDeleteTransaction,
  onDeleteTransfer,
  onDeleteAdjustment,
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
            <DescriptionWrapper>
              <Tooltip
                info="Indica uma transferência entre contas."
                placement="top"
              >
                <TransferIconBadge>
                  <IconArrowsLeftRight size={13} stroke={2} />
                </TransferIconBadge>
              </Tooltip>

              <TableCell>
                {item.data.description || "Transferência entre contas"}
              </TableCell>
            </DescriptionWrapper>
          )
        }

        if (item.kind === "adjustment") {
          return (
            <DescriptionWrapper>
              <Tooltip info="Ajuste manual de saldo." placement="top">
                <TransferIconBadge>
                  <IconAdjustments size={13} stroke={2} />
                </TransferIconBadge>
              </Tooltip>

              <TableCell>{item.data.reason ?? "Ajuste de saldo"}</TableCell>
            </DescriptionWrapper>
          )
        }

        return (
          <TableCell>
            {item.data.type === "REFUND" ? "Estorno · " : ""}
            {item.data.description}
          </TableCell>
        )
      },
    },
    {
      id: "category",
      header: "Categoria",
      cell: ({ row }) => {
        const item = row.original
        if (item.kind === "transfer")
          return <TableCell>Transferência</TableCell>
        if (item.kind === "adjustment") return <TableCell>Ajuste</TableCell>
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

        if (item.kind === "adjustment") {
          return item.data.account?.name ?? "—"
        }

        return item.data.account?.name ?? "—"
      },
    },
    {
      id: "institution",
      header: "Instituição",
      cell: ({ row }) => {
        const item = row.original

        if (item.kind === "transfer") {
          const from = item.data.fromAccount?.institution
          const to = item.data.toAccount?.institution

          if (!from && !to) return "—"
          if (from === to) return from

          return (
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
              {from ?? "—"}
              <IconArrowRight size={12} />
              {to ?? "—"}
            </span>
          )
        }

        if (item.kind === "adjustment") {
          return item.data.account?.institution ?? "—"
        }

        return item.data.account?.institution ?? "—"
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

        if (item.kind === "adjustment") {
          return (
            <AmountCell $type={item.data.amount >= 0 ? "INCOME" : "EXPENSE"}>
              {item.data.amount >= 0 ? "+" : ""}
              {formatCurrency(item.data.amount)}
            </AmountCell>
          )
        }

        return (
          <AmountCell $type={item.data.type}>
            {item.data.type === "INCOME" || item.data.type === "REFUND"
              ? "+"
              : "-"}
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

        if (item.kind === "adjustment") {
          return (
            <RowActions>
              <RowActionButton
                type="button"
                $danger
                onClick={() => onDeleteAdjustment(item.data.id)}
                aria-label="Excluir ajuste"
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
