"use client"

import { usePathname } from "next/navigation"

import type { sidebarNavItems } from "../sidebar.config"
import { IconWrapper, Label, NavItem } from "./sidebar-nav-item.styles"

type SidebarNavItemProps = (typeof sidebarNavItems)[number]

export function SidebarNavItem({
  label,
  href,
  icon: Icon,
}: SidebarNavItemProps) {
  const pathname = usePathname()

  const isActive = pathname.startsWith(href)

  return (
    <NavItem
      href={href}
      $active={isActive}
      aria-current={isActive ? "page" : undefined}
    >
      <IconWrapper $active={isActive}>
        <Icon size={19} stroke={isActive ? 2.1 : 1.75} />
      </IconWrapper>

      <Label>{label}</Label>
    </NavItem>
  )
}
