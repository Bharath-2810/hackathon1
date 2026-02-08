import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { 
  GraduationCap, 
  ArrowLeft, 
  ChevronRight,
  CheckCircle2,
  XCircle
} from "lucide-react";

type DomainType = 'web_development' | 'data_science' | 'ai_ml' | 'cybersecurity' | 'cloud_computing';

interface Question {
  id: string;
  question: string;
  options: string[];
  correct_option: number;
}

// Sample questions for each domain (in real app, these would come from the database)
const sampleQuestions: Record<DomainType, Question[]> = {
  web_development: [
    { id: "1", question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyperlink Text Management Language", "Home Tool Markup Language"], correct_option: 0 },
    { id: "2", question: "Which CSS property is used to change text color?", options: ["text-style", "font-color", "color", "text-color"], correct_option: 2 },
    { id: "3", question: "What is the correct way to declare a JavaScript variable?", options: ["variable x = 5", "let x = 5", "v x = 5", "declare x = 5"], correct_option: 1 },
    { id: "4", question: "Which React hook is used for state management?", options: ["useEffect", "useState", "useContext", "useReducer"], correct_option: 1 },
    { id: "5", question: "What is REST in web development?", options: ["A sleeping state", "Representational State Transfer", "Reactive State Technology", "Remote Server Testing"], correct_option: 1 },
  ],
  data_science: [
    { id: "1", question: "What is the primary purpose of data cleaning?", options: ["Make data pretty", "Remove errors and inconsistencies", "Add more data", "Compress data"], correct_option: 1 },
    { id: "2", question: "Which library is commonly used for data manipulation in Python?", options: ["NumPy only", "Pandas", "TensorFlow", "Django"], correct_option: 1 },
    { id: "3", question: "What does SQL stand for?", options: ["Simple Query Language", "Structured Query Language", "Standard Question Language", "System Query Logic"], correct_option: 1 },
    { id: "4", question: "What is a correlation coefficient?", options: ["A measure of causation", "A measure of linear relationship strength", "A type of average", "A counting method"], correct_option: 1 },
    { id: "5", question: "What type of chart is best for showing trends over time?", options: ["Pie chart", "Bar chart", "Line chart", "Scatter plot"], correct_option: 2 },
  ],
  ai_ml: [
    { id: "1", question: "What is supervised learning?", options: ["Learning without data", "Learning with labeled data", "Learning without guidance", "Self-learning systems"], correct_option: 1 },
    { id: "2", question: "What is a neural network inspired by?", options: ["Computer circuits", "Human brain", "Internet networks", "Telephone systems"], correct_option: 1 },
    { id: "3", question: "What is overfitting?", options: ["Model fits training data too well", "Model is too simple", "Model is too fast", "Model uses too little data"], correct_option: 0 },
    { id: "4", question: "What is the purpose of the activation function?", options: ["To slow down learning", "To introduce non-linearity", "To reduce data", "To store weights"], correct_option: 1 },
    { id: "5", question: "What does NLP stand for?", options: ["New Learning Process", "Natural Language Processing", "Neural Logic Programming", "Network Layer Protocol"], correct_option: 1 },
  ],
  cybersecurity: [
    { id: "1", question: "What is phishing?", options: ["A type of fishing", "A fraudulent attempt to obtain sensitive info", "A network protocol", "A programming language"], correct_option: 1 },
    { id: "2", question: "What does a firewall do?", options: ["Burns data", "Monitors and filters network traffic", "Creates fire barriers", "Heats servers"], correct_option: 1 },
    { id: "3", question: "What is encryption?", options: ["Deleting data", "Converting data into code", "Backing up data", "Printing data"], correct_option: 1 },
    { id: "4", question: "What is a DDoS attack?", options: ["Data Download Service", "Distributed Denial of Service", "Dynamic Data Operation", "Direct Data Output System"], correct_option: 1 },
    { id: "5", question: "What is two-factor authentication?", options: ["Using two passwords", "Using two devices", "Using two verification methods", "Using two usernames"], correct_option: 2 },
  ],
  cloud_computing: [
    { id: "1", question: "What is IaaS?", options: ["Internet as a Service", "Infrastructure as a Service", "Integration as a Service", "Information as a Service"], correct_option: 1 },
    { id: "2", question: "What is containerization?", options: ["Shipping boxes", "Packaging apps with dependencies", "Data storage", "Network routing"], correct_option: 1 },
    { id: "3", question: "What is Kubernetes used for?", options: ["Data analysis", "Container orchestration", "Web design", "Email management"], correct_option: 1 },
    { id: "4", question: "What does scalability mean in cloud?", options: ["Fixed resources", "Ability to grow or shrink resources", "Data encryption", "Network speed"], correct_option: 1 },
    { id: "5", question: "What is a CDN?", options: ["Cloud Data Node", "Content Delivery Network", "Central Data Network", "Compute Distribution Node"], correct_option: 1 },
  ],
};

export default function Assessment() {
  const { domain } = useParams<{ domain: DomainType }>();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const questions = domain ? sampleQuestions[domain] : [];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleSelectOption = (index: number) => {
    setSelectedOption(index);
  };

  const handleNext = () => {
    if (selectedOption === null) return;

    const newAnswers = [...answers, selectedOption];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
    } else {
      submitAssessment(newAnswers);
    }
  };

  const submitAssessment = async (finalAnswers: number[]) => {
    if (!user || !domain) return;
    
    setIsSubmitting(true);
    
    const score = finalAnswers.reduce((acc, answer, index) => {
      return acc + (answer === questions[index].correct_option ? 1 : 0);
    }, 0);

    try {
      const { error } = await supabase.from("user_assessments").insert({
        user_id: user.id,
        domain: domain,
        score: score,
        total_questions: questions.length,
        is_initial: true,
        passed: score >= 3,
      });

      if (error) throw error;
      
      setShowResults(true);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to save assessment",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getScore = () => {
    return answers.reduce((acc, answer, index) => {
      return acc + (answer === questions[index].correct_option ? 1 : 0);
    }, 0);
  };

  if (!domain || !questions.length) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Invalid domain</p>
      </div>
    );
  }

  if (showResults) {
    const score = getScore();
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <div className="min-h-screen bg-background">
        <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex items-center justify-center">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-accent-foreground" />
              </div>
              <span className="font-display font-bold">SkillForge</span>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto text-center animate-scale-in">
            <div className={`w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center ${
              percentage >= 60 ? "bg-success/10" : "bg-warning/10"
            }`}>
              {percentage >= 60 ? (
                <CheckCircle2 className="w-12 h-12 text-success" />
              ) : (
                <XCircle className="w-12 h-12 text-warning" />
              )}
            </div>

            <h1 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Skill Comparison Complete
            </h1>
            
            <p className="text-muted-foreground mb-8">
              Based on your answers, we've identified your current skill level and prepared a personalized learning path.
            </p>

            <Card className="mb-8">
              <CardContent className="p-8">
                <div className="text-5xl font-display font-bold mb-2">{percentage}%</div>
                <div className="text-muted-foreground mb-6">
                  You answered {score} out of {questions.length} questions correctly
                </div>
                
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-4 rounded-lg bg-secondary">
                    <div className="text-2xl font-bold text-destructive">
                      {questions.length - score}
                    </div>
                    <div className="text-xs text-muted-foreground">Skills to Learn</div>
                  </div>
                  <div className="p-4 rounded-lg bg-secondary">
                    <div className="text-2xl font-bold text-warning">
                      {Math.floor((questions.length - score) / 2)}
                    </div>
                    <div className="text-xs text-muted-foreground">To Improve</div>
                  </div>
                  <div className="p-4 rounded-lg bg-secondary">
                    <div className="text-2xl font-bold text-success">{score}</div>
                    <div className="text-xs text-muted-foreground">Mastered</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button
              variant="cta"
              size="xl"
              onClick={() => navigate(`/learning-path/${domain}`)}
              className="group"
            >
              Generate Learning Path
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </main>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Button variant="ghost" size="sm" onClick={() => navigate("/domains")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-accent-foreground" />
            </div>
            <span className="font-display font-bold">SkillForge</span>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span className="text-sm font-medium">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <Card className="animate-scale-in">
            <CardHeader>
              <CardTitle className="text-xl font-display">{question.question}</CardTitle>
              <CardDescription>Select the best answer</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                    selectedOption === index
                      ? "border-accent bg-accent/5"
                      : "border-border hover:border-accent/50"
                  }`}
                  onClick={() => handleSelectOption(index)}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      selectedOption === index ? "border-accent bg-accent" : "border-muted-foreground"
                    }`}>
                      {selectedOption === index && (
                        <div className="w-2 h-2 rounded-full bg-accent-foreground" />
                      )}
                    </div>
                    <span>{option}</span>
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>

          <div className="flex justify-end mt-8">
            <Button
              variant="cta"
              size="lg"
              disabled={selectedOption === null || isSubmitting}
              onClick={handleNext}
            >
              {isSubmitting ? "Submitting..." : currentQuestion < questions.length - 1 ? "Next Question" : "Submit Assessment"}
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
