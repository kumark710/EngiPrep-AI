
'use client';

import { useState, useRef, useEffect, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { handleChat } from '@/app/actions/chat';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Bot, Loader2, Send, User, Paperclip, X, Play, Square, Mic, MicOff } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';

type Message = {
    role: 'user' | 'model';
    content: string;
    image?: string;
    audio?: string;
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
        { role: 'model', content: "Hello! I'm EngiPrep AI. How can I help you with your engineering studies today? You can also upload an image or use your voice." },
    ]);
    const [state, formAction] = useActionState(handleChat, { reply: null, audio: null, error: null });
    const { toast } = useToast();
    const formRef = useRef<HTMLFormElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const scrollAreaRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [playingAudio, setPlayingAudio] = useState<string | null>(null);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isRecording, setIsRecording] = useState(false);
    const recognitionRef = useRef<any>(null);


    useEffect(() => {
        if (state.error) {
            toast({
                variant: 'destructive',
                title: 'Error',
                description: state.error,
            });
        } else if (state.reply) {
            const newMessage: Message = { role: 'model', content: state.reply };
            if (state.audio) {
                newMessage.audio = state.audio;
            }
            setMessages((prev) => [...prev, newMessage]);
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
    
    useEffect(() => {
        // @ts-ignore
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = true;
            recognitionRef.current.interimResults = true;
            recognitionRef.current.onresult = (event: any) => {
                let interimTranscript = '';
                let finalTranscript = '';
                for (let i = 0; i < event.results.length; i++) {
                    const transcript = event.results[i][0].transcript;
                    if (event.results[i].isFinal) {
                        finalTranscript += transcript + ' ';
                    } else {
                        interimTranscript += transcript;
                    }
                }
                if (inputRef.current) {
                    inputRef.current.value = finalTranscript + interimTranscript;
                }
            };
            recognitionRef.current.onerror = (event: any) => {
                console.error("Speech recognition error", event.error);
                toast({
                    variant: 'destructive',
                    title: 'Voice Error',
                    description: `An error occurred with voice recognition: ${event.error}`,
                });
                setIsRecording(false);
            };
        }
    }, [toast]);


    const handleFormSubmit = (formData: FormData) => {
        const message = formData.get('message') as string;
        if (!message.trim() && !imagePreview) return;

        setMessages((prev) => [...prev, { role: 'user', content: message, image: imagePreview ?? undefined }]);

        const historyForApi = messages.map(msg => ({
            role: msg.role,
            content: [{ text: msg.content }]
        }));

        const newFormData = new FormData();
        newFormData.append('message', message);
        newFormData.append('history', JSON.stringify(historyForApi));
        if (imagePreview) {
            newFormData.append('image', imagePreview);
        }

        formAction(newFormData);
        formRef.current?.reset();
        setImagePreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };
    
    const toggleRecording = () => {
        if (!recognitionRef.current) {
            toast({
                variant: 'destructive',
                title: 'Browser Not Supported',
                description: 'Your browser does not support voice recognition.',
            });
            return;
        }

        if (isRecording) {
            recognitionRef.current.stop();
            setIsRecording(false);
        } else {
            recognitionRef.current.start();
            setIsRecording(true);
        }
    };

    const togglePlay = (audioSrc: string) => {
        if (audioRef.current && playingAudio === audioSrc) {
            audioRef.current.pause();
            setPlayingAudio(null);
        } else {
            if (audioRef.current) {
                audioRef.current.pause();
            }
            const newAudio = new Audio(audioSrc);
            audioRef.current = newAudio;
            newAudio.play();
            setPlayingAudio(audioSrc);
            newAudio.onended = () => {
                setPlayingAudio(null);
            };
        }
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
                                        {message.image && (
                                            <Image src={message.image} alt="User upload" width={200} height={200} className="rounded-md my-2" />
                                        )}
                                        {message.content && <p className='my-0'>{message.content}</p>}
                                        {message.role === 'model' && message.audio && (
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="mt-2 h-8 w-8"
                                                onClick={() => togglePlay(message.audio!)}
                                            >
                                                {playingAudio === message.audio ? <Square className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                                            </Button>
                                        )}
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
                        <div className="flex-1 relative">
                            <Input
                                ref={inputRef}
                                name="message"
                                placeholder="Type your message, upload an image, or use your voice..."
                                autoComplete="off"
                                disabled={useFormStatus().pending}
                                className="pr-24"
                            />
                             <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center">
                                <Button
                                    type="button"
                                    size="icon"
                                    variant="ghost"
                                    className="h-8 w-8"
                                    onClick={() => fileInputRef.current?.click()}
                                    disabled={useFormStatus().pending}
                                >
                                    <Paperclip className="h-5 w-5" />
                                    <span className="sr-only">Attach file</span>
                                </Button>
                                <Button
                                    type="button"
                                    size="icon"
                                    variant={isRecording ? 'destructive' : 'ghost'}
                                    className="h-8 w-8"
                                    onClick={toggleRecording}
                                    disabled={useFormStatus().pending}
                                >
                                    {isRecording ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                                    <span className="sr-only">{isRecording ? 'Stop recording' : 'Start recording'}</span>
                                </Button>
                            </div>
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                className="hidden"
                                accept="image/*"
                            />
                        </div>
                        <SubmitButton />
                    </form>
                </CardFooter>
                 {imagePreview && (
                    <div className="p-4 border-t relative">
                        <p className="text-sm text-muted-foreground mb-2">Image Preview:</p>
                        <Image src={imagePreview} alt="Preview" width={80} height={80} className="rounded-md" />
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="absolute top-2 right-2 h-6 w-6"
                            onClick={() => {
                                setImagePreview(null);
                                if (fileInputRef.current) fileInputRef.current.value = '';
                            }}
                        >
                            <X className="h-4 w-4" />
                            <span className="sr-only">Remove image</span>
                        </Button>
                    </div>
                )}
            </Card>
        </div>
    );
}
