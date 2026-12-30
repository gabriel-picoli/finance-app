"use client"

import {
  IconChevronDown,
  IconEdit,
  IconPlus,
  IconTrash,
} from "@tabler/icons-react"
import { useState } from "react"

import { useCreateDrawer } from "@/providers/create-drawer"
import { formatCurrency } from "@/utils/currency.utils"
import { formatDateShort } from "@/utils/date.utils"

import { useDeleteAssetPositionMutation } from "../../queries/asset-positions.mutations"
import { useDeleteAssetMutation } from "../../queries/assets.mutations"
import type { Asset } from "../../types/asset.types"
import { AssetForm } from "../asset-form/asset-form"
import { AssetPositionForm } from "../asset-position-form/asset-position-form"
import {
  ActionButton,
  AssetClassBadge,
  AssetInfo,
  AssetItem,
  AssetMeta,
  AssetTicker,
  ConfirmActions,
  ConfirmButton,
  ConfirmText,
  DeleteConfirmOverlay,
  ExpandButton,
  HeaderActions,
  PositionAmount,
  PositionDate,
  PositionRow,
  PositionsCollapse,
  PositionsInner,
  PositionsList,
  Row,
  RowLeft,
  RowRight,
  Value,
} from "./asset-row.styles"

const classLabels: Record<string, string> = {
  STOCK: "Ação",
  FII: "FII",
  FIXED_INCOME: "Renda fixa",
  FUND: "Fundo",
  CRYPTO: "Cripto",
}

type AssetRowProps = {
  asset: Asset
}

export function AssetRow({ asset }: AssetRowProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isConfirmingAsset, setIsConfirmingAsset] = useState(false)
  const [confirmingPositionId, setConfirmingPositionId] = useState<
    string | null
  >(null)

  const { open, close } = useCreateDrawer()
  const deleteAssetMutation = useDeleteAssetMutation()
  const deletePositionMutation = useDeleteAssetPositionMutation()

  function handleAddPosition() {
    open(
      "Novo aporte",
      <AssetPositionForm
        assetId={asset.id}
        assetTicker={asset.ticker}
        onSuccess={close}
      />,
    )
  }

  function handleEdit() {
    open("Editar ativo", <AssetForm asset={asset} onSuccess={close} />)
  }

  function handleConfirmDeleteAsset() {
    deleteAssetMutation.mutate(asset.id, {
      onSuccess: () => setIsConfirmingAsset(false),
    })
  }

  function handleConfirmDeletePosition(positionId: string) {
    deletePositionMutation.mutate(
      { assetId: asset.id, id: positionId },
      { onSuccess: () => setConfirmingPositionId(null) },
    )
  }

  return (
    <AssetItem>
      <Row>
        <RowLeft onClick={() => setIsExpanded((prev) => !prev)}>
          <ExpandButton $expanded={isExpanded}>
            <IconChevronDown size={16} stroke={1.75} />
          </ExpandButton>

          <AssetInfo>
            <AssetTicker>{asset.ticker}</AssetTicker>
            <AssetMeta>
              <AssetClassBadge>
                {classLabels[asset.class] ?? asset.class}
              </AssetClassBadge>

              {asset.segment && <span>{asset.segment},</span>}

              <span>
                {asset.totalQuantity}{" "}
                {asset.totalQuantity === 1 ? "cota" : "cotas"}
              </span>
            </AssetMeta>
          </AssetInfo>
        </RowLeft>

        <RowRight>
          <Value>{formatCurrency(asset.totalInvested)}</Value>

          <HeaderActions>
            <ActionButton
              type="button"
              onClick={handleAddPosition}
              aria-label="Novo aporte"
            >
              <IconPlus size={15} stroke={1.75} />
            </ActionButton>
            <ActionButton
              type="button"
              onClick={handleEdit}
              aria-label="Editar"
            >
              <IconEdit size={15} stroke={1.75} />
            </ActionButton>
            <ActionButton
              type="button"
              $danger
              onClick={() => setIsConfirmingAsset(true)}
              aria-label="Excluir"
            >
              <IconTrash size={15} stroke={1.75} />
            </ActionButton>
          </HeaderActions>
        </RowRight>

        <DeleteConfirmOverlay $visible={isConfirmingAsset}>
          <ConfirmText $visible={isConfirmingAsset}>
            Remover o ativo “{asset.ticker}”?
          </ConfirmText>

          <ConfirmActions>
            <ConfirmButton
              type="button"
              onClick={() => setIsConfirmingAsset(false)}
            >
              Não
            </ConfirmButton>
            <ConfirmButton
              type="button"
              $solid
              onClick={handleConfirmDeleteAsset}
              disabled={deleteAssetMutation.isPending}
            >
              Sim
            </ConfirmButton>
          </ConfirmActions>
        </DeleteConfirmOverlay>
      </Row>

      {asset.positions.length > 0 && (
        <PositionsCollapse $expanded={isExpanded}>
          <PositionsInner>
            <PositionsList>
              {asset.positions.map((position) => {
                const isConfirming = confirmingPositionId === position.id

                return (
                  <PositionRow key={position.id}>
                    <PositionDate>
                      {formatDateShort(position.date)}
                    </PositionDate>

                    <span>{position.quantity} un.</span>
                    <span>{formatCurrency(position.avgPrice)} / un.</span>

                    <PositionAmount>
                      {formatCurrency(position.quantity * position.avgPrice)}
                    </PositionAmount>

                    <ActionButton
                      type="button"
                      $danger
                      onClick={() => setConfirmingPositionId(position.id)}
                      aria-label="Remover aporte"
                    >
                      <IconTrash size={13} stroke={1.75} />
                    </ActionButton>

                    <DeleteConfirmOverlay $visible={isConfirming}>
                      <ConfirmText $visible={isConfirming}>
                        Remover este aporte?
                      </ConfirmText>

                      <ConfirmActions>
                        <ConfirmButton
                          type="button"
                          onClick={() => setConfirmingPositionId(null)}
                        >
                          Não
                        </ConfirmButton>

                        <ConfirmButton
                          type="button"
                          $solid
                          onClick={() =>
                            handleConfirmDeletePosition(position.id)
                          }
                          disabled={deletePositionMutation.isPending}
                        >
                          Sim
                        </ConfirmButton>
                      </ConfirmActions>
                    </DeleteConfirmOverlay>
                  </PositionRow>
                )
              })}
            </PositionsList>
          </PositionsInner>
        </PositionsCollapse>
      )}
    </AssetItem>
  )
}
