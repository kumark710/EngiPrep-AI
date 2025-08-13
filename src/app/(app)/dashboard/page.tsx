import { ArrowRight, BotMessageSquare, BookOpen, ClipboardCheck, Building2, CodeXml } from 'lucide-react';
import Link from 'next/link';
import AppHeader from '@/components/layout/app-header';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const features = [
  {
    title: 'AI Roadmap Generator',
    description: 'Get a personalized study plan based on your engineering field.',
    icon: <BotMessageSquare className="h-8 w-8 text-primary" />,
    href: '/roadmap',
  },
  {
    title: 'Study Resources',
    description: 'Access curated notes and materials for your subjects.',
    icon: <BookOpen className="h-8 w-8 text-primary" />,
    href: '/resources',
  },
  {
    title: 'Mock Tests',
    description: 'Practice with mock placement tests to sharpen your skills.',
    icon: <ClipboardCheck className="h-8 w-8 text-primary" />,
    href: '/mock-tests',
  },
  {
    title: 'Company Insights',
    description: 'Explore companies, market trends, and required skillsets.',
    icon: <Building2 className="h-8 w-8 text-primary" />,
    href: '/companies',
  },
  {
    title: 'Coding Platform',
    description: 'Practice coding problems in a dedicated environment.',
    icon: <CodeXml className="h-8 w-8 text-primary" />,
    href: '/coding',
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col h-full">
      <AppHeader title="Dashboard" />
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4 font-headline">
            Welcome to <span className='text-primary'>EngiPrep AI</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Your all-in-one platform for acing placements, internships, and engineering exams.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
             <Card key={feature.title} className="bg-card/50 dark:bg-card/20 hover:bg-card/80 dark:hover:bg-card/40 hover:shadow-lg transition-all duration-300 flex flex-col group border-primary/20 hover:border-primary/50">
              <CardHeader className="flex flex-row items-center gap-4 pb-4">
                <div className='p-3 bg-primary/10 rounded-full'>
                  {feature.icon}
                </div>
                <CardTitle className="text-xl font-semibold">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between">
                <CardDescription className="mb-4">{feature.description}</CardDescription>
                <Button asChild variant="ghost" className="justify-start p-0 h-auto text-primary hover:text-primary/90 font-semibold">
                  <Link href={feature.href}>
                    Explore Now <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
