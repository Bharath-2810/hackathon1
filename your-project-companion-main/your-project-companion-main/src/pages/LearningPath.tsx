import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  GraduationCap,
  ArrowLeft,
  Play,
  Clock,
  CheckCircle2,
  Lock,
  ChevronRight
} from "lucide-react";

type DomainType = 'web_development' | 'data_science' | 'ai_ml' | 'cybersecurity' | 'cloud_computing';

interface Skill {
  id: string;
  name: string;
  description: string;
  videos: Video[];
  isCompleted: boolean;
  isLocked: boolean;
}

interface Video {
  id: string;
  title: string;
  duration: number;
  youtubeUrl: string;
  isCompleted: boolean;
  watchedMinutes: number;
}

// Sample learning path data (in real app, this comes from database)
const learningPaths: Record<DomainType, Skill[]> = {
  web_development: [
    {
      id: "1",
      name: "HTML & CSS Fundamentals",
      description: "Learn the building blocks of web pages",
      isCompleted: false,
      isLocked: false,
      videos: [
        { id: "v1", title: "Introduction to HTML", duration: 60, youtubeUrl: "https://www.youtube.com/watch?v=qz0aGYrrlhU", isCompleted: false, watchedMinutes: 0 },
        { id: "v2", title: "HTML Elements & Tags", duration: 60, youtubeUrl: "https://www.youtube.com/watch?v=qz0aGYrrlhU", isCompleted: false, watchedMinutes: 0 },
        { id: "v3", title: "CSS Basics", duration: 60, youtubeUrl: "https://www.youtube.com/watch?v=1PnVor36_40", isCompleted: false, watchedMinutes: 0 },
        { id: "v4", title: "CSS Layouts & Flexbox", duration: 60, youtubeUrl: "https://www.youtube.com/watch?v=1PnVor36_40", isCompleted: false, watchedMinutes: 0 },
        { id: "v5", title: "Responsive Design", duration: 60, youtubeUrl: "https://www.youtube.com/watch?v=srvUrASNj0s", isCompleted: false, watchedMinutes: 0 },
      ],
    },
    {
      id: "2",
      name: "JavaScript Essentials",
      description: "Master the language of the web",
      isCompleted: false,
      isLocked: true,
      videos: [
        { id: "v6", title: "JavaScript Basics", duration: 60, youtubeUrl: "https://www.youtube.com/watch?v=W6NZfCO5SIk", isCompleted: false, watchedMinutes: 0 },
        { id: "v7", title: "Functions & Scope", duration: 60, youtubeUrl: "https://www.youtube.com/watch?v=W6NZfCO5SIk", isCompleted: false, watchedMinutes: 0 },
        { id: "v8", title: "DOM Manipulation", duration: 60, youtubeUrl: "https://www.youtube.com/watch?v=W6NZfCO5SIk", isCompleted: false, watchedMinutes: 0 },
        { id: "v9", title: "Events & Handlers", duration: 60, youtubeUrl: "https://www.youtube.com/watch?v=W6NZfCO5SIk", isCompleted: false, watchedMinutes: 0 },
        { id: "v10", title: "Async JavaScript", duration: 60, youtubeUrl: "https://www.youtube.com/watch?v=W6NZfCO5SIk", isCompleted: false, watchedMinutes: 0 },
      ],
    },
    {
      id: "3",
      name: "React Framework",
      description: "Build modern user interfaces",
      isCompleted: false,
      isLocked: true,
      videos: [
        { id: "v11", title: "React Fundamentals", duration: 60, youtubeUrl: "", isCompleted: false, watchedMinutes: 0 },
        { id: "v12", title: "Components & Props", duration: 60, youtubeUrl: "", isCompleted: false, watchedMinutes: 0 },
        { id: "v13", title: "State & Lifecycle", duration: 60, youtubeUrl: "", isCompleted: false, watchedMinutes: 0 },
        { id: "v14", title: "Hooks Deep Dive", duration: 60, youtubeUrl: "", isCompleted: false, watchedMinutes: 0 },
        { id: "v15", title: "React Router", duration: 60, youtubeUrl: "", isCompleted: false, watchedMinutes: 0 },
      ],
    },
  ],
  data_science: [
    {
      id: "1", name: "Python for Data Science", description: "Learn Python basics for data analysis",
      isCompleted: false, isLocked: false,
      videos: [
        { id: "v1", title: "Python Fundamentals", duration: 60, youtubeUrl: "https://www.youtube.com/watch?v=kUMe1FH4CHE", isCompleted: false, watchedMinutes: 0 },
        { id: "v2", title: "Data Types & Structures", duration: 60, youtubeUrl: "https://www.youtube.com/watch?v=kUMe1FH4CHE", isCompleted: false, watchedMinutes: 0 },
        { id: "v3", title: "NumPy Basics", duration: 60, youtubeUrl: "https://www.youtube.com/watch?v=1PnVor36_40", isCompleted: false, watchedMinutes: 0 },
        { id: "v4", title: "Pandas Introduction", duration: 60, youtubeUrl: "https://www.youtube.com/watch?v=1PnVor36_40", isCompleted: false, watchedMinutes: 0 },
        { id: "v5", title: "Data Cleaning", duration: 60, youtubeUrl: "https://www.youtube.com/watch?v=srvUrASNj0s", isCompleted: false, watchedMinutes: 0 },
      ],
    },
  ],
  ai_ml: [
    {
      id: "1", name: "Machine Learning Basics", description: "Introduction to ML concepts",
      isCompleted: false, isLocked: false,
      videos: [
        { id: "v1", title: "What is ML?", duration: 60, youtubeUrl: "", isCompleted: false, watchedMinutes: 0 },
        { id: "v2", title: "Supervised Learning", duration: 60, youtubeUrl: "", isCompleted: false, watchedMinutes: 0 },
        { id: "v3", title: "Unsupervised Learning", duration: 60, youtubeUrl: "", isCompleted: false, watchedMinutes: 0 },
        { id: "v4", title: "Model Training", duration: 60, youtubeUrl: "", isCompleted: false, watchedMinutes: 0 },
        { id: "v5", title: "Evaluation Metrics", duration: 60, youtubeUrl: "", isCompleted: false, watchedMinutes: 0 },
      ],
    },
  ],
  cybersecurity: [
    {
      id: "1", name: "Security Fundamentals", description: "Core cybersecurity concepts",
      isCompleted: false, isLocked: false,
      videos: [
        { id: "v1", title: "Security Basics", duration: 60, youtubeUrl: "", isCompleted: false, watchedMinutes: 0 },
        { id: "v2", title: "Threats & Vulnerabilities", duration: 60, youtubeUrl: "", isCompleted: false, watchedMinutes: 0 },
        { id: "v3", title: "Network Security", duration: 60, youtubeUrl: "", isCompleted: false, watchedMinutes: 0 },
        { id: "v4", title: "Cryptography Basics", duration: 60, youtubeUrl: "", isCompleted: false, watchedMinutes: 0 },
        { id: "v5", title: "Security Tools", duration: 60, youtubeUrl: "", isCompleted: false, watchedMinutes: 0 },
      ],
    },
  ],
  cloud_computing: [
    {
      id: "1", name: "Cloud Fundamentals", description: "Introduction to cloud computing",
      isCompleted: false, isLocked: false,
      videos: [
        { id: "v1", title: "Cloud Concepts", duration: 60, youtubeUrl: "", isCompleted: false, watchedMinutes: 0 },
        { id: "v2", title: "Service Models", duration: 60, youtubeUrl: "", isCompleted: false, watchedMinutes: 0 },
        { id: "v3", title: "AWS Introduction", duration: 60, youtubeUrl: "", isCompleted: false, watchedMinutes: 0 },
        { id: "v4", title: "Azure Basics", duration: 60, youtubeUrl: "", isCompleted: false, watchedMinutes: 0 },
        { id: "v5", title: "Cloud Security", duration: 60, youtubeUrl: "", isCompleted: false, watchedMinutes: 0 },
      ],
    },
  ],
};

export default function LearningPath() {
  const { domain } = useParams<{ domain: DomainType }>();
  const [skills, setSkills] = useState<Skill[]>([]);
  const [activeSkill, setActiveSkill] = useState<Skill | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (domain && learningPaths[domain]) {
      setSkills(learningPaths[domain]);
      setActiveSkill(learningPaths[domain][0]);
    }
  }, [domain]);

  const totalVideos = skills.reduce((acc, skill) => acc + skill.videos.length, 0);
  const completedVideos = skills.reduce((acc, skill) =>
    acc + skill.videos.filter(v => v.isCompleted).length, 0);
  const overallProgress = totalVideos > 0 ? (completedVideos / totalVideos) * 100 : 0;

  if (!domain || !skills.length) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading learning path...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Button variant="ghost" size="sm" onClick={() => navigate("/")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Home
          </Button>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-accent-foreground" />
            </div>
            <span className="font-display font-bold">SkillForge</span>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Progress Overview */}
        <Card className="mb-8 animate-slide-up">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-display font-bold mb-1">Your Learning Path</h1>
                <p className="text-muted-foreground">
                  {domain?.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())} • {skills.length} Skills • {totalVideos} Videos
                </p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-display font-bold">{Math.round(overallProgress)}%</div>
                <div className="text-sm text-muted-foreground">Complete</div>
              </div>
            </div>
            <Progress value={overallProgress} className="h-3 mt-4" />
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Skills List */}
          <div className="lg:col-span-1 space-y-4">
            <h2 className="text-lg font-display font-semibold mb-4">Skills to Master</h2>
            {skills.map((skill, index) => (
              <Card
                key={skill.id}
                className={`cursor-pointer transition-all ${activeSkill?.id === skill.id ? "ring-2 ring-accent" : ""
                  } ${skill.isLocked ? "opacity-60" : "hover:shadow-md"}`}
                onClick={() => !skill.isLocked && setActiveSkill(skill)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${skill.isCompleted ? "bg-success/10" : skill.isLocked ? "bg-muted" : "bg-accent/10"
                      }`}>
                      {skill.isCompleted ? (
                        <CheckCircle2 className="w-5 h-5 text-success" />
                      ) : skill.isLocked ? (
                        <Lock className="w-5 h-5 text-muted-foreground" />
                      ) : (
                        <span className="font-bold text-accent">{index + 1}</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold truncate">{skill.name}</h3>
                      <p className="text-sm text-muted-foreground truncate">{skill.description}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="secondary" className="text-xs">
                          {skill.videos.length} videos
                        </Badge>
                        {skill.isCompleted && (
                          <Badge className="text-xs bg-success text-success-foreground">
                            Completed
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Active Skill Videos */}
          <div className="lg:col-span-2">
            {activeSkill && (
              <div className="animate-fade-in">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-display font-bold">{activeSkill.name}</h2>
                    <p className="text-muted-foreground">{activeSkill.description}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {activeSkill.videos.map((video, index) => (
                    <Card key={video.id} className={`transition-all ${video.isCompleted ? "bg-success/5 border-success/20" : "hover:shadow-md"
                      }`}>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${video.isCompleted ? "bg-success/10" : "bg-accent/10"
                            }`}>
                            {video.isCompleted ? (
                              <CheckCircle2 className="w-6 h-6 text-success" />
                            ) : (
                              <Play className="w-6 h-6 text-accent" />
                            )}
                          </div>

                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold">{video.title}</h3>
                            <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                              <span className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {video.duration} min
                              </span>
                              {video.watchedMinutes > 0 && !video.isCompleted && (
                                <span>{video.watchedMinutes} min watched</span>
                              )}
                            </div>
                            {!video.isCompleted && video.watchedMinutes > 0 && (
                              <Progress
                                value={(video.watchedMinutes / video.duration) * 100}
                                className="h-1 mt-2 max-w-xs"
                              />
                            )}
                          </div>

                          <Button
                            variant={video.isCompleted ? "secondary" : "accent"}
                            size="sm"
                            onClick={() => window.open(video.youtubeUrl, "_blank")}
                          >
                            {video.isCompleted ? "Review" : video.watchedMinutes > 0 ? "Continue" : "Start"}
                            <ChevronRight className="w-4 h-4 ml-1" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Take Assessment Button */}
                <div className="mt-8 text-center">
                  <p className="text-muted-foreground mb-4">
                    Complete all 5 videos (watch at least 55 min each) to unlock the skill assessment
                  </p>
                  <Button
                    variant="cta"
                    size="lg"
                    disabled={activeSkill.videos.some(v => !v.isCompleted)}
                    onClick={() => navigate(`/skill-assessment/${activeSkill.id}`)}
                  >
                    Take Skill Assessment
                    <ChevronRight className="w-5 h-5 ml-1" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* View Dashboard Link */}
        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" onClick={() => navigate("/dashboard")}>
            View Dashboard
          </Button>
        </div>
      </main>
    </div>
  );
}
