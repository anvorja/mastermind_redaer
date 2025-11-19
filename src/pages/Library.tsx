import { motion } from "framer-motion";
import { Plus, Search } from "lucide-react";
import { BookCard } from "@/components/BookCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";

// Mock data
const mockBooks = [
  {
    id: "1",
    title: "Introducción a la Inteligencia Artificial",
    author: "Stuart Russell",
    pages: 1152,
    lastRead: "Hace 2 días",
  },
  {
    id: "2",
    title: "Clean Code",
    author: "Robert C. Martin",
    pages: 464,
    lastRead: "Hace 1 semana",
  },
  {
    id: "3",
    title: "Deep Learning",
    author: "Ian Goodfellow",
    pages: 800,
    lastRead: "Hace 3 días",
  },
];

export default function Library() {
  return (
    <div className="mx-auto max-w-7xl">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="mb-2 text-3xl font-bold tracking-tight">Mi Biblioteca</h1>
            <p className="text-muted-foreground">
              {mockBooks.length} libros en tu colección
            </p>
          </div>
          <Link to="/upload">
            <Button size="lg" className="gap-2 rounded-2xl">
              <Plus className="h-5 w-5" />
              Subir Libro
            </Button>
          </Link>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar libros..."
            className="h-12 rounded-2xl pl-12"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {mockBooks.map((book, index) => (
          <motion.div
            key={book.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <BookCard {...book} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
