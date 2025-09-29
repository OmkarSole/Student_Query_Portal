
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { MessageSquare, User, ChevronDown, ChevronUp } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Query, Answer } from "@/types";
import { toast } from "sonner";

interface QueryCardProps extends Query {}

export function QueryCard({ id, title, description, author, responses, status, tags }: QueryCardProps) {
  const { user } = useAuth();
  const [showAnswers, setShowAnswers] = useState(false);
  const [newAnswer, setNewAnswer] = useState("");

  const handleSubmitAnswer = () => {
    if (!user) {
      toast.error("Please login to answer questions");
      return;
    }

    if (user.role !== "professional") {
      toast.error("Only professionals can answer questions");
      return;
    }

    const answer: Answer = {
      id: crypto.randomUUID(),
      content: newAnswer,
      author: user,
      createdAt: new Date().toISOString(),
    };

    // Update the query in localStorage
    const queries = JSON.parse(localStorage.getItem("queries") || "[]");
    const queryIndex = queries.findIndex((q: Query) => q.id === id);
    
    if (queryIndex !== -1) {
      queries[queryIndex].responses.push(answer);
      queries[queryIndex].status = "answered";
      localStorage.setItem("queries", JSON.stringify(queries));
      window.location.reload(); // Refresh to show new answer
    }

    setNewAnswer("");
    toast.success("Answer posted successfully!");
  };

  return (
    <Card className="w-full transition-all duration-300 hover:shadow-lg animate-fade-in">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <CardTitle className="text-xl font-semibold">{title}</CardTitle>
            <CardDescription className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>{author.name}</span>
            </CardDescription>
          </div>
          <Badge variant={status === "answered" ? "default" : "secondary"}>
            {status === "answered" ? "Answered" : "Unanswered"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-4">{description}</p>
        <div className="flex justify-between items-center">
          <div className="flex gap-2">
            {tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAnswers(!showAnswers)}
            className="flex items-center gap-1"
          >
            <MessageSquare className="h-4 w-4" />
            <span>{responses.length}</span>
            {showAnswers ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </Button>
        </div>

        {showAnswers && (
          <div className="mt-4 space-y-4">
            {responses.map((answer) => (
              <Card key={answer.id} className="bg-secondary/50">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2 text-sm text-muted-foreground">
                    <User className="h-3 w-3" />
                    <span>{answer.author.name}</span>
                    <span>•</span>
                    <span>{new Date(answer.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p>{answer.content}</p>
                </CardContent>
              </Card>
            ))}

            {user?.role === "professional" && (
              <div className="space-y-2">
                <Textarea
                  placeholder="Write your answer..."
                  value={newAnswer}
                  onChange={(e) => setNewAnswer(e.target.value)}
                />
                <Button
                  onClick={handleSubmitAnswer}
                  disabled={!newAnswer.trim()}
                  className="w-full"
                >
                  Submit Answer
                </Button>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
