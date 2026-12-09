import type { Metadata } from 'next'
import { PageShell } from '@/components/portfolio/page-shell'
import { TradingPage } from '@/components/portfolio/trading-page'

export const metadata: Metadata = {
  title: 'Trade with Quinn',
  description:
    'Trade, gift, or help Quinn Fleur — labor, tea, practical items, and creative exchanges.',
}

export default function TradingRoute() {
  return (
    <PageShell width="wide">
      <TradingPage />
    </PageShell>
  )
}
