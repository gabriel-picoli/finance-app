"use client"

import { useMemo, useState } from "react"

import { isApiError } from "@/api"
import { ErrorState } from "@/components/error-state"
import { PageHeader } from "@/components/layout/page-header"
import { Tabs } from "@/components/tabs"

import { AssetsList } from "../components/assets-list/assets-list"
import { AssetsSkeleton } from "../components/assets-skeleton/assets-skeleton"
import { PortfolioPieChart } from "../components/portfolio-pie-chart/portfolio-pie-chart"
import {
  useAssetsQuery,
  usePortfolioSummaryQuery,
} from "../queries/assets.queries"
import {
  ContentGrid,
  EmptyChartText,
  FilterChip,
  FilterRow,
  MainColumn,
  SectionCard,
  SectionHeader,
  SectionTitle,
  SideColumn,
} from "./assets-page.styles"

const classLabels: Record<string, string> = {
  STOCK: "Ações",
  FII: "FIIs",
  FIXED_INCOME: "Renda fixa",
  FUND: "Fundos",
  CRYPTO: "Cripto",
}

export default function AssetsPage() {
  const [classFilter, setClassFilter] = useState<string>("ALL")

  const {
    data: assets,
    isLoading,
    isError: isAssetsError,
    error: assetsError,
    refetch: refetchAssets,
    isFetching: isFetchingAssets,
  } = useAssetsQuery()

  const {
    data: summary,
    isError: isSummaryError,
    error: summaryError,
    refetch: refetchSummary,
    isFetching: isFetchingSummary,
  } = usePortfolioSummaryQuery()

  const isError = isAssetsError || isSummaryError
  const error = assetsError ?? summaryError
  const isRetrying = isFetchingAssets || isFetchingSummary

  function handleRetry() {
    if (isAssetsError) refetchAssets()
    if (isSummaryError) refetchSummary()
  }

  const availableClasses = useMemo(() => {
    if (!assets) return []

    return Array.from(new Set(assets.map((a) => a.class)))
  }, [assets])

  const filteredAssets = useMemo(() => {
    if (!assets) return []

    if (classFilter === "ALL") return assets

    return assets.filter((asset) => asset.class === classFilter)
  }, [assets, classFilter])

  const classSlices =
    summary?.byClass.map((item) => ({
      key: item.class,
      label: classLabels[item.class] ?? item.class,
      amount: item.amount,
      percentage: item.percentage,
    })) ?? []

  // ja deriva direto de filteredAssets, refletindo o filtro da lista
  const { segmentSlices, segmentTotal } = useMemo(() => {
    const withSegment = filteredAssets.filter((asset) => asset.segment)

    const grouped = new Map<string, number>()
    let total = 0

    for (const asset of withSegment) {
      const seg = asset.segment!
      const value = Number(asset.totalInvested)

      grouped.set(seg, (grouped.get(seg) ?? 0) + value)
      total += value
    }

    const slices = Array.from(grouped.entries())
      .map(([segment, amount]) => ({
        key: segment,
        label: segment,
        amount,
        percentage: total > 0 ? (amount / total) * 100 : 0,
      }))
      .sort((a, b) => b.amount - a.amount)

    return { segmentSlices: slices, segmentTotal: total }
  }, [filteredAssets])

  const classTabContent =
    summary && classSlices.length > 0 ? (
      <PortfolioPieChart total={summary.totalInvested} slices={classSlices} />
    ) : (
      <EmptyChartText>Cadastre ativos para ver a distribuição.</EmptyChartText>
    )

  const segmentTabContent =
    segmentSlices.length > 0 ? (
      <PortfolioPieChart total={segmentTotal} slices={segmentSlices} />
    ) : (
      <EmptyChartText>
        Nenhum ativo com segmento definido nesta classe.
      </EmptyChartText>
    )

  const distributionTabs = [
    { id: "class", label: "Por classe", content: classTabContent },
    { id: "segment", label: "Por segmento", content: segmentTabContent },
  ]

  return (
    <>
      <PageHeader
        title="Carteira de investimentos"
        subtitle="Ações, fundos imobiliários e renda fixa, tudo em um lugar."
      />

      {isLoading && <AssetsSkeleton />}

      {!isLoading && isError && (
        <ErrorState
          title="Não foi possível carregar sua carteira"
          description={
            isApiError(error)
              ? error.message
              : "Ocorreu um erro inesperado ao buscar seus ativos. Tente novamente."
          }
          onRetry={handleRetry}
          isRetrying={isRetrying}
        />
      )}

      {!isLoading && !isError && assets && (
        <ContentGrid>
          <MainColumn>
            <SectionHeader>
              <SectionTitle>Seus ativos</SectionTitle>

              {availableClasses.length > 0 && (
                <FilterRow style={{ marginBottom: 0 }}>
                  <FilterChip
                    type="button"
                    $active={classFilter === "ALL"}
                    onClick={() => setClassFilter("ALL")}
                  >
                    Todos
                  </FilterChip>

                  {availableClasses.map((assetClass) => (
                    <FilterChip
                      key={assetClass}
                      type="button"
                      $active={classFilter === assetClass}
                      onClick={() => setClassFilter(assetClass)}
                    >
                      {classLabels[assetClass] ?? assetClass}
                    </FilterChip>
                  ))}
                </FilterRow>
              )}
            </SectionHeader>

            <AssetsList assets={filteredAssets} />
          </MainColumn>

          <SideColumn>
            <SectionCard>
              <SectionTitle>Distribuição</SectionTitle>
              <Tabs tabs={distributionTabs} />
            </SectionCard>
          </SideColumn>
        </ContentGrid>
      )}
    </>
  )
}
