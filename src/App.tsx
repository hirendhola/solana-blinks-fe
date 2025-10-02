import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import "@solana/wallet-adapter-react-ui/styles.css";
import { NotificationProvider } from "./contexts/notification_context";
import { AppWalletProvider } from "./providers/wallet_provider";
import { Navigation } from "./components/navigation";
import { DashboardPage } from "./pages/dashboard";
import { BlinkClientPage } from "./pages/blink-client";
import { Footer } from "./components/footer";

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/blink" element={<BlinkClientPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

const SolanaBlinksApp: React.FC = () => (
  <BrowserRouter>
    <AppWalletProvider>
      <NotificationProvider>
        <App />
      </NotificationProvider>
    </AppWalletProvider>
  </BrowserRouter>
);

export default SolanaBlinksApp;
