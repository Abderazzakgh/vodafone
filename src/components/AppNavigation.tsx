import { NavLink } from "./NavLink";
import { Home, Settings, FileText, LogOut } from "lucide-react";
import { Button } from "./ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const AppNavigation = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error("حدث خطأ أثناء تسجيل الخروج");
    } else {
      toast.success("تم تسجيل الخروج بنجاح");
      navigate("/auth");
    }
  };

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50 backdrop-blur-sm bg-card/95">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-vodafone-red to-vodafone-dark flex items-center justify-center">
              <span className="text-white font-bold text-lg">VC</span>
            </div>
            <span className="font-bold text-xl hidden sm:block">نظام فودافون كاش</span>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-2">
            <NavLink
              to="/"
              className="flex items-center gap-2 px-4 py-2 rounded-lg transition-colors hover:bg-accent"
              activeClassName="bg-primary text-primary-foreground hover:bg-primary"
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">الرئيسية</span>
            </NavLink>

            <NavLink
              to="/api-docs"
              className="flex items-center gap-2 px-4 py-2 rounded-lg transition-colors hover:bg-accent"
              activeClassName="bg-primary text-primary-foreground hover:bg-primary"
            >
              <FileText className="w-4 h-4" />
              <span className="hidden sm:inline">توثيق API</span>
            </NavLink>

            <NavLink
              to="/settings"
              className="flex items-center gap-2 px-4 py-2 rounded-lg transition-colors hover:bg-accent"
              activeClassName="bg-primary text-primary-foreground hover:bg-primary"
            >
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">الإعدادات</span>
            </NavLink>

            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="gap-2"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">خروج</span>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default AppNavigation;
