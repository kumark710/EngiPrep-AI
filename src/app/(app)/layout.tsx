import AppSidebar from '@/components/layout/app-sidebar';

export default function AppLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-background">
            <AppSidebar />
            <main className="flex-1 pl-16 bg-muted/30">
                {children}
            </main>
        </div>
    );
}
