import AppHeader from "@/components/layout/app-header";
import ChatbotClient from "./chatbot-client";

export default function ChatbotPage() {
    return (
        <div className="flex flex-col h-screen">
            <AppHeader title="Chatbot" />
            <div className="flex-1 overflow-y-auto">
                <ChatbotClient />
            </div>
        </div>
    );
}
