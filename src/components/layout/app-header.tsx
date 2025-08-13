import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { PanelLeft } from "lucide-react"
import AppSidebar from "./app-sidebar"
import { ThemeSwitcher } from "../theme-switcher"

type AppHeaderProps = {
    title: string;
};

export default function AppHeader({ title }: AppHeaderProps) {
    return (
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/95 backdrop-blur-sm px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
            <Sheet>
                <SheetTrigger asChild>
                    <Button size="icon" variant="outline" className="sm:hidden">
                        <PanelLeft className="h-5 w-5" />
                        <span className="sr-only">Toggle Menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="left" className="sm:max-w-xs p-0 bg-card">
                    <AppSidebar isMobile={true} />
                </SheetContent>
            </Sheet>
            <h1 className="text-xl sm:text-2xl font-semibold text-foreground font-headline flex-1">{title}</h1>
            <ThemeSwitcher />
        </header>
    )
}
