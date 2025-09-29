
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { QueryCard } from "@/components/QueryCard";
import { PlusCircle, Search, LogOut } from "lucide-react";
import { AuthModal } from "@/components/AuthModal";
import { AskQuestionModal } from "@/components/AskQuestionModal";
import { useAuth } from "@/context/AuthContext";
import { Query } from "@/types";

const Index = () => {
  const { user, logout } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showAskModal, setShowAskModal] = useState(false);
  const [queries, setQueries] = useState<Query[]>(() => {
    return JSON.parse(localStorage.getItem("queries") || "[]");
  });

  const handleAskQuestion = () => {
    if (!user) {
      setShowAuthModal(true);
    } else {
      setShowAskModal(true);
    }
  };

  return (
    <div className="min-h-screen bg-secondary/30">
      <div className="container py-8 space-y-8">
        <div className="flex flex-col gap-4">
          <div className="flex justify-end">
            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">
                  Welcome, {user.name} ({user.role})
                </span>
                <Button variant="outline" size="sm" onClick={logout}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </div>
            ) : (
              <Button variant="outline" size="sm" onClick={() => setShowAuthModal(true)}>
                Login / Sign Up
              </Button>
            )}
          </div>
          <h1 className="text-4xl font-bold text-center">Student Query Portal</h1>
          <p className="text-center text-muted-foreground">
            Ask questions, get answers from professionals and teachers
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input className="pl-10" placeholder="Search queries..." />
          </div>
          <Button 
            className="w-full sm:w-auto bg-primary hover:bg-primary/90"
            onClick={handleAskQuestion}
          >
            <PlusCircle className="mr-2 h-4 w-4" />
            Ask a Question
          </Button>
        </div>

        <div className="grid gap-4">
          {queries.map((query) => (
            <QueryCard key={query.id} {...query} />
          ))}
        </div>
      </div>

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
      <AskQuestionModal isOpen={showAskModal} onClose={() => setShowAskModal(false)} />
    </div>
  );
};

export default Index;
