import AppHeader from "@/components/layout/app-header";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookCopy } from "lucide-react";
import Link from "next/link";

const resources = [
  {
    title: "Data Structures & Algorithms",
    description: "Master the fundamental concepts of data structures and algorithms, crucial for technical interviews.",
    tags: ["CSE", "IT"],
  },
  {
    title: "Thermodynamics",
    description: "Explore the principles of heat, work, and energy transfer. Essential for Mechanical and Chemical Engineering.",
    tags: ["Mechanical", "Chemical"],
  },
  {
    title: "Digital Logic Design",
    description: "Understand the building blocks of modern computers and digital systems.",
    tags: ["Electronics", "CSE"],
  },
  {
    title: "Strength of Materials",
    description: "Analyze stress and strain in materials, a core subject for Civil and Mechanical engineers.",
    tags: ["Civil", "Mechanical"],
  },
  {
    title: "Operating Systems",
    description: "Learn about process management, memory management, and file systems.",
    tags: ["CSE", "IT"],
  },
  {
    title: "Network Theory",
    description: "Dive into the analysis of electric circuits and signals. Foundational for Electrical and Electronics Engineering.",
    tags: ["Electrical", "Electronics"],
  }
];

export default function ResourcesPage() {
  return (
    <div className="flex flex-col h-full">
      <AppHeader title="Study Resources" />
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
        <div className="max-w-5xl mx-auto">
          <p className="text-lg text-muted-foreground mb-8 text-center">
            A curated collection of exam notes and study materials for various engineering subjects.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map((resource) => (
              <Card key={resource.title} className="hover:shadow-lg transition-shadow duration-300 flex flex-col">
                <CardHeader>
                  <CardTitle className="flex items-start gap-2">
                    <BookCopy className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                    <span>{resource.title}</span>
                  </CardTitle>
                  <CardDescription>{resource.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-end">
                  <Button asChild>
                    <Link href="#">
                      View Notes <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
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
