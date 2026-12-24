"use client"

import { IconEdit, IconTrash } from "@tabler/icons-react"
import { type ReactNode, useState } from "react"

import {
  ConfirmActions,
  ConfirmButton,
  ConfirmText,
  CountBadge,
  DeleteConfirmOverlay,
  EmptyGroup,
  GroupDot,
  GroupHeader,
  GroupLabel,
  GroupSection,
  GroupTitleRow,
  IconActionButton,
  ItemActions,
  ItemContent,
  ItemName,
  ListCard,
  ListItemRow,
} from "./grouped-list.styles"

export type GroupedListItem = {
  id: string
  label: ReactNode
}

type GroupedListProps<T extends GroupedListItem> = {
  title: string
  dotColor?: string
  items: T[]
  emptyMessage?: string
  confirmDeleteText?: string
  onEdit?: (item: T) => void
  onDelete?: (item: T) => void
}

export function GroupedList<T extends GroupedListItem>({
  title,
  dotColor,
  items,
  emptyMessage = "Nenhum item cadastrado.",
  confirmDeleteText = "Remover este item?",
  onEdit,
  onDelete,
}: GroupedListProps<T>) {
  const [confirmingId, setConfirmingId] = useState<string | null>(null)

  function handleConfirmDelete(item: T) {
    onDelete?.(item)
    setConfirmingId(null)
  }

  return (
    <GroupSection>
      <GroupHeader>
        <GroupTitleRow>
          {dotColor && <GroupDot $color={dotColor} />}
          
          <GroupLabel>{title}</GroupLabel>
        </GroupTitleRow>

        <CountBadge>{items.length}</CountBadge>
      </GroupHeader>

      {items.length === 0 ? (
        <EmptyGroup>{emptyMessage}</EmptyGroup>
      ) : (
        <ListCard>
          {items.map((item) => {
            const isConfirming = confirmingId === item.id

            return (
              <ListItemRow key={item.id}>
                <ItemContent>
                  <ItemName>{item.label}</ItemName>
                </ItemContent>

                {(onEdit || onDelete) && (
                  <ItemActions>
                    {onEdit && (
                      <IconActionButton
                        type="button"
                        onClick={() => onEdit(item)}
                        aria-label="Editar item"
                      >
                        <IconEdit size={15} stroke={1.75} />
                      </IconActionButton>
                    )}

                    {onDelete && (
                      <IconActionButton
                        type="button"
                        $danger
                        onClick={() => setConfirmingId(item.id)}
                        aria-label="Excluir item"
                      >
                        <IconTrash size={15} stroke={1.75} />
                      </IconActionButton>
                    )}
                  </ItemActions>
                )}

                {onDelete && (
                  <DeleteConfirmOverlay $visible={isConfirming}>
                    <ConfirmText>{confirmDeleteText}</ConfirmText>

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
                        onClick={() => handleConfirmDelete(item)}
                      >
                        Sim
                      </ConfirmButton>
                    </ConfirmActions>
                  </DeleteConfirmOverlay>
                )}
              </ListItemRow>
            )
          })}
        </ListCard>
      )}
    </GroupSection>
  )
}
