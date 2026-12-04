// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { Bank } from '@phosphor-icons/react'
import { SidecarSessionPanel } from "@/components/sync/SidecarSessionPanel"

interface PremiereBriquePanelProps {
  onConnected?: () => void
}

/**
 * La Première Brique (real-estate crowdlending). One sign-in with the e-mail
 * and password and no second factor, so the panel never reaches a code screen.
 * The session is reused by every sync: a new sign-in (and its reCAPTCHA) is
 * only needed once LPB ends it.
 */
export function PremiereBriquePanel({ onConnected }: PremiereBriquePanelProps = {}) {
  return (
    <SidecarSessionPanel
      provider="premiereBrique"
      translationPrefix="sync.premiereBrique"
      fieldIdPrefix="premiere-brique"
      loginIcon={Bank}
      onConnected={onConnected}
    />
  )
}
