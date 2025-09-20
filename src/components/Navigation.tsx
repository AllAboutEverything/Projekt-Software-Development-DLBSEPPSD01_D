import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Bell, User, Settings, Home, Calendar, Target, FileText, LogOut } from "lucide-react";
import { NavLink, useLocation, Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

const Navigation = () => {
  const location = useLocation();
  const { user, signOut } = useAuth();
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Smart Study Hub</h1>
              <p className="text-xs text-muted-foreground">Academic Excellence Platform</p>
            </div>
          </Link>

          {user ? (
            <>
              {/* Navigation Links - Only show when authenticated */}
              <div className="hidden md:flex items-center gap-1">
                {[
                  { icon: Home, label: "Dashboard", path: "/dashboard" },
                  { icon: FileText, label: "Notes", path: "/notes", badge: "12" },
                  { icon: Target, label: "Goals", path: "/goals", badge: "3" },
                  { icon: Calendar, label: "Planner", path: "/planner" },
                ].map((item, index) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <NavLink key={index} to={item.path}>
                      <Button
                        variant={isActive ? "default" : "ghost"}
                        className={`relative gap-2 ${isActive ? 'bg-primary text-primary-foreground shadow-soft' : 'text-muted-foreground hover:text-foreground'}`}
                      >
                        <item.icon className="w-4 h-4" />
                        {item.label}
                        {item.badge && (
                          <Badge className="ml-1 bg-accent text-accent-foreground text-xs">
                            {item.badge}
                          </Badge>
                        )}
                      </Button>
                    </NavLink>
                  );
                })}
              </div>

              {/* User Actions - Only show when authenticated */}
              <div className="flex items-center gap-3">
                <NavLink to="/notifications">
                  <Button variant="ghost" size="sm" className="relative">
                    <Bell className="w-5 h-5" />
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full animate-pulse-glow" />
                  </Button>
                </NavLink>
                <NavLink to="/settings">
                  <Button variant="ghost" size="sm">
                    <Settings className="w-5 h-5" />
                  </Button>
                </NavLink>
                <NavLink to="/profile">
                  <Button variant="ghost" size="sm" className="gap-2">
                    <User className="w-5 h-5" />
                    <span className="hidden sm:inline">Profile</span>
                  </Button>
                </NavLink>
                <Button variant="ghost" size="sm" onClick={signOut} className="gap-2">
                  <LogOut className="w-5 h-5" />
                  <span className="hidden sm:inline">Sign Out</span>
                </Button>
              </div>
            </>
          ) : (
            /* Auth Actions - Only show when not authenticated */
            <div className="flex items-center gap-3">
              <Link to="/auth">
                <Button variant="ghost">Sign In</Button>
              </Link>
              <Link to="/auth">
                <Button variant="default">Get Started</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;