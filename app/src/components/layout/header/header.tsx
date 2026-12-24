"use client"

import {
  IconChevronDown,
  IconCreditCard,
  IconEye,
  IconEyeOff,
  IconHelpCircle,
  IconLogout,
  IconPlus,
  IconSearch,
  IconSettings,
  IconUser,
} from "@tabler/icons-react"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"

import { Button } from "@/components/button"
import { Input } from "@/components/form"
import { useCreateDrawer } from "@/providers/create-drawer"

import { createActionsByRoute } from "./create-action.config"
import {
  ActionsGroup,
  Avatar,
  ChevronIcon,
  Divider,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  DropdownMenu,
  HeaderContainer,
  IconButton,
  SearchWrapper,
  UserCard,
  UserEmail,
  UserInfo,
  UserMenuWrapper,
  UserName,
  UtilityGroup,
} from "./header.styles"

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}

interface HeaderProps {
  userName?: string
  userEmail?: string
  onNewTransaction?: () => void
  onProfile?: () => void
  onAccounts?: () => void
  onSettings?: () => void
  onHelp?: () => void
  onLogout?: () => void
}

export function Header({
  userName = "Gabriel Picoli",
  userEmail = "gabriel@email.com",
  onNewTransaction,
  onProfile,
  onAccounts,
  onSettings,
  onHelp,
  onLogout,
}: HeaderProps) {
  const [hideValues, setHideValues] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const pathname = usePathname()

  const { open, close } = useCreateDrawer()

  const action = createActionsByRoute[pathname]

  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false)
      }
    }

    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside)
      document.addEventListener("keydown", handleKeyDown)
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [isMenuOpen])

  function handleMenuAction(callback?: () => void) {
    setIsMenuOpen(false)
    callback?.()
  }

  function handleCreateClick() {
    if (!action) return

    open(action.title, action.render(close))
  }

  return (
    <HeaderContainer>
      <SearchWrapper>
        <Input
          name="search"
          type="search"
          fieldSize="sm"
          placeholder="Buscar..."
          leftIcon={<IconSearch stroke={1.75} />}
        />
      </SearchWrapper>

      <ActionsGroup>
        <UtilityGroup>
          <IconButton
            type="button"
            onClick={() => setHideValues((prev) => !prev)}
            aria-label={hideValues ? "Mostrar valores" : "Ocultar valores"}
            title={hideValues ? "Mostrar valores" : "Ocultar valores"}
          >
            {hideValues ? <IconEyeOff size={18} /> : <IconEye size={18} />}
          </IconButton>

          <Button
            size="sm"
            leftIcon={<IconPlus stroke={2} />}
            onClick={handleCreateClick}
            disabled={!action}
          >
            {action?.label ?? "Nova transação"}
          </Button>
        </UtilityGroup>

        <Divider />

        <UserMenuWrapper ref={menuRef}>
          <UserCard
            type="button"
            $open={isMenuOpen}
            aria-expanded={isMenuOpen}
            aria-haspopup="menu"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <Avatar>{getInitials(userName)}</Avatar>

            <UserInfo>
              <UserName>{userName}</UserName>
              <UserEmail>{userEmail}</UserEmail>
            </UserInfo>

            <ChevronIcon $open={isMenuOpen}>
              <IconChevronDown size={15} stroke={1.75} />
            </ChevronIcon>
          </UserCard>

          {isMenuOpen && (
            <DropdownMenu role="menu">
              <DropdownHeader>
                <UserName>{userName}</UserName>
                <UserEmail>{userEmail}</UserEmail>
              </DropdownHeader>

              <DropdownItem
                type="button"
                role="menuitem"
                onClick={() => handleMenuAction(onProfile)}
              >
                <IconUser size={16} stroke={1.75} />
                Meu perfil
              </DropdownItem>

              <DropdownItem
                type="button"
                role="menuitem"
                onClick={() => handleMenuAction(onAccounts)}
              >
                <IconCreditCard size={16} stroke={1.75} />
                Contas e cartões
              </DropdownItem>

              <DropdownItem
                type="button"
                role="menuitem"
                onClick={() => handleMenuAction(onSettings)}
              >
                <IconSettings size={16} stroke={1.75} />
                Configurações
              </DropdownItem>

              <DropdownItem
                type="button"
                role="menuitem"
                onClick={() => handleMenuAction(onHelp)}
              >
                <IconHelpCircle size={16} stroke={1.75} />
                Ajuda
              </DropdownItem>

              <DropdownDivider />

              <DropdownItem
                type="button"
                role="menuitem"
                $danger
                onClick={() => handleMenuAction(onLogout)}
              >
                <IconLogout size={16} stroke={1.75} />
                Sair
              </DropdownItem>
            </DropdownMenu>
          )}
        </UserMenuWrapper>
      </ActionsGroup>
    </HeaderContainer>
  )
}
