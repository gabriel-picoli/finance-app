"use client"

import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table"
import Image from "next/image"
import { useMemo, useState } from "react"

import { EmptyState } from "@/components/empty-state"
import { LoadingDots } from "@/components/loading-dots"
import { useDeleteBalanceAdjustmentMutation } from "@/modules/balance-adjustments/queries/balance-adjustments.mutations"
import { useDeleteTransferMutation } from "@/modules/transfers/queries/transfers.mutations"
import { useCreateDrawer } from "@/providers/create-drawer"

import { useTimeline } from "../../hooks/useTimeline"
import { useDeleteTransactionMutation } from "../../queries/transactions.mutations"
import type { TransactionsFilter } from "../../services/transactions.service"
import { TransactionForm } from "../transactions-form"
import { buildColumns } from "./columns"
import {
  BodyCell,
  BodyRow,
  ConfirmActions,
  ConfirmButton,
  ConfirmText,
  DeleteConfirmOverlay,
  HeaderCell,
  StyledTable,
  TableHead,
  TableWrapper,
} from "./transactions-table.styles"

type TransactionsTableProps = {
  filter?: TransactionsFilter
}

export function TransactionsTable({ filter }: TransactionsTableProps) {
  const [confirmingId, setConfirmingId] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const { items, isLoading } = useTimeline(filter)

  const { open, close } = useCreateDrawer()

  const deleteTransactionMutation = useDeleteTransactionMutation()
  const deleteTransferMutation = useDeleteTransferMutation()
  const deleteAdjustmentMutation = useDeleteBalanceAdjustmentMutation()

  function handleConfirmDelete(id: string) {
    const item = items.find((i) => i.data.id === id)

    if (!item || deletingId) return

    setDeletingId(id)

    const options = {
      onSettled: () => {
        setDeletingId(null)
        setConfirmingId(null)
      },
    }

    if (item.kind === "transaction") {
      deleteTransactionMutation.mutate(id, options)
    } else if (item.kind === "transfer") {
      deleteTransferMutation.mutate(id, options)
    } else {
      deleteAdjustmentMutation.mutate(id, options)
    }
  }

  const columns = useMemo(
    () =>
      buildColumns({
        onEditTransaction: (id) => {
          const transaction = items.find(
            (i) => i.kind === "transaction" && i.data.id === id,
          )
          if (transaction?.kind === "transaction") {
            open(
              "Editar transação",
              <TransactionForm
                transaction={transaction.data}
                onSuccess={close}
              />,
            )
          }
        },
        onDeleteTransaction: (id) => setConfirmingId(id),
        onDeleteTransfer: (id) => setConfirmingId(id),
        onDeleteAdjustment: (id) => setConfirmingId(id),
      }),
    [items, open, close],
  )

  const table = useReactTable({
    data: items,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  if (isLoading) {
    return null
  }

  if (items.length === 0) {
    return (
      <EmptyState
        illustration={
          <Image
            src="/illustrations/empty-state.svg"
            alt=""
            width={240}
            height={204}
          />
        }
        title="Nenhuma transação neste período"
        description="Clique em “Nova transação” para registrar uma entrada ou saída."
      />
    )
  }

  return (
    <TableWrapper>
      <StyledTable>
        <TableHead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <HeaderCell key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                </HeaderCell>
              ))}
            </tr>
          ))}
        </TableHead>

        <tbody>
          {table.getRowModel().rows.map((row) => {
            const item = row.original
            const isConfirming = confirmingId === item.data.id
            const isDeleting = deletingId === item.data.id
            const cells = row.getVisibleCells()

            const confirmText = isDeleting
              ? "Removendo..."
              : item.kind === "transfer"
                ? "Remover esta transferência?"
                : item.kind === "adjustment"
                  ? "Remover este ajuste de saldo?"
                  : "Remover esta transação?"

            return (
              <BodyRow key={row.id}>
                {cells.map((cell, index) => (
                  <BodyCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}

                    {index === cells.length - 1 && (
                      <DeleteConfirmOverlay $visible={isConfirming}>
                        <ConfirmText $visible={isConfirming}>
                          {confirmText}
                        </ConfirmText>

                        <ConfirmActions>
                          {isDeleting ? (
                            <LoadingDots />
                          ) : (
                            <>
                              <ConfirmButton
                                type="button"
                                onClick={() => setConfirmingId(null)}
                              >
                                Não
                              </ConfirmButton>

                              <ConfirmButton
                                type="button"
                                $solid
                                onClick={() =>
                                  handleConfirmDelete(item.data.id)
                                }
                              >
                                Sim
                              </ConfirmButton>
                            </>
                          )}
                        </ConfirmActions>
                      </DeleteConfirmOverlay>
                    )}
                  </BodyCell>
                ))}
              </BodyRow>
            )
          })}
        </tbody>
      </StyledTable>
    </TableWrapper>
  )
}
