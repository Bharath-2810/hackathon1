import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  GraduationCap, 
  Award, 
  BookOpen,
  Target,
  TrendingUp,
  ChevronRight,
  ExternalLink,
  Star,
  Building2,
  LogOut
} from "lucide-react";

export default function Dashboard() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    if (user) {
      fetchProfile();
    }
  }, [user]);

  const fetchProfile = async () => {
    if (!user) return;
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle();
    
    if (data) setProfile(data);
  };

  // Sample data (in real app, this comes from database)
  const stats = {
    skillsCompleted: 2,
    totalSkills: 5,
    videosWatched: 8,
    totalVideos: 25,
    assessmentsPassed: 2,
    certificatesEarned: 0,
  };

  const recommendedDomains = [
    { name: "Data Science", match: 85, description: "Based on your web development skills" },
    { name: "Cloud Computing", match: 78, description: "Complement your current expertise" },
    { name: "AI & Machine Learning", match: 72, description: "Growing field with high demand" },
  ];

  const companies = [
    { name: "TechCorp Inc.", position: "Junior Web Developer", logo: "TC", url: "#" },
    { name: "Digital Solutions", position: "Frontend Developer", logo: "DS", url: "#" },
    { name: "InnovateTech", position: "React Developer", logo: "IT", url: "#" },
  ];

  const overallProgress = (stats.skillsCompleted / stats.totalSkills) * 100;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-accent-foreground" />
            </div>
            <span className="text-xl font-display font-bold">SkillForge</span>
          </div>
          
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground hidden sm:block">
              {user?.user_metadata?.full_name || profile?.full_name || 'Learner'}
            </span>
            <Button variant="ghost" size="sm" onClick={signOut}>
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8 animate-slide-up">
          <h1 className="text-3xl font-display font-bold mb-2">
            Welcome back, {profile?.full_name || user?.user_metadata?.full_name || 'Learner'}!
          </h1>
          <p className="text-muted-foreground">
            Continue your learning journey and track your progress
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Skills Completed", value: `${stats.skillsCompleted}/${stats.totalSkills}`, icon: Target, color: "text-accent" },
            { label: "Videos Watched", value: `${stats.videosWatched}/${stats.totalVideos}`, icon: BookOpen, color: "text-blue-500" },
            { label: "Assessments Passed", value: stats.assessmentsPassed, icon: TrendingUp, color: "text-green-500" },
            { label: "Certificates", value: stats.certificatesEarned, icon: Award, color: "text-yellow-500" },
          ].map((stat, i) => (
            <Card key={i} className="animate-scale-in" style={{ animationDelay: `${i * 100}ms` }}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div className="text-2xl font-display font-bold">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Continue Learning */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-accent" />
                  Continue Learning
                </CardTitle>
                <CardDescription>Pick up where you left off</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">
                      {profile?.selected_domain?.replace(/_/g, ' ').replace(/\b\w/g, (c: string) => c.toUpperCase()) || 'Web Development'}
                    </span>
                    <span className="text-sm text-muted-foreground">{Math.round(overallProgress)}% complete</span>
                  </div>
                  <Progress value={overallProgress} className="h-2" />
                </div>
                
                <Button 
                  variant="cta" 
                  className="w-full group"
                  onClick={() => navigate(`/learning-path/${profile?.selected_domain || 'web_development'}`)}
                >
                  Continue Learning
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-500" />
                  Recommended Domains
                </CardTitle>
                <CardDescription>Based on your skills and interests</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recommendedDomains.map((domain, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                    <div>
                      <h4 className="font-semibold">{domain.name}</h4>
                      <p className="text-sm text-muted-foreground">{domain.description}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant="secondary">{domain.match}% match</Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Certificate */}
            <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-accent" />
                  Your Certificate
                </CardTitle>
              </CardHeader>
              <CardContent>
                {stats.certificatesEarned > 0 ? (
                  <Button variant="accent" className="w-full" onClick={() => navigate("/certificate")}>
                    View Certificate
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                ) : (
                  <div className="text-center py-4">
                    <p className="text-sm text-muted-foreground mb-4">
                      Complete all skills to earn your certificate
                    </p>
                    <Progress value={overallProgress} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-2">
                      {stats.skillsCompleted} of {stats.totalSkills} skills completed
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Job Opportunities */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-accent" />
                  Job Opportunities
                </CardTitle>
                <CardDescription>Companies hiring for your skills</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {companies.map((company, i) => (
                  <a
                    key={i}
                    href={company.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                      {company.logo}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium truncate">{company.name}</h4>
                      <p className="text-sm text-muted-foreground truncate">{company.position}</p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
                  </a>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
