'use client';

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Play, Terminal, Loader2 } from "lucide-react";

const placeholderCode: { [key: string]: string } = {
  javascript: `// JavaScript: Find the factorial of a number
function factorial(n) {
  if (n === 0) {
    return 1;
  }
  return n * factorial(n - 1);
}

console.log(factorial(5));`,
  python: `# Python: Check if a number is prime
def is_prime(n):
    if n <= 1:
        return False
    for i in range(2, int(n**0.5) + 1):
        if n % i == 0:
            return False
    return True

print(is_prime(13))`,
  java: `// Java: Simple Hello World
class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, EngiPrep AI!"); 
    }
}`,
  cpp: `// C++: Program to add two numbers
#include <iostream>

int main() {
    int first_number = 10;
    int second_number = 20;
    int sum = first_number + second_number;
    std::cout << "Sum: " << sum;
    return 0;
}`,
};

const mockOutput: { [key: string]: string } = {
    javascript: '120',
    python: 'True',
    java: 'Hello, EngiPrep AI!',
    cpp: 'Sum: 30',
}

export default function CodingClient() {
    const [language, setLanguage] = useState('javascript');
    const [code, setCode] = useState(placeholderCode.javascript);
    const [output, setOutput] = useState('');
    const [isRunning, setIsRunning] = useState(false);

    const handleLanguageChange = (lang: string) => {
        setLanguage(lang);
        setCode(placeholderCode[lang]);
        setOutput('');
    };

    const handleRunCode = () => {
        setIsRunning(true);
        setOutput('');
        setTimeout(() => {
            setOutput(`> Executing ${language} code...\n\n${mockOutput[language]}`);
            setIsRunning(false);
        }, 1500);
    }

    return (
        <div className="grid md:grid-cols-2 gap-4 md:gap-8 p-4 sm:p-6 md:p-8 h-full">
            <Card className="flex flex-col">
                <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>Code Editor</CardTitle>
                    <Select value={language} onValueChange={handleLanguageChange}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Select Language" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="javascript">JavaScript</SelectItem>
                            <SelectItem value="python">Python</SelectItem>
                            <SelectItem value="java">Java</SelectItem>
                            <SelectItem value="cpp">C++</SelectItem>
                        </SelectContent>
                    </Select>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                    <Textarea
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        placeholder="Write your code here..."
                        className="flex-1 font-mono text-sm resize-none"
                    />
                    <Button onClick={handleRunCode} className="mt-4 w-full" disabled={isRunning}>
                        {isRunning ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Play className="mr-2 h-4 w-4" />}
                        Run Code
                    </Button>
                </CardContent>
            </Card>
            <Card className="flex flex-col">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Terminal className="h-6 w-6" />
                        Output
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                    <div className="bg-muted rounded-md p-4 h-full font-mono text-sm whitespace-pre-wrap">
                        {isRunning && <p className="text-muted-foreground">Running...</p>}
                        {output && <p>{output}</p>}
                        {!isRunning && !output && <p className="text-muted-foreground">Click "Run Code" to see the output here.</p>}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
