"use client"

import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table"
import Image from "next/image"
import { useMemo, useState } from "react"

import { EmptyState } from "@/components/empty-state"
import { useCreateDrawer } from "@/providers/create-drawer"

import { useDeleteTransactionMutation } from "../../queries/transactions.mutations"
import type { Transaction } from "../../types/transaction.types"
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
  transactions: Transaction[]
}

export function TransactionsTable({ transactions }: TransactionsTableProps) {
  const { open, close } = useCreateDrawer()

  const deleteMutation = useDeleteTransactionMutation()

  const [confirmingId, setConfirmingId] = useState<string | null>(null)

  const columns = useMemo(
    () =>
      buildColumns({
        onEdit: (transaction) =>
          open(
            "Editar transação",
            <TransactionForm transaction={transaction} onSuccess={close} />,
          ),
        onDelete: (transaction) => setConfirmingId(transaction.id),
      }),
    [open, close],
  )

  const table = useReactTable({
    data: transactions,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  if (transactions.length === 0) {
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
            const transaction = row.original
            const isConfirming = confirmingId === transaction.id
            const cells = row.getVisibleCells()

            return (
              <BodyRow key={row.id}>
                {cells.map((cell, index) => (
                  <BodyCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}

                    {index === cells.length - 1 && (
                      <DeleteConfirmOverlay $visible={isConfirming}>
                        <ConfirmText $visible={isConfirming}>
                          Remover esta transação?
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
                            onClick={() => {
                              deleteMutation.mutate(transaction.id)
                              setConfirmingId(null)
                            }}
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
