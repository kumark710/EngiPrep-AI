
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Rocket } from 'lucide-react';

const engineeringFields = [
    'Computer Science',
    'Mechanical Engineering',
    'Electronics Engineering',
    'Civil Engineering',
    'Chemical Engineering',
    'Electrical Engineering',
];

export default function WelcomePage() {
    const [selectedField, setSelectedField] = useState<string>('');
    const router = useRouter();

    const handleContinue = () => {
        if (selectedField) {
            // Set a cookie that the middleware can read
            document.cookie = `engineeringField=${selectedField}; path=/; max-age=60*60*24*365`;
            router.push('/dashboard');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-background p-4">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <div className="mx-auto bg-primary text-primary-foreground rounded-full h-16 w-16 flex items-center justify-center mb-4">
                        <Rocket className="h-8 w-8" />
                    </div>
                    <CardTitle className="text-2xl font-bold">Welcome to EngiPrep AI</CardTitle>
                    <CardDescription>
                        To get started, please select your field of engineering. This will help us personalize your learning experience.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <Select onValueChange={setSelectedField} value={selectedField}>
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Select your branch..." />
                            </SelectTrigger>
                            <SelectContent>
                                {engineeringFields.map((field) => (
                                    <SelectItem key={field} value={field}>
                                        {field}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <Button
                            onClick={handleContinue}
                            disabled={!selectedField}
                            className="w-full"
                        >
                            Continue
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
