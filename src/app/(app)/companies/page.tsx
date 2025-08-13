import Image from "next/image";
import AppHeader from "@/components/layout/app-header";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const companies = [
  {
    name: "Innovate Inc.",
    logo: "https://placehold.co/100x100.png",
    hint: "logo tech",
    description: "A leading firm in cloud computing and AI solutions, actively hiring for SDE roles.",
    skills: ["Java", "Python", "AWS", "Machine Learning"],
  },
  {
    name: "CoreMechanics",
    logo: "https://placehold.co/100x100.png",
    hint: "logo gear",
    description: "Specializes in advanced robotics and automation for the manufacturing sector.",
    skills: ["AutoCAD", "SolidWorks", "PLC", "Robotics"],
  },
  {
    name: "Circuitron",
    logo: "https://placehold.co/100x100.png",
    hint: "logo circuit",
    description: "Pioneers in semiconductor design and embedded systems for IoT devices.",
    skills: ["VHDL", "Verilog", "C++", "Embedded C"],
  },
  {
    name: "BuildRight Corp.",
    logo: "https://placehold.co/100x100.png",
    hint: "logo building",
    description: "A major player in sustainable infrastructure and smart city projects.",
    skills: ["AutoCAD", "Staad.Pro", "Project Management"],
  },
  {
    name: "QuantumLeap",
    logo: "https://placehold.co/100x100.png",
    hint: "logo atom",
    description: "A research-focused company pushing the boundaries of quantum computing.",
    skills: ["Python", "Qiskit", "Quantum Mechanics", "Algorithms"],
  },
  {
    name: "DataWeave Analytics",
    logo: "https://placehold.co/100x100.png",
    hint: "logo chart",
    description: "Provides big data and business intelligence services to Fortune 500 companies.",
    skills: ["SQL", "Tableau", "Python", "Spark"],
  },
];

export default function CompaniesPage() {
  return (
    <div className="flex flex-col h-full">
      <AppHeader title="Company Insights" />
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
        <div className="max-w-5xl mx-auto">
          <p className="text-lg text-muted-foreground mb-8 text-center">
            Research companies, understand market trends, and identify the skills you need to succeed.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {companies.map((company) => (
              <Card key={company.name} className="hover:shadow-lg transition-shadow duration-300 flex flex-col bg-card/50 dark:bg-card/20 hover:bg-card/80 dark:hover:bg-card/40 border-primary/20 hover:border-primary/50">
                <CardHeader className="items-center text-center">
                  <Image
                    src={company.logo}
                    alt={`${company.name} logo`}
                    width={80}
                    height={80}
                    className="rounded-full mb-4 border-2 border-primary/20"
                    data-ai-hint={company.hint}
                  />
                  <CardTitle>{company.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <CardDescription className="text-center">{company.description}</CardDescription>
                </CardContent>
                <CardFooter className="flex-col items-start pt-4">
                  <p className="text-sm font-medium mb-2 text-foreground/80">Key Skills:</p>
                  <div className="flex flex-wrap gap-2">
                    {company.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className='font-normal'>{skill}</Badge>
                    ))}
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
