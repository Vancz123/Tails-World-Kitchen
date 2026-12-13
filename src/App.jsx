import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { useSession } from './auth/useSession'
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
import { RegisterPage } from './pages/RegisterPage'
import { SuggestionsPage } from './pages/SuggestionsPage'
import { AboutPage } from './pages/AboutPage'
import { ForbiddenPage } from './pages/ForbiddenPage'
import './App.css'

function App() {
  const { session, saveSession } = useSession()

  return (
    <BrowserRouter>
      <AppShell session={session}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/login"
            element={<LoginPage session={session} saveSession={saveSession} />}
          />
          <Route
            path="/register"
            element={<RegisterPage session={session} />}
          />
          <Route path="/suggestions" element={<SuggestionsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/403" element={<ForbiddenPage />} />
          <Route
            path="/consumer"
            element={<ConsumerPage session={session} />}
          />
          <Route
            path="/manager"
            element={
              <ProtectedRoute session={session} role="manager">
                <ManagerPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/manager/users"
            element={
              <ProtectedRoute session={session} role="manager">
                <ManagerUsersPage
                  session={session}
                  saveSession={saveSession}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/manager/menu"
            element={
              <ProtectedRoute session={session} role="manager">
                <ManagerMenuPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/manager/suggestions"
            element={
              <ProtectedRoute session={session} role="manager">
                <ManagerSuggestionsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/manager/orders"
            element={
              <ProtectedRoute session={session} role="manager">
                <ManagerOrdersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/kitchen"
            element={
              <ProtectedRoute session={session} role="kitchen">
                <KitchenPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  )
}

export default App
