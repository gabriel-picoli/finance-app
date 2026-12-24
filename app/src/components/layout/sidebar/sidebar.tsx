import { Brand } from "@/components/brand/brand"

import { sidebarNavItems } from "./sidebar.config"
import {
  FooterSection,
  LogoSection,
  NavList,
  SidebarContainer,
  Spacer,
} from "./sidebar.styles"
import { SidebarNavItem } from "./sidebar-nav-item/sidebar-nav-item"

export function Sidebar() {
  return (
    <SidebarContainer>
      <LogoSection>
        <Brand size="lg" />
      </LogoSection>

      <NavList>
        {sidebarNavItems.map((item) => (
          <SidebarNavItem key={item.href} {...item} />
        ))}
      </NavList>

      <Spacer />

      <FooterSection>{/* usuario logado / logout, depois */}</FooterSection>
    </SidebarContainer>
  )
}
