// free signals: https://194-242-56-10.sslip.io/m/gh
import { BnpParibasLogo } from '../components/IntegrationLogos'
import { AcknowledgeStep } from './AcknowledgeStep'

export function SetupStepBnp() {
  return <AcknowledgeStep integration="bnp" logo={BnpParibasLogo} copy="bnp" />
}
