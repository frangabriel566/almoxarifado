import { Routes, Route, Navigate } from 'react-router-dom'
import { ProtectedRoute } from '@/routes/ProtectedRoute'
import { AppLayout } from '@/components/layout/AppLayout'
import { LoginPage } from '@/pages/LoginPage'
import { DashboardPage } from '@/pages/DashboardPage'
import { EntradaPage } from '@/pages/EntradaPage'
import { SaidaPage } from '@/pages/SaidaPage'
import { HistoricoPage } from '@/pages/HistoricoPage'
import { AdminPage } from '@/pages/AdminPage'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      {/* Rotas de atendente */}
      <Route path="/" element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="entrada"   element={<EntradaPage />} />
        <Route path="saida"     element={<SaidaPage />} />
        <Route path="historico" element={<HistoricoPage />} />
      </Route>

      {/* Rotas de admin */}
      <Route path="/admin" element={<ProtectedRoute requiredRole="admin"><AppLayout /></ProtectedRoute>}>
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="usuarios"  element={<AdminPage />} />
        <Route path="historico" element={<HistoricoPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
