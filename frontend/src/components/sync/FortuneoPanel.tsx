// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { PiggyBank } from '@phosphor-icons/react'
import { SidecarSessionPanel } from './SidecarSessionPanel'

export function FortuneoPanel({ onConnected }: { onConnected?: () => void } = {}) {
  return (
    <SidecarSessionPanel
      provider="fortuneo"
      translationPrefix="sync.fortuneo"
      fieldIdPrefix="fortuneo"
      loginIcon={PiggyBank}
      onConnected={onConnected}
    />
  )
}
