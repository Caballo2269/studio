"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import OutputDisplay from "./output-display";
import { generateTextFromPrompt } from "@/ai/flows/generate-text-from-prompt";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const formSchema = z.object({
  prompt: z.string().min(1, "El prompt es obligatorio."),
});

type FormData = z.infer<typeof formSchema>;

export default function GenerateTextForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prompt: "",
    },
  });

  async function onSubmit(data: FormData) {
    setIsLoading(true);
    setOutput("");
    setError(null);
    try {
      const result = await generateTextFromPrompt(data);
      setOutput(result.text);
    } catch (e: any) {
      setError(e.message || "Ocurrió un error inesperado.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Generación de Texto</CardTitle>
          <CardDescription>Introduce un prompt para generar texto con IA.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="prompt"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tu Prompt</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Ej: Escribe una historia corta sobre un robot que descubre la música."
                        rows={5}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generando...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Generar Texto
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <OutputDisplay isLoading={isLoading} output={output} error={error} title="Texto Generado" />
    </div>
  );
}
