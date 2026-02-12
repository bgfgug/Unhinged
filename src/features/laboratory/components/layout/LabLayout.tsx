import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, ClipboardList, TestTubes, FlaskConical, FileText, Settings, Menu, RotateCcw, UserCog } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';
import { ScrollArea } from '@/shared/components/ui/scroll-area';
import { Separator } from '@/shared/components/ui/separator';
import { usePreferencesStore } from '@/features/laboratory/store/preferencesStore';
import { useAuth, type UserRole } from '@/shared/lib/auth';
import { cn } from '@/shared/lib/utils';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/components/ui/select';
import { resetDb } from '@/mocks/data/database';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

const navItems = [
  { to: '/lab', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/lab/orders', icon: ClipboardList, label: 'Orders' },
  { to: '/lab/samples', icon: TestTubes, label: 'Samples' },
  { to: '/lab/results', icon: FlaskConical, label: 'Results' },
  { to: '/lab/reports', icon: FileText, label: 'Reports' },
  { to: '/lab/tests', icon: Settings, label: 'Test Catalog' },
];

export function LabLayout() {
  const { sidebarCollapsed, toggleSidebar } = usePreferencesStore();
  const { user, switchRole } = useAuth();
  const qc = useQueryClient();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleReset = () => {
    resetDb();
    qc.invalidateQueries();
    toast.success('Mock data reset successfully!');
  };

  const sidebar = (
    <div className={cn(
      'flex h-full flex-col border-r bg-white transition-all duration-300',
      sidebarCollapsed ? 'w-16' : 'w-64'
    )}>
      {/* Logo */}
      <div className="flex h-16 items-center justify-between border-b px-4">
        {!sidebarCollapsed && (
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <FlaskConical className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-bold text-foreground">LIS</span>
          </div>
        )}
        <Button variant="ghost" size="icon" onClick={toggleSidebar} className="hidden lg:flex">
          <Menu className="h-4 w-4" />
        </Button>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 py-2">
        <nav className="space-y-1 px-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) => cn(
                'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                sidebarCollapsed && 'justify-center px-2'
              )}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {!sidebarCollapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>
      </ScrollArea>

      {/* Footer controls */}
      <div className="border-t p-3 space-y-2">
        {!sidebarCollapsed && (
          <>
            {/* Role Switcher */}
            <div className="space-y-1">
              <label className="flex items-center gap-1 text-xs text-muted-foreground">
                <UserCog className="h-3 w-3" /> Role
              </label>
              <Select
                value={user?.roles[0] || 'admin'}
                onValueChange={(v) => switchRole(v as UserRole)}
              >
                <SelectTrigger className="h-8 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="reception">Reception</SelectItem>
                  <SelectItem value="technician">Technician</SelectItem>
                  <SelectItem value="pathologist">Pathologist</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Separator />
            {/* Reset Mock Data */}
            <Button variant="outline" size="sm" className="w-full text-xs" onClick={handleReset}>
              <RotateCcw className="mr-2 h-3 w-3" /> Reset Mock Data
            </Button>
          </>
        )}
        {sidebarCollapsed && (
          <Button variant="outline" size="icon" className="w-full" onClick={handleReset} title="Reset Mock Data">
            <RotateCcw className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-muted/40">
      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <div className="fixed left-0 top-0 z-50 h-full w-64">{sidebar}</div>
        </div>
      )}

      {/* Desktop sidebar */}
      <div className="hidden lg:block">{sidebar}</div>

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top bar (mobile) */}
        <div className="flex h-14 items-center gap-4 border-b bg-white px-4 lg:hidden">
          <Button variant="ghost" size="icon" onClick={() => setMobileOpen(true)}>
            <Menu className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2">
            <FlaskConical className="h-5 w-5 text-primary" />
            <span className="font-bold">LIS</span>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
