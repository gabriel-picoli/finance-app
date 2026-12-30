"use client"

import { IconCheck, IconTrendingUp } from "@tabler/icons-react"

import { formatCurrency } from "@/utils/currency.utils"

import {
  ActionButton,
  DiffBadge,
  NoticeActions,
  NoticeContainer,
  NoticeDescription,
  NoticeHeader,
  NoticeIcon,
  NoticeInfo,
  NoticeTitle,
  NoticeTitleRow,
} from "./yield-adjustment-notice.styles"

type YieldAdjustmentNoticeProps = {
  diffAmount: number
  accountName: string
  isAccepted: boolean
  onAccept: () => void
  onDecline: () => void
}

export function YieldAdjustmentNotice({
  diffAmount,
  accountName,
  isAccepted,
  onAccept,
  onDecline,
}: YieldAdjustmentNoticeProps) {
  return (
    <NoticeContainer role="status" $accepted={isAccepted}>
      <NoticeHeader>
        <NoticeInfo>
          <NoticeIcon $accepted={isAccepted}>
            {isAccepted ? (
              <IconCheck size={13} />
            ) : (
              <IconTrendingUp size={13} />
            )}
          </NoticeIcon>

          <NoticeTitleRow>
            <NoticeTitle>
              {isAccepted
                ? "Ajuste será registrado"
                : "Diferença acima do saldo"}
            </NoticeTitle>
            <DiffBadge $accepted={isAccepted}>
              +{formatCurrency(diffAmount)}
            </DiffBadge>
          </NoticeTitleRow>
        </NoticeInfo>

        {isAccepted && (
          <ActionButton type="button" onClick={onDecline}>
            Desfazer
          </ActionButton>
        )}
      </NoticeHeader>

      <NoticeDescription>
        {isAccepted
          ? `Será lançado como "Rendimento - ${accountName}" antes da transferência.`
          : "Comum quando a conta rendeu desde o último registro. Lançar como ajuste antes de transferir?"}
      </NoticeDescription>

      {!isAccepted && (
        <NoticeActions>
          <ActionButton type="button" onClick={onDecline}>
            Ignorar
          </ActionButton>

          <ActionButton type="button" $primary onClick={onAccept}>
            Registrar ajuste
          </ActionButton>
        </NoticeActions>
      )}
    </NoticeContainer>
  )
}
