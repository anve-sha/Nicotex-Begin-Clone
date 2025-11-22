import { CravingLogForm } from "@/components/log/craving-log-form";
import { Bot } from "lucide-react";

export default function LogPage() {
  return (
    <div className="container mx-auto max-w-2xl">
      <div className="mb-8 text-center">
        <Bot className="h-12 w-12 mx-auto text-primary mb-4" />
        <h1 className="text-3xl font-bold mb-2">AI Craving Predictor</h1>
        <p className="text-muted-foreground">
          Log your cravings, mood, and context. Our AI will help you understand your triggers and provide personalized advice.
        </p>
      </div>

      <CravingLogForm />
    </div>
  );
}
