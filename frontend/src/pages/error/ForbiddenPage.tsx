// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { useTranslation } from 'react-i18next'
import { LockSimple } from '@phosphor-icons/react'
import { ErrorScreen } from './ErrorScreen'

export function ForbiddenPage() {
  const { t } = useTranslation()
  return <ErrorScreen icon={LockSimple} title={t('error.forbiddenTitle')} message={t('error.forbidden')} />
}
