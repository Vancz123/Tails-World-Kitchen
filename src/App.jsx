import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './auth/AuthProvider'
import { AppShell } from './components/layouts/AppShell'
import { ProtectedRoute } from './components/layouts/ProtectedRoute'
import { ConsumerPage } from './pages/ConsumerPage'
import { HomePage } from './pages/HomePage'
import { KitchenPage } from './pages/KitchenPage'
import { LoginPage } from './pages/LoginPage'
import { ManagerPage } from './pages/ManagerPage'
import { ManagerUsersPage } from './pages/ManagerUsersPage'
import { ManagerMenuPage } from './pages/ManagerMenuPage'
import { ManagerSuggestionsPage } from './pages/ManagerSuggestionsPage'
import { ManagerOrdersPage } from './pages/ManagerOrdersPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { OrdersWaitPage } from './pages/OrdersWaitPage'
import { RegisterPage } from './pages/RegisterPage'
import { SuggestionsPage } from './pages/SuggestionsPage'
import { AboutPage } from './pages/AboutPage'
import { ForbiddenPage } from './pages/ForbiddenPage'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppShell>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/suggestions" element={<SuggestionsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/403" element={<ForbiddenPage />} />
            <Route path="/consumer" element={<ConsumerPage />} />
            <Route
              path="/orders"
              element={
                <ProtectedRoute role="consumer">
                  <OrdersWaitPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/manager"
              element={
                <ProtectedRoute role="manager">
                  <ManagerPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/manager/users"
              element={
                <ProtectedRoute role="manager">
                  <ManagerUsersPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/manager/menu"
              element={
                <ProtectedRoute role="manager">
                  <ManagerMenuPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/manager/suggestions"
              element={
                <ProtectedRoute role="manager">
                  <ManagerSuggestionsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/manager/orders"
              element={
                <ProtectedRoute role="manager">
                  <ManagerOrdersPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/kitchen"
              element={
                <ProtectedRoute role="kitchen">
                  <KitchenPage />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AppShell>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
