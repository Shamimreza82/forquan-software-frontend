'use client'

import * as React from 'react'

export interface UseDisclosureProps {
  isOpen?: boolean
  defaultIsOpen?: boolean
  onClose?: () => void
  onOpen?: () => void
  onToggle?: () => void
}

export function useDisclosure(props: UseDisclosureProps = {}) {
  const { defaultIsOpen = false } = props
  const [isOpen, setIsOpen] = React.useState(defaultIsOpen)

  const onClose = React.useCallback(() => {
    setIsOpen(false)
  }, [])

  const onOpen = React.useCallback(() => {
    setIsOpen(true)
  }, [])

  const onToggle = React.useCallback(() => {
    setIsOpen((prev) => !prev)
  }, [])

  return {
    isOpen,
    onOpen,
    onClose,
    onToggle,
  }
}
