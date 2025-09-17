"use client";

import * as React from "react";
import { Copy, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface OutputDisplayProps {
  isLoading: boolean;
  output: string;
  error?: string | null;
  title?: string;
}

export default function OutputDisplay({ isLoading, output, error, title = "Resultado" }: OutputDisplayProps) {
  const [hasCopied, setHasCopied] = React.useState(false);
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(output).then(() => {
      setHasCopied(true);
      toast({
        title: "¡Copiado al portapapeles!",
        description: "El texto generado ha sido copiado.",
      });
      setTimeout(() => setHasCopied(false), 2000);
    }).catch(err => {
      toast({
        variant: "destructive",
        title: "Error al copiar",
        description: "No se pudo copiar el texto al portapapeles.",
      });
    });
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      );
    }
    if (error) {
      return (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      );
    }
    if (output) {
      return <p className="whitespace-pre-wrap">{output}</p>;
    }
    return <p className="text-muted-foreground">La respuesta de la IA aparecerá aquí.</p>;
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-headline">{title}</CardTitle>
        {output && !isLoading && (
          <Button variant="ghost" size="icon" onClick={handleCopy} aria-label="Copiar al portapapeles">
            {hasCopied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
          </Button>
        )}
      </CardHeader>
      <CardContent className="min-h-[100px] text-sm">{renderContent()}</CardContent>
    </Card>
  );
}
