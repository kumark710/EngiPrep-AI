import AppHeader from "@/components/layout/app-header";
import CodingClient from "./coding-client";

export default function CodingPage() {
    return (
        <div className="flex flex-col h-screen">
            <AppHeader title="Coding Platform" />
            <div className="flex-1 overflow-y-auto">
                <CodingClient />
            </div>
        </div>
    );
}
