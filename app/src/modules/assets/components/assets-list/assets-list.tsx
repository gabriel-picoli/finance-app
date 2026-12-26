"use client"

import Image from "next/image"

import { EmptyState } from "@/components/empty-state"

import type { Asset } from "../../types/asset.types"
import { AssetRow } from "../asset-row/asset-row"
import { ListContainer } from "./assets-list.styles"

type AssetsListProps = {
  assets: Asset[]
}

export function AssetsList({ assets }: AssetsListProps) {
  if (assets.length === 0) {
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
        title="Nenhum ativo cadastrado"
        description='Clique em "Novo ativo" para começar a montar sua carteira.'
      />
    )
  }

  return (
    <ListContainer>
      {assets.map((asset) => (
        <AssetRow key={asset.id} asset={asset} />
      ))}
    </ListContainer>
  )
}
