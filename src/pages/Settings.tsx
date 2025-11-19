import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Settings() {
  return (
    <div className="mx-auto max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="mb-2 text-3xl font-bold tracking-tight">Configuración</h1>
        <p className="text-muted-foreground">
          Personaliza tu experiencia de estudio
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="space-y-6"
      >
        <Card className="rounded-2xl border-border p-6 shadow-premium-md">
          <h2 className="mb-4 text-xl font-semibold">API Configuration</h2>
          <div className="space-y-4">
            <div>
              <Label htmlFor="api-url">FastAPI Endpoint</Label>
              <Input
                id="api-url"
                placeholder="https://your-api.com"
                className="mt-2 rounded-xl"
              />
            </div>
            <div>
              <Label htmlFor="api-key">API Key</Label>
              <Input
                id="api-key"
                type="password"
                placeholder="Tu clave de API"
                className="mt-2 rounded-xl"
              />
            </div>
            <Button className="rounded-2xl">Guardar Configuración</Button>
          </div>
        </Card>

        <Card className="rounded-2xl border-border p-6 shadow-premium-md">
          <h2 className="mb-4 text-xl font-semibold">Preferencias</h2>
          <p className="text-muted-foreground">
            Más opciones de configuración próximamente...
          </p>
        </Card>
      </motion.div>
    </div>
  );
}
