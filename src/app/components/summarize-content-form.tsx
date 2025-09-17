"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2, BookText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import OutputDisplay from "./output-display";
import { summarizeLongText } from "@/ai/flows/summarize-long-text";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const formSchema = z.object({
  text: z.string().min(50, "El texto debe tener al menos 50 caracteres para ser resumido."),
});

type FormData = z.infer<typeof formSchema>;

export default function SummarizeContentForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      text: "",
    },
  });

  async function onSubmit(data: FormData) {
    setIsLoading(true);
    setOutput("");
    setError(null);
    try {
      const result = await summarizeLongText(data);
      setOutput(result.summary);
    } catch (e: any)
{
      setError(e.message || "Ocurrió un error inesperado.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Resumen de Contenido</CardTitle>
          <CardDescription>Pega un texto largo para obtener un resumen conciso.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="text"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Texto a Resumir</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Pega tu artículo, informe o cualquier texto largo aquí..."
                        rows={10}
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
                    Resumiendo...
                  </>
                ) : (
                  <>
                    <BookText className="mr-2 h-4 w-4" />
                    Resumir
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <OutputDisplay isLoading={isLoading} output={output} error={error} title="Resumen" />
    </div>
  );
}
