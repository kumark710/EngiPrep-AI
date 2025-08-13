'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BotMessageSquare, BookOpen, ClipboardCheck, Building2, CodeXml, LayoutDashboard, Rocket, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/roadmap', label: 'AI Roadmap', icon: BotMessageSquare },
  { href: '/chatbot', label: 'Chatbot', icon: MessageCircle },
  { href: '/resources', label: 'Study Resources', icon: BookOpen },
  { href: '/mock-tests', label: 'Mock Tests', icon: ClipboardCheck },
  { href: '/companies', label: 'Company Insights', icon: Building2 },
  { href: '/coding', label: 'Coding Platform', icon: CodeXml },
];

type AppSidebarProps = {
    isMobile?: boolean;
}

export default function AppSidebar({ isMobile = false }: AppSidebarProps) {
  const pathname = usePathname();

  const desktopContent = (
    <aside className="fixed inset-y-0 left-0 z-10 hidden w-16 flex-col border-r bg-card sm:flex">
        <nav className="flex flex-col items-center gap-4 px-2 sm:py-5">
        <Link
            href="/dashboard"
            className="group flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:h-8 md:w-8 md:text-base mb-4"
        >
            <Rocket className="h-5 w-5 transition-all group-hover:scale-110" />
            <span className="sr-only">EngiPrep AI</span>
        </Link>
        <TooltipProvider delayDuration={0}>
            {navItems.map((item) => (
            <Tooltip key={item.href}>
                <TooltipTrigger asChild>
                <Link
                    href={item.href}
                    className={cn(
                    'flex h-9 w-9 items-center justify-center rounded-lg transition-colors hover:text-foreground md:h-8 md:w-8',
                    pathname.startsWith(item.href)
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground'
                    )}
                >
                    <item.icon className="h-5 w-5" />
                    <span className="sr-only">{item.label}</span>
                </Link>
                </TooltipTrigger>
                <TooltipContent side="right" className="bg-card text-foreground border-border">{item.label}</TooltipContent>
            </Tooltip>
            ))}
        </TooltipProvider>
        </nav>
    </aside>
  );

  const mobileContent = (
        <div className="flex flex-col h-full">
            <nav className="grid gap-2 text-lg font-medium p-4">
                <Link
                    href="/dashboard"
                    className="group flex items-center gap-4 px-2.5 text-foreground mb-4"
                >
                    <div className="h-10 w-10 shrink-0 items-center justify-center flex rounded-full bg-primary text-lg font-semibold text-primary-foreground">
                        <Rocket className="h-6 w-6 transition-all group-hover:scale-110" />
                    </div>
                    <span className='font-headline text-xl'>EngiPrep AI</span>
                </Link>
                {navItems.map((item) => (
                    <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                        'flex items-center gap-4 px-3 py-2 rounded-lg transition-colors hover:bg-muted',
                        pathname.startsWith(item.href)
                        ? 'bg-muted text-foreground font-semibold'
                        : 'text-muted-foreground'
                    )}
                    >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                    </Link>
                ))}
            </nav>
        </div>
    );

  if (isMobile) {
    return mobileContent;
  }

  return desktopContent;
}
