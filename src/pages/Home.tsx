import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  GraduationCap, 
  ChevronRight, 
  BookOpen, 
  Award, 
  Users, 
  TrendingUp,
  LogOut,
  Sparkles
} from "lucide-react";

export default function Home() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const stats = [
    { label: "Active Learners", value: "50,000+", icon: Users },
    { label: "Courses Completed", value: "250,000+", icon: BookOpen },
    { label: "Certifications Issued", value: "75,000+", icon: Award },
    { label: "Career Upgrades", value: "15,000+", icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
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
              Welcome, <span className="font-medium text-foreground">{user?.user_metadata?.full_name || 'Learner'}</span>
            </span>
            <Button variant="ghost" size="sm" onClick={signOut}>
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-hero py-20 lg:py-32">
        <div className="container mx-auto px-4 text-center">
          <div className="animate-slide-up max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white/80 text-sm mb-8">
              <Sparkles className="w-4 h-4" />
              <span>Personalized learning paths powered by AI</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6 leading-tight">
              Accelerate Your<br />
              <span className="text-gradient">Tech Career</span>
            </h1>
            
            <p className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto">
              Discover your skill gaps, follow a personalized learning path, earn certifications, 
              and connect with top companies hiring for your expertise.
            </p>
            
            <Button 
              variant="cta" 
              size="xl" 
              onClick={() => navigate("/domains")}
              className="group"
            >
              Get Started
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-card border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <Card key={i} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div className="text-2xl md:text-3xl font-display font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A structured approach to mastering tech skills and advancing your career
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Choose Domain", desc: "Select from 5 tech domains based on your career goals" },
              { step: "02", title: "Skill Assessment", desc: "Take a quick assessment to identify your skill gaps" },
              { step: "03", title: "Learn & Practice", desc: "Follow curated video lessons and complete daily modules" },
              { step: "04", title: "Get Certified", desc: "Pass assessments and earn industry-recognized certificates" },
            ].map((item, i) => (
              <div key={i} className="relative group">
                <div className="text-6xl font-display font-bold text-accent/10 group-hover:text-accent/20 transition-colors">
                  {item.step}
                </div>
                <h3 className="text-xl font-display font-semibold mt-2 mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-hero">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            Ready to Transform Your Career?
          </h2>
          <p className="text-white/70 mb-8 max-w-2xl mx-auto">
            Start your personalized learning journey today and join thousands of professionals 
            advancing their tech careers.
          </p>
          <Button 
            variant="cta" 
            size="xl" 
            onClick={() => navigate("/domains")}
            className="group"
          >
            Start Learning Now
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t bg-card">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © 2024 SkillForge. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
