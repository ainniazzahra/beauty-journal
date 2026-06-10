import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ToastProvider } from './components/Toast'
import { initDummyData } from './data/seed'
import Sidebar    from './components/Sidebar'
import BottomNav  from './components/BottomNav'
import SplashScreen   from './pages/SplashScreen'
import LoginPage      from './pages/LoginPage'
import Dashboard      from './pages/Dashboard'
import ProductsPage   from './pages/ProductsPage'
import JournalPage    from './pages/JournalPage'
import RoutinePage    from './pages/RoutinePage'
import StatisticsPage from './pages/StatisticsPage'
import HistoryPage    from './pages/HistoryPage'
import SettingsPage   from './pages/SettingsPage'

function AppLayout({ children }) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto pb-20 md:pb-0 bg-rose-mist dark:bg-gray-950">
        {children}
      </main>
      <BottomNav />
    </div>
  )
}

function AppRoutes() {
  const { currentUser, authLoading } = useAuth()
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    initDummyData()
    const timer = setTimeout(() => setShowSplash(false), 2400)
    return () => clearTimeout(timer)
  }, [])

  if (authLoading || showSplash) return <SplashScreen />

  if (!currentUser) return <LoginPage />

  return (
    <AppLayout>
      <Routes>
        <Route path="/"           element={<Dashboard />} />
        <Route path="/products"   element={<ProductsPage />} />
        <Route path="/journal"    element={<JournalPage />} />
        <Route path="/routine"    element={<RoutinePage />} />
        <Route path="/statistics" element={<StatisticsPage />} />
        <Route path="/history"    element={<HistoryPage />} />
        <Route path="/settings"   element={<SettingsPage />} />
        <Route path="*"           element={<Navigate to="/" replace />} />
      </Routes>
    </AppLayout>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <ToastProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </ToastProvider>
      </AppProvider>
    </AuthProvider>
  )
}
