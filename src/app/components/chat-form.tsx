
"use client";

import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2, Send, User, Bot } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { chat } from "@/ai/flows/chat";
import { cn } from "@/lib/utils";
import { v4 as uuidv4 } from 'uuid';

const formSchema = z.object({
  message: z.string().min(1, "El mensaje no puede estar vacío."),
});

type FormData = z.infer<typeof formSchema>;
export type Message = {
  id: string;
  role: "user" | "model";
  text: string;
};


export default function ChatForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [error, setError] = useState<string | null>(null);

  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: "",
    },
  });

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }

  useEffect(() => {
    scrollToBottom();
  }, [messages]);


  async function onSubmit(data: FormData) {
    setIsLoading(true);
    setError(null);
    
    const userMessage: Message = { id: uuidv4(), role: "user", text: data.message };
    const currentMessages = [...messages, userMessage];
    setMessages(currentMessages);
    form.reset();

    try {
      const history = currentMessages.filter(m => m.role !== 'model' || m.text).map(m => ({role: m.role, content: m.text}));
      
      const response = await fetch('/api/chat', {
        method: 'POST',
        body: JSON.stringify({ message: data.message, history }),
      });

      if (!response.ok || !response.body) {
        const errorText = await response.text();
        throw new Error(errorText || "La respuesta de la red no fue correcta.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let done = false;

      const modelMessageId = uuidv4();
      let modelMessageText = "";

      setMessages(prev => [...prev, { id: modelMessageId, role: "model", text: "" }]);
      
      while (!done) {
        const { value, done: streamDone } = await reader.read();
        done = streamDone;
        const chunk = decoder.decode(value, { stream: true });
        modelMessageText += chunk;

        setMessages(prev => prev.map(m => 
          m.id === modelMessageId 
            ? { ...m, text: modelMessageText } 
            : m
        ));
      }

    } catch (e: any) {
      setError(e.message || "Ocurrió un error inesperado.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Chat Conversacional</CardTitle>
        <CardDescription>Habla con la IA. Recordará la conversación actual.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <ScrollArea className="h-96 w-full rounded-md border p-4" ref={scrollAreaRef}>
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex items-start gap-3",
                  message.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                {message.role === "model" && <Bot className="flex-shrink-0" />}
                <div
                  className={cn(
                    "rounded-lg px-4 py-2 text-sm max-w-[80%]",
                    message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  )}
                >
                  <p className="whitespace-pre-wrap">{message.text}</p>
                </div>
                {message.role === "user" && <User className="flex-shrink-0" />}
              </div>
            ))}
             {isLoading && (
              <div className="flex items-start gap-3 justify-start">
                  <Bot className="flex-shrink-0" />
                  <div className="rounded-lg px-4 py-2 text-sm bg-muted">
                      <Loader2 className="h-4 w-4 animate-spin" />
                  </div>
              </div>
            )}
            {error && (
                <div className="flex justify-start">
                    <p className="text-sm text-destructive">{error}</p>
                </div>
            )}
            {messages.length === 0 && !isLoading && !error && (
                 <div className="flex justify-center items-center h-full">
                    <p className="text-muted-foreground text-center">Empieza la conversación enviando un mensaje.</p>
                </div>
            )}
          </div>
        </ScrollArea>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-start gap-2">
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem className="flex-grow">
                  <FormControl>
                    <Input
                      placeholder="Escribe tu mensaje aquí..."
                      {...field}
                      disabled={isLoading}
                      autoComplete="off"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} size="icon">
                <Send />
                <span className="sr-only">Enviar</span>
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
