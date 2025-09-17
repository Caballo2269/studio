import { Sparkles } from 'lucide-react';

export default function Header() {
  return (
    <header className="flex flex-col items-center justify-center gap-2 text-center">
      <Sparkles className="h-10 w-10 text-primary" />
      <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-headline">
        AiGrene <span className="text-accent">☣</span>
      </h1>
      <p className="mt-2 max-w-2xl text-lg text-muted-foreground">
        Your intelligent assistant for text generation, summarization, and tone adjustment.
      </p>
    </header>
  );
}
