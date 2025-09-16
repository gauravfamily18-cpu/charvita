import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext"; // Import AuthProvider
import ProtectedRoute from "./components/ProtectedRoute"; // Import ProtectedRoute
import Index from "./pages/Index";
import Options from "./pages/Options";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";
import UserInfo from "./pages/UserInfo";
import Help from "./pages/Help";
import NotFound from "./pages/NotFound";
import Weather from "./pages/Weather";
import { TourRecommendations } from "./pages/TourRecommendations";
import { LocalEventUpdates } from "./pages/LocalEventUpdates";
import { CurrencyExpenseTracker } from "./pages/CurrencyExpenseTracker";
import { QuizzesChallenges } from "./pages/QuizzesChallenges";
import { LanguageTranslator } from "./pages/LanguageTranslator";
import { SafetyAlerts } from "./pages/SafetyAlerts";
import { ShoppingGuide } from "./pages/ShoppingGuide";
import { EcoFriendlyMode } from "./pages/EcoFriendlyMode";
import { GroupTravel } from "./pages/GroupTravel";
import { SmartExpenseSharing } from "./pages/SmartExpenseSharing";
import { LanguageVoiceSettings } from "./pages/LanguageVoiceSettings";
import { OfflineDownloadsSettings } from "./pages/OfflineDownloadsSettings";
import { DataPrivacySettings } from "./pages/DataPrivacySettings";
import { CurrencyUnitSettings } from "./pages/CurrencyUnitSettings";
import { DestinationDetail } from "./pages/DestinationDetail";
import { SafetyScore } from "./pages/SafetyScore";
import { DigitalID } from "./pages/DigitalID";
import { EmergencySOS } from "./pages/EmergencySOS";
import { GeoFencing } from "./pages/GeoFencing";
import { OfflineSafetyKit } from "./pages/OfflineSafetyKit";
import { LoginPage } from "./pages/LoginPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/" element={<Index />} />
              <Route path="/destination/:id" element={<DestinationDetail />} />
              <Route path="/options" element={<Options />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/user-info" element={<UserInfo />} />
              <Route path="/help" element={<Help />} />
              <Route path="/weather" element={<Weather />} />
              <Route path="/tour-recommendations" element={<TourRecommendations />} />
              <Route path="/local-event-updates" element={<LocalEventUpdates />} />
              <Route path="/currency-expense-tracker" element={<CurrencyExpenseTracker />} />
              <Route path="/quizzes-challenges" element={<QuizzesChallenges />} />
              <Route path="/language-translator" element={<LanguageTranslator />} />
              <Route path="/safety-alerts" element={<SafetyAlerts />} />
              <Route path="/shopping-guide" element={<ShoppingGuide />} />
              <Route path="/eco-friendly-mode" element={<EcoFriendlyMode />} />
              <Route path="/group-travel" element={<GroupTravel />} />
              <Route path="/smart-expense-sharing" element={<SmartExpenseSharing />} />
              <Route path="/settings/language-voice" element={<LanguageVoiceSettings />} />
              <Route path="/settings/offline-downloads" element={<OfflineDownloadsSettings />} />
              <Route path="/settings/data-privacy" element={<DataPrivacySettings />} />
              <Route path="/settings/currency-unit" element={<CurrencyUnitSettings />} />
              <Route path="/safety-score" element={<SafetyScore />} />
              <Route path="/digital-id" element={<DigitalID />} />
              <Route path="/emergency-sos" element={<EmergencySOS />} />
              <Route path="/geo-fencing" element={<GeoFencing />} />
              <Route path="/offline-safety-kit" element={<OfflineSafetyKit />} />
            </Route>
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
