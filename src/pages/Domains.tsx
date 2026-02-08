import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { 
  GraduationCap, 
  Code, 
  Database, 
  Brain, 
  Shield, 
  Cloud,
  ArrowLeft,
  ChevronRight,
  Check
} from "lucide-react";

type DomainType = 'web_development' | 'data_science' | 'ai_ml' | 'cybersecurity' | 'cloud_computing';

interface Domain {
  id: DomainType;
  title: string;
  description: string;
  icon: React.ElementType;
  skills: string[];
  color: string;
}

const domains: Domain[] = [
  {
    id: "web_development",
    title: "Web Development",
    description: "Build modern, responsive web applications using the latest technologies and frameworks.",
    icon: Code,
    skills: ["HTML/CSS", "JavaScript", "React", "Node.js", "APIs"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "data_science",
    title: "Data Science",
    description: "Analyze complex datasets and derive actionable insights using statistical methods.",
    icon: Database,
    skills: ["Python", "Statistics", "SQL", "Pandas", "Visualization"],
    color: "from-green-500 to-emerald-500",
  },
  {
    id: "ai_ml",
    title: "AI & Machine Learning",
    description: "Design and implement intelligent systems that learn and adapt from data.",
    icon: Brain,
    skills: ["Python", "TensorFlow", "Neural Networks", "NLP", "Computer Vision"],
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    description: "Protect systems and networks from digital threats and vulnerabilities.",
    icon: Shield,
    skills: ["Network Security", "Ethical Hacking", "Cryptography", "SIEM", "Compliance"],
    color: "from-red-500 to-orange-500",
  },
  {
    id: "cloud_computing",
    title: "Cloud Computing",
    description: "Design, deploy, and manage scalable cloud infrastructure and services.",
    icon: Cloud,
    skills: ["AWS", "Azure", "Docker", "Kubernetes", "DevOps"],
    color: "from-indigo-500 to-blue-500",
  },
];

export default function Domains() {
  const [selectedDomain, setSelectedDomain] = useState<DomainType | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleContinue = async () => {
    if (!selectedDomain || !user) return;

    setIsLoading(true);
    try {
      const { error } = await supabase
        .from("profiles")
        .update({ selected_domain: selectedDomain })
        .eq("user_id", user.id);

      if (error) throw error;

      navigate(`/assessment/${selectedDomain}`);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to save domain selection",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => navigate("/")}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-accent-foreground" />
            </div>
            <span className="font-display font-bold">SkillForge</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-slide-up">
            <h1 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Choose Your Learning Path
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Select the tech domain you want to master. Each path includes comprehensive assessments, 
              curated video courses, and industry certifications.
            </p>
          </div>

          <div className="grid gap-4 mb-8">
            {domains.map((domain, i) => (
              <Card
                key={domain.id}
                className={`cursor-pointer transition-all duration-200 hover:shadow-lg animate-slide-up ${
                  selectedDomain === domain.id 
                    ? "ring-2 ring-accent shadow-lg" 
                    : "hover:border-accent/50"
                }`}
                style={{ animationDelay: `${i * 100}ms` }}
                onClick={() => setSelectedDomain(domain.id)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${domain.color} flex items-center justify-center flex-shrink-0`}>
                      <domain.icon className="w-7 h-7 text-white" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <CardTitle className="text-lg font-display">{domain.title}</CardTitle>
                        {selectedDomain === domain.id && (
                          <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center">
                            <Check className="w-4 h-4 text-accent-foreground" />
                          </div>
                        )}
                      </div>
                      <CardDescription className="mb-3">{domain.description}</CardDescription>
                      <div className="flex flex-wrap gap-2">
                        {domain.skills.map((skill) => (
                          <span 
                            key={skill} 
                            className="px-2 py-1 text-xs rounded-md bg-secondary text-secondary-foreground"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center">
            <Button
              variant="cta"
              size="xl"
              disabled={!selectedDomain || isLoading}
              onClick={handleContinue}
              className="group"
            >
              {isLoading ? "Saving..." : "Continue to Assessment"}
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
