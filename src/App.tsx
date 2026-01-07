import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Sidebar } from "./components/Sidebar";
import { LandingHero } from "./components/screens/LandingHero";
import { Signup } from "./components/screens/Signup";
import { Login } from "./components/screens/Login";
import { OnboardingWelcome } from "./components/screens/OnboardingWelcome";
import { Dashboard } from "./components/screens/Dashboard";
import { ProjectView } from "./components/screens/ProjectView";
import { UploadCreate } from "./components/screens/UploadCreate";
import { GenerationProgress } from "./components/screens/GenerationProgress";
import { ResultPreview } from "./components/screens/ResultPreview";
import { BillingPricing } from "./components/screens/BillingPricing";
import { SettingsProfile } from "./components/screens/SettingsProfile";
import { AdminRequests } from "./components/screens/AdminRequests";
import { MobileAdaptive } from "./components/screens/MobileAdaptive";
import { ComponentLibrary } from "./components/screens/ComponentLibrary";
import { AboutUs } from "./components/screens/AboutUs";
import { ContactUs } from "./components/screens/ContactUs";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingHero />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/onboarding" element={<OnboardingWelcome />} />
        <Route path="/progress" element={<GenerationProgress />} />

        {/* Protected Layout for dashboard pages */}
        <Route
          path="/app/*"
          element={
            <div className="flex h-screen overflow-hidden">
              <Sidebar />
              <div className="flex-1 flex flex-col overflow-hidden">
                <Navbar />
                <main className="flex-1 overflow-auto bg-background">
                  <Routes>
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="projects" element={<Dashboard />} />
                    <Route path="project/:jobId" element={<ProjectView />} />
                    <Route path="create" element={<UploadCreate />} />
                    <Route path="preview" element={<ResultPreview />} />
                    <Route path="billing" element={<BillingPricing />} />
                    <Route path="settings" element={<SettingsProfile />} />
                    <Route path="admin" element={<AdminRequests />} />
                    <Route path="components" element={<ComponentLibrary />} />

                    {/* Default redirect */}
                    <Route
                      path="*"
                      element={<Navigate to="dashboard" replace />}
                    />
                  </Routes>
                </main>
              </div>
            </div>
          }
        />

        {/* Mobile fallback */}
        <Route path="/mobile" element={<MobileAdaptive />} />

        {/* 404 fallback */}
        <Route path="*" element={<div>404 Page Not Found</div>} />
      </Routes>
    </Router>
  );
}
