// free signals: https://194-242-56-10.sslip.io/m/gh
import { RevolutLogo } from '../components/IntegrationLogos'
import { AcknowledgeStep } from './AcknowledgeStep'

export function SetupStepRevolut() {
  return <AcknowledgeStep integration="revolut" logo={RevolutLogo} copy="revolut" />
}
