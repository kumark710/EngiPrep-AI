import AppHeader from "@/components/layout/app-header";
import RoadmapForm from "./roadmap-form";

export default function RoadmapPage() {
    return (
        <div className="flex flex-col h-full">
            <AppHeader title="AI Roadmap Generator" />
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
                <RoadmapForm />
            </div>
        </div>
    );
}
