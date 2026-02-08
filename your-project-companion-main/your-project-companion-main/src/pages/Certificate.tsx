import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  GraduationCap, 
  ArrowLeft, 
  Download,
  Share2,
  Award
} from "lucide-react";

export default function Certificate() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const certificateRef = useRef<HTMLDivElement>(null);

  const userName = user?.user_metadata?.full_name || "Learner";
  const domain = "Web Development";
  const completionDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const certificateNumber = `SF-${Date.now().toString(36).toUpperCase()}`;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Button variant="ghost" size="sm" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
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
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 animate-slide-up">
            <h1 className="text-3xl font-display font-bold mb-2">Your Certificate</h1>
            <p className="text-muted-foreground">
              Congratulations on completing your learning path!
            </p>
          </div>

          {/* Certificate */}
          <Card 
            ref={certificateRef}
            className="p-8 md:p-12 bg-gradient-to-br from-white via-white to-accent/5 border-2 border-accent/20 animate-scale-in"
          >
            <div className="text-center space-y-6">
              {/* Header */}
              <div className="flex items-center justify-center gap-3 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center">
                  <GraduationCap className="w-9 h-9 text-accent-foreground" />
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm uppercase tracking-widest text-muted-foreground">Certificate of Completion</p>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-primary">SkillForge</h2>
              </div>

              <div className="py-8 border-y border-border/50">
                <p className="text-lg text-muted-foreground mb-2">This is to certify that</p>
                <h3 className="text-3xl md:text-4xl font-display font-bold mb-4">{userName}</h3>
                <p className="text-lg text-muted-foreground">
                  has successfully completed the
                </p>
                <p className="text-2xl md:text-3xl font-display font-semibold text-accent mt-2">
                  {domain}
                </p>
                <p className="text-lg text-muted-foreground mt-2">
                  learning path and all associated assessments
                </p>
              </div>

              {/* Achievement Badge */}
              <div className="flex justify-center">
                <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent/10 text-accent">
                  <Award className="w-5 h-5" />
                  <span className="font-semibold">Verified Achievement</span>
                </div>
              </div>

              {/* Footer */}
              <div className="grid grid-cols-2 gap-8 pt-8">
                <div className="text-center">
                  <div className="h-px bg-foreground/20 mb-2" />
                  <p className="text-sm text-muted-foreground">Date of Completion</p>
                  <p className="font-semibold">{completionDate}</p>
                </div>
                <div className="text-center">
                  <div className="h-px bg-foreground/20 mb-2" />
                  <p className="text-sm text-muted-foreground">Certificate ID</p>
                  <p className="font-mono text-sm">{certificateNumber}</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Actions */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Button variant="outline" size="lg">
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
            <Button variant="outline" size="lg">
              <Share2 className="w-4 h-4 mr-2" />
              Share Certificate
            </Button>
          </div>

          {/* Job Recommendations */}
          <div className="mt-16 text-center">
            <h2 className="text-2xl font-display font-bold mb-4">Ready for Your Next Step?</h2>
            <p className="text-muted-foreground mb-6">
              Based on your {domain} certification, here are companies looking for your skills
            </p>
            <Button variant="cta" size="lg" onClick={() => navigate("/dashboard")}>
              View Job Opportunities
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
