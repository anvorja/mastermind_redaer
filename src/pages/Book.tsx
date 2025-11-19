import { motion } from "framer-motion";
import { ArrowLeft, BookOpen } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { ChatInterface } from "@/components/ChatInterface";

export default function Book() {
  const { id } = useParams();

  return (
    <div className="mx-auto max-w-7xl">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <Link to="/">
          <Button variant="ghost" className="mb-4 gap-2 rounded-xl">
            <ArrowLeft className="h-4 w-4" />
            Volver a biblioteca
          </Button>
        </Link>

        <div className="flex items-start gap-6">
          <div className="h-48 w-36 overflow-hidden rounded-2xl bg-gradient-subtle shadow-premium-lg">
            <div className="flex h-full w-full items-center justify-center">
              <BookOpen className="h-16 w-16 text-muted-foreground/30" />
            </div>
          </div>
          <div className="flex-1">
            <h1 className="mb-2 text-3xl font-bold tracking-tight">
              Introducción a la Inteligencia Artificial
            </h1>
            <p className="mb-4 text-lg text-muted-foreground">Stuart Russell</p>
            <div className="flex gap-4 text-sm text-muted-foreground">
              <span>1152 páginas</span>
              <span>•</span>
              <span>Última lectura: Hace 2 días</span>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Tabs defaultValue="chat" className="w-full">
          <TabsList className="mb-6 grid w-full grid-cols-6 rounded-2xl bg-muted p-1">
            <TabsTrigger value="chat" className="rounded-xl">
              Chat
            </TabsTrigger>
            <TabsTrigger value="summary" className="rounded-xl">
              Resumen
            </TabsTrigger>
            <TabsTrigger value="quiz" className="rounded-xl">
              Quiz
            </TabsTrigger>
            <TabsTrigger value="concepts" className="rounded-xl">
              Conceptos
            </TabsTrigger>
            <TabsTrigger value="mindmap" className="rounded-xl">
              Mapa Mental
            </TabsTrigger>
            <TabsTrigger value="notes" className="rounded-xl">
              Notas
            </TabsTrigger>
          </TabsList>

          <TabsContent value="chat">
            <Card className="rounded-2xl border-border p-6 shadow-premium-md">
              <ChatInterface />
            </Card>
          </TabsContent>

          <TabsContent value="summary">
            <Card className="rounded-2xl border-border p-6 shadow-premium-md">
              <h2 className="mb-4 text-xl font-semibold">Resumen del Libro</h2>
              <p className="text-muted-foreground">
                Conecta tu API para generar resúmenes inteligentes de capítulos.
              </p>
            </Card>
          </TabsContent>

          <TabsContent value="quiz">
            <Card className="rounded-2xl border-border p-6 shadow-premium-md">
              <h2 className="mb-4 text-xl font-semibold">Quiz Interactivo</h2>
              <p className="text-muted-foreground">
                Genera preguntas de comprensión basadas en el contenido del libro.
              </p>
            </Card>
          </TabsContent>

          <TabsContent value="concepts">
            <Card className="rounded-2xl border-border p-6 shadow-premium-md">
              <h2 className="mb-4 text-xl font-semibold">Conceptos Clave</h2>
              <p className="text-muted-foreground">
                Extrae y organiza los conceptos más importantes del libro.
              </p>
            </Card>
          </TabsContent>

          <TabsContent value="mindmap">
            <Card className="rounded-2xl border-border p-6 shadow-premium-md">
              <h2 className="mb-4 text-xl font-semibold">Mapa Mental</h2>
              <p className="text-muted-foreground">
                Visualiza las relaciones entre conceptos en un diagrama interactivo.
              </p>
            </Card>
          </TabsContent>

          <TabsContent value="notes">
            <Card className="rounded-2xl border-border p-6 shadow-premium-md">
              <h2 className="mb-4 text-xl font-semibold">Mis Notas</h2>
              <p className="text-muted-foreground">
                Guarda y organiza tus notas sobre este libro.
              </p>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}
