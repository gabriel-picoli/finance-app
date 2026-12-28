"use client"

import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table"
import Image from "next/image"
import { useMemo, useState } from "react"

import { EmptyState } from "@/components/empty-state"
import { useDeleteTransferMutation } from "@/modules/transfers/queries/transfers.mutations"
import { useCreateDrawer } from "@/providers/create-drawer"

import { useTimeline } from "../../hooks/useTimeline"
import { useDeleteTransactionMutation } from "../../queries/transactions.mutations"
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

export function TransactionsTable() {
  const { items, isLoading } = useTimeline()

  const { open, close } = useCreateDrawer()

  const deleteTransactionMutation = useDeleteTransactionMutation()
  const deleteTransferMutation = useDeleteTransferMutation()

  const [confirmingId, setConfirmingId] = useState<string | null>(null)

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
      }),
    [items, open, close],
  )

  const table = useReactTable({
    data: items,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  function handleConfirmDelete(id: string) {
    const item = items.find((i) => i.data.id === id)

    if (!item) return

    if (item.kind === "transaction") {
      deleteTransactionMutation.mutate(id)
    } else {
      deleteTransferMutation.mutate(id)
    }

    setConfirmingId(null)
  }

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
            const cells = row.getVisibleCells()

            return (
              <BodyRow key={row.id}>
                {cells.map((cell, index) => (
                  <BodyCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}

                    {index === cells.length - 1 && (
                      <DeleteConfirmOverlay $visible={isConfirming}>
                        <ConfirmText $visible={isConfirming}>
                          {item.kind === "transfer"
                            ? "Remover esta transferência?"
                            : "Remover esta transação?"}
                        </ConfirmText>

                        <ConfirmActions>
                          <ConfirmButton
                            type="button"
                            onClick={() => setConfirmingId(null)}
                          >
                            Não
                          </ConfirmButton>
                          <ConfirmButton
                            type="button"
                            $solid
                            onClick={() => handleConfirmDelete(item.data.id)}
                          >
                            Sim
                          </ConfirmButton>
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
