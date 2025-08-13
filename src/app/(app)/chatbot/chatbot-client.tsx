'use client';

import { useState, useRef, useEffect, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { handleChat } from '@/app/actions/chat';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bot, Loader2, Send, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

type Message = {
    role: 'user' | 'model';
    content: string;
};

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" size="icon" disabled={pending}>
            {pending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
            <span className="sr-only">Send</span>
        </Button>
    );
}

export default function ChatbotClient() {
    const [messages, setMessages] = useState<Message[]>([
        { role: 'model', content: "Hello! I'm EngiPrep AI. How can I help you with your engineering studies today?" },
    ]);
    const [state, formAction] = useActionState(handleChat, { reply: null, error: null });
    const { toast } = useToast();
    const formRef = useRef<HTMLFormElement>(null);
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (state.error) {
            toast({
                variant: 'destructive',
                title: 'Error',
                description: state.error,
            });
        } else if (state.reply) {
            setMessages((prev) => [...prev, { role: 'model', content: state.reply! }]);
        }
    }, [state, toast]);

    useEffect(() => {
        if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTo({
                top: scrollAreaRef.current.scrollHeight,
                behavior: 'smooth',
            });
        }
    }, [messages]);

    const handleFormSubmit = (formData: FormData) => {
        const message = formData.get('message') as string;
        if (!message.trim()) return;

        setMessages((prev) => [...prev, { role: 'user', content: message }]);
        
        const historyForApi = messages.map(msg => ({
            role: msg.role,
            content: [{ text: msg.content }]
        }));

        const newFormData = new FormData();
        newFormData.append('message', message);
        newFormData.append('history', JSON.stringify(historyForApi));

        formAction(newFormData);
        formRef.current?.reset();
    };


    return (
        <div className="flex justify-center items-start p-4 sm:p-6 md:p-8 h-full">
            <Card className="w-full max-w-3xl h-[calc(100vh-120px)] flex flex-col shadow-lg">
                <CardHeader>
                    <CardTitle className="flex items-center gap-3 font-headline">
                        <Bot className="h-8 w-8 text-primary" />
                        <span>AI Chat Assistant</span>
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 overflow-hidden">
                    <ScrollArea className="h-full pr-4" ref={scrollAreaRef}>
                        <div className="space-y-6">
                            {messages.map((message, index) => (
                                <div
                                    key={index}
                                    className={cn(
                                        'flex items-start gap-3',
                                        message.role === 'user' ? 'justify-end' : 'justify-start'
                                    )}
                                >
                                    {message.role === 'model' && (
                                        <Avatar className="h-8 w-8 border">
                                            <AvatarFallback className='bg-primary text-primary-foreground'><Bot className="h-5 w-5" /></AvatarFallback>
                                        </Avatar>
                                    )}
                                    <div
                                        className={cn(
                                            'rounded-lg px-4 py-3 max-w-md prose prose-sm dark:prose-invert',
                                            message.role === 'user'
                                                ? 'bg-primary text-primary-foreground'
                                                : 'bg-muted'
                                        )}
                                    >
                                        <p className='my-0'>{message.content}</p>
                                    </div>
                                    {message.role === 'user' && (
                                        <Avatar className="h-8 w-8 border">
                                           <AvatarFallback className='bg-muted-foreground text-background'><User className="h-5 w-5" /></AvatarFallback>
                                        </Avatar>
                                    )}
                                </div>
                            ))}
                             {useFormStatus().pending && (
                                <div className="flex items-start gap-3 justify-start">
                                    <Avatar className="h-8 w-8 border">
                                        <AvatarFallback className='bg-primary text-primary-foreground'><Bot className="h-5 w-5" /></AvatarFallback>
                                    </Avatar>
                                    <div className="rounded-lg px-4 py-3 max-w-md bg-muted flex items-center">
                                       <Loader2 className="h-5 w-5 text-muted-foreground animate-spin" />
                                    </div>
                                </div>
                            )}
                        </div>
                    </ScrollArea>
                </CardContent>
                <CardFooter className="pt-4 border-t">
                    <form ref={formRef} action={handleFormSubmit} className="flex w-full items-center gap-3">
                        <Input
                            name="message"
                            placeholder="Type your message..."
                            autoComplete="off"
                            disabled={useFormStatus().pending}
                        />
                        <SubmitButton />
                    </form>
                </CardFooter>
            </Card>
        </div>
    );
}
