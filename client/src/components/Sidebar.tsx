import { Home, ShoppingBag, CreditCard, Cloud, RefreshCcw, Settings, LogOut, User } from "lucide-react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: Home, label: "Home", href: "/" },
  { icon: ShoppingBag, label: "Shop", href: "/shop" },
  { icon: CreditCard, label: "Orders", href: "/orders" },
  { icon: Cloud, label: "Saved", href: "/saved" },
  { icon: RefreshCcw, label: "History", href: "/history" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-20 border-r border-card-border bg-card/40 backdrop-blur-xl h-screen sticky top-0 flex flex-col items-center py-6 gap-8 z-50 flex-shrink-0">
      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 overflow-hidden">
        <img src="https://i.pravatar.cc/150?img=11" alt="User" className="w-full h-full object-cover" />
      </div>

      <nav className="flex flex-col gap-4 flex-1 mt-4">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <a className={cn(
                "w-12 h-12 flex items-center justify-center rounded-2xl transition-all duration-300",
                isActive 
                  ? "bg-primary/20 text-primary border border-primary/30 neon-shadow" 
                  : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
              )}>
                <item.icon className="w-5 h-5" />
              </a>
            </Link>
          );
        })}
      </nav>

      <div className="flex flex-col gap-4">
        <button className="w-12 h-12 flex items-center justify-center rounded-2xl text-muted-foreground hover:bg-white/5 hover:text-foreground transition-all">
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    </aside>
  );
}
