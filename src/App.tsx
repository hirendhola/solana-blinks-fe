import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "@solana/wallet-adapter-react-ui/styles.css";
// Make sure to import your new global CSS file for the scrollbar
import "./index.css";

import { NotificationProvider } from "./contexts/notification_context";
import { AuthProvider } from "./contexts/auth_context";
import { AppWalletProvider } from "./providers/wallet_provider";
import { Navigation } from "./components/navigation";
import { Footer } from "./components/footer";
import { ProtectedRoute } from "./components/protected-route";

import { DashboardPage } from "./pages/dashboard";
import { BlinkClientPage } from "./pages/blink-client";
import { AuthPage } from "./pages/auth";

const App: React.FC = () => {
  return (
    <div className="h-screen bg-background flex flex-col">
      <Navigation />
      <main className="flex-grow md:overflow-y-auto">
        <Routes>
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/blink" element={<BlinkClientPage />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

const SolanaBlinksApp: React.FC = () => (
  <BrowserRouter>
    <AuthProvider>
      <AppWalletProvider>
        <NotificationProvider>
          <App />
        </NotificationProvider>
      </AppWalletProvider>
    </AuthProvider>
  </BrowserRouter>
);

export default SolanaBlinksApp;