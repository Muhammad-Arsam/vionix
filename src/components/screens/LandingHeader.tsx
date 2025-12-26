import { Button } from "../ui/button";
import { useNavigate, useLocation } from "react-router-dom";

export function LandingHeader() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header className="border-b border-border bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0057FF] to-[#00D1B2] flex items-center justify-center">
            <span className="text-white font-semibold">V</span>
          </div>
          <span className="bg-gradient-to-r from-[#0057FF] to-[#00D1B2] bg-clip-text text-transparent font-semibold">
            VIONIX
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-2 bg-muted/40 p-1 rounded-full border border-border">
          {[
            { label: "Home", path: "/" },
            { label: "About", path: "/about" },
            { label: "Contact", path: "/contact" },
          ].map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`
          relative px-4 py-1.5 text-sm rounded-full transition-all duration-300
          ${
            isActive
              ? "text-white bg-gradient-to-r from-[#0057FF] to-[#00D1B2] shadow-md"
              : "text-muted-foreground hover:text-[#0057FF]"
          }
        `}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
        
        {/* Auth Actions */}
        <div className="flex items-center gap-3">
          <Button variant="ghost" onClick={() => navigate("/login")}>
            Login
          </Button>

          <Button
            className="bg-gradient-to-r from-[#0057FF] to-[#00D1B2] text-white"
            onClick={() => navigate("/signup")}
          >
            Try Free
          </Button>
        </div>
      </div>
    </header>
  );
}
