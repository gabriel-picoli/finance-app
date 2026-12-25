"use client"

import { type ReactNode, useState } from "react"

import {
  ActiveIndicator,
  TabBadge,
  TabButton,
  TabPanel,
  TabsList,
} from "./tabs.styles"

type Tab = {
  id: string
  label: string
  content: ReactNode
  icon?: ReactNode
  count?: number
}

type TabsProps = {
  tabs: Tab[]
  defaultTabId?: string
}

export function Tabs({ tabs, defaultTabId }: TabsProps) {
  const [activeTabId, setActiveTabId] = useState(defaultTabId ?? tabs[0]?.id)

  const activeIndex = Math.max(
    tabs.findIndex((tab) => tab.id === activeTabId),
    0,
  )
  const activeTab = tabs[activeIndex]

  return (
    <>
      <TabsList role="tablist">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTabId

          return (
            <TabButton
              key={tab.id}
              type="button"
              role="tab"
              $active={isActive}
              aria-selected={isActive}
              onClick={() => setActiveTabId(tab.id)}
            >
              {tab.icon}

              {tab.label}
              
              {typeof tab.count === "number" && (
                <TabBadge $active={isActive}>{tab.count}</TabBadge>
              )}
            </TabButton>
          )
        })}

        <ActiveIndicator $count={tabs.length} $index={activeIndex} />
      </TabsList>

      <TabPanel key={activeTabId} role="tabpanel">
        {activeTab?.content}
      </TabPanel>
    </>
  )
}
