import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AppContextProvider } from "@/context/app-context";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import LoginPage from "@/pages/login-page";
import Dashboard from "@/pages/dashboard";
import Games from "@/pages/games";
import GameDetail from "@/pages/game-detail";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

function AppContent() {
  const location = useLocation();
  const showLayout = !['/login'].includes(location.pathname) &&
                     !location.pathname.startsWith('/dashboard');

  return (
    <>
      {showLayout && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/games" element={<Games />} />
        <Route path="/games/:id" element={<GameDetail />} />
        <Route path="/dashboard/*" element={<Dashboard />} />
      </Routes>
      {showLayout && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContextProvider>
        <TooltipProvider>
          <AppContent />
        </TooltipProvider>
      </AppContextProvider>
    </BrowserRouter>
  );
}