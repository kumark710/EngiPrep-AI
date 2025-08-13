'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { handleGenerateRoadmap } from '@/app/actions/generate-roadmap';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Bot, Terminal, Loader2 } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending} className="w-full sm:w-auto">
            {pending ? (
                <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                </>
            ) : (
                'Generate Roadmap'
            )}
        </Button>
    );
}

export default function RoadmapForm() {
    const [state, formAction] = useFormState(handleGenerateRoadmap, { roadmap: null, error: null });
    const { toast } = useToast();
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        if (state.error) {
            toast({
                variant: 'destructive',
                title: 'Error',
                description: state.error,
            });
        }
    }, [state.error, toast]);
    
    return (
        <div className="max-w-4xl mx-auto">
            <Card className="mb-8">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Bot className="h-6 w-6" />
                        <span>Create Your Learning Path</span>
                    </CardTitle>
                    <CardDescription>
                        Enter your field of engineering to get a personalized study plan, complete with key topics, resources, and practice materials.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form ref={formRef} action={formAction} className="space-y-4">
                        <div>
                            <Label htmlFor="engineeringField" className="font-semibold">Engineering Field</Label>
                            <Input
                                id="engineeringField"
                                name="engineeringField"
                                placeholder="e.g., Computer Science, Mechanical, Electronics"
                                required
                                className="mt-1"
                            />
                        </div>
                        <SubmitButton />
                    </form>
                </CardContent>
            </Card>

            {state.roadmap && (
                <Card>
                    <CardHeader>
                        <CardTitle>Your Personalized Roadmap</CardTitle>
                        <CardDescription>Here is the AI-generated study plan for your engineering field.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="prose prose-blue dark:prose-invert max-w-none">
                            {state.roadmap.split('\n').map((line, index) => {
                                if (line.startsWith('### ')) {
                                    return <h3 key={index} className="text-lg font-semibold mt-4 mb-2">{line.substring(4)}</h3>;
                                }
                                if (line.startsWith('## ')) {
                                    return <h2 key={index} className="text-xl font-bold mt-6 mb-3 border-b pb-2">{line.substring(3)}</h2>;
                                }
                                if (line.startsWith('* ')) {
                                    return <li key={index} className="ml-5 list-disc">{line.substring(2)}</li>
                                }
                                return <p key={index}>{line}</p>;
                            })}
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
