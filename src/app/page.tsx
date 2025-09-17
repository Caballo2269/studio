import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/app/components/header";
import GenerateTextForm from "@/app/components/generate-text-form";
import SummarizeContentForm from "@/app/components/summarize-content-form";
import AdjustToneForm from "@/app/components/adjust-tone-form";
import ChatForm from "@/app/components/chat-form";

export default function Home() {
  return (
    <div className="flex flex-col items-center min-h-screen p-4 md:p-8">
      <div className="w-full max-w-4xl">
        <Header />
        <main className="mt-8">
          <Tabs defaultValue="generate" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="generate">Generar Texto</TabsTrigger>
              <TabsTrigger value="summarize">Resumir Contenido</TabsTrigger>
              <TabsTrigger value="adjust">Ajustar Tono</TabsTrigger>
              <TabsTrigger value="chat">Chat</TabsTrigger>
            </TabsList>
            <TabsContent value="generate" className="mt-6">
              <GenerateTextForm />
            </TabsContent>
            <TabsContent value="summarize" className="mt-6">
              <SummarizeContentForm />
            </TabsContent>
            <TabsContent value="adjust" className="mt-6">
              <AdjustToneForm />
            </TabsContent>
            <TabsContent value="chat" className="mt-6">
              <ChatForm />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}
