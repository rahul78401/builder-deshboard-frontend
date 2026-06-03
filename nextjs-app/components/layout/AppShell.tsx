'use client'
import { useApp } from '@/contexts/AppContext'
import { projects } from '@/lib/data'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

// Page imports - using dedicated page components
import DashboardPage from '@/components/pages/Dashboard'
import AnalyticsPage from '@/components/pages/Analytics'
import InquiriesPage from '@/components/pages/Inquiries'
import LeadsPage from '@/components/pages/Leads'
import ProjectsPage from '@/components/pages/Projects'
import InteractionPage from '@/components/pages/Interaction'
import MarketingPage from '@/components/pages/Marketing'
import TeamPage from '@/components/pages/Team'
import TendersPage from '@/components/pages/Tenders'
import AIPage from '@/components/pages/AI'
import SubscriptionPage from '@/components/pages/Subscription'
import ReportsPage from '@/components/pages/Reports'

const PAGE_MAP: Record<string, React.ComponentType> = {
  dashboard: DashboardPage,
  analytics: AnalyticsPage,
  inquiries: InquiriesPage,
  leads: LeadsPage,
  projects: ProjectsPage,
  interaction: InteractionPage,
  marketing: MarketingPage,
  team: TeamPage,
  tenders: TendersPage,
  ai: AIPage,
  subscription: SubscriptionPage,
  reports: ReportsPage,
}

export default function AppShell() {
  const { currentProject, setCurrentProject, currentRoute, setCurrentRoute } = useApp()
  const PageComponent = PAGE_MAP[currentRoute] || DashboardPage

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <Sidebar route={currentRoute} onNav={(r) => setCurrentRoute(r as any)} />
      <Topbar
        projects={projects}
        current={currentProject}
        onSelect={setCurrentProject}
      />
      <main className="page">
        <PageComponent />
      </main>
    </div>
  )
}
