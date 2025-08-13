import AppHeader from "@/components/layout/app-header";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ClipboardPen, BrainCircuit, Users, Building } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

const tests = [
  {
    title: "Quantitative Aptitude",
    description: "Test your mathematical and problem-solving skills. Includes topics like algebra, geometry, and arithmetic.",
    difficulty: "Medium",
    icon: <BrainCircuit className="h-8 w-8 text-primary" />,
  },
  {
    title: "Logical Reasoning",
    description: "Assess your ability to think logically and solve puzzles. Covers patterns, analogies, and syllogisms.",
    difficulty: "Easy",
    icon: <BrainCircuit className="h-8 w-8 text-primary" />,
  },
  {
    title: "Technical MCQ (CSE)",
    description: "Aimed at Computer Science students, this test covers core subjects like OS, DBMS, and Networks.",
    difficulty: "Hard",
    icon: <ClipboardPen className="h-8 w-8 text-primary" />,
  },
  {
    title: "Behavioral & HR Round",
    description: "Prepare for common HR interview questions and situational judgment tests.",
    difficulty: "Medium",
    icon: <Users className="h-8 w-8 text-primary" />,
  },
  {
    title: "Company-Specific Mock Test",
    description: "Simulates the test patterns of top tech companies. A mix of aptitude and technical questions.",
    difficulty: "Hard",
    icon: <Building className="h-8 w-8 text-primary" />,
  },
  {
    title: "Verbal Ability",
    description: "Evaluate your grammar, vocabulary, and reading comprehension skills.",
    difficulty: "Easy",
    icon: <BrainCircuit className="h-8 w-8 text-primary" />,
  }
];

export default function MockTestsPage() {
  return (
    <div className="flex flex-col h-full">
      <AppHeader title="Mock Tests" />
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
        <div className="max-w-5xl mx-auto">
          <p className="text-lg text-muted-foreground mb-8 text-center">
            Sharpen your skills and get placement-ready with our dynamically scored mock tests.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tests.map((test) => (
              <Card key={test.title} className="hover:shadow-lg transition-shadow duration-300 flex flex-col">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    {test.icon}
                    <Badge variant={test.difficulty === 'Hard' ? 'destructive' : test.difficulty === 'Medium' ? 'secondary' : 'default'}>
                      {test.difficulty}
                    </Badge>
                  </div>
                  <CardTitle className="pt-2">{test.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between">
                  <CardDescription className="mb-4">{test.description}</CardDescription>
                  <Button asChild className="w-full bg-accent hover:bg-accent/90">
                    <Link href="#">Start Test</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
