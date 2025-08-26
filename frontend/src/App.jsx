import React from 'react'
import { Routes, Route, Navigate } from 'react-router'
import LoginPage from './pages/LoginPage'
import CallPage from './pages/CallPage'
import HomePage from './pages/HomePage'
import SignUpPage from './pages/SignUpPage'
import ChatPage from './pages/ChatPage'
import OnboardingPage from './pages/OnboardingPage'
import NotificationsPage from './pages/NotificationsPage'

import PageLoader from './components/PageLoader'
import useAuthUser from './hooks/useAuthUser'
import Layout from './components/Layout'
import { useThemeStore } from './store/useThemeStore'
const App = () => {
  const { isLoading, authUser } = useAuthUser();
  console.log("authUser", authUser)

  const { theme } = useThemeStore();

  const isAuthenticated = Boolean(authUser);
  console.log("isAuthenticated", isAuthenticated)

  const isOnboarded = Boolean(authUser?.isOnboarded);
  console.log("isOnboarded", isOnboarded)
  if (isLoading) return <PageLoader />


  return (
    <div className='h-screen' data-theme={theme}>
      <Routes>
        <Route path="/" element={isAuthenticated && isOnboarded ?
          <Layout>
            <HomePage />
          </Layout> : (
            <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
          )} />
        <Route path="/signup" element={!isAuthenticated ? <SignUpPage /> : <Navigate to="/" />} />
        <Route path="/login" element={!isAuthenticated ? <LoginPage /> : <Navigate to="/" />} />
        <Route
          path="/notifications"
          element={
            isAuthenticated && isOnboarded ? (
              <Layout showSidebar={true}>
                <NotificationsPage />
              </Layout>
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
            )
          }
        />
        <Route
          path="/call/:id"
          element={
            isAuthenticated && isOnboarded ? (
              <CallPage />
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
            )
          }
        />
        <Route
          path="/chat/:id"
          element={
            isAuthenticated && isOnboarded ? (
              <Layout showSidebar={false}>
                <ChatPage />
              </Layout>
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
            )
          }
        />
        <Route path="/onboarding" element={
          isAuthenticated ? (
            isOnboarded ? <Navigate to="/" /> :
              <OnboardingPage />) : <Navigate to="/login" />}
        />
      </Routes>



    </div>
  )
}

export default App
