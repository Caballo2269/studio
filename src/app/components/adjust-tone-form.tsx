"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2, Mic } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import OutputDisplay from "./output-display";
import { adjustTextTone } from "@/ai/flows/adjust-text-tone";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const tones = ["Formal", "Casual", "Amistoso", "Profesional", "Ingenioso"];

const formSchema = z.object({
  text: z.string().min(1, "El texto es obligatorio."),
  tone: z.string({ required_error: "Por favor, selecciona un tono." }),
});

type FormData = z.infer<typeof formSchema>;

export default function AdjustToneForm() {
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
      const result = await adjustTextTone(data);
      setOutput(result.adjustedText);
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
          <CardTitle className="font-headline">Ajuste de Tono</CardTitle>
          <CardDescription>Modifica el tono de tu texto para adaptarlo mejor a tu audiencia.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="text"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tu Texto</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Introduce el texto que quieres modificar."
                        rows={5}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="tone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tono Deseado</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecciona un tono" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {tones.map((tone) => (
                          <SelectItem key={tone} value={tone}>{tone}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Ajustando...
                  </>
                ) : (
                  <>
                    <Mic className="mr-2 h-4 w-4" />
                    Ajustar Tono
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <OutputDisplay isLoading={isLoading} output={output} error={error} title="Texto Ajustado" />
    </div>
  );
}
