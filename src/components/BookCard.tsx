import { motion } from "framer-motion";
import { BookOpen, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";

interface BookCardProps {
  id: string;
  title: string;
  author?: string;
  pages?: number;
  lastRead?: string;
  cover?: string;
}

export function BookCard({ id, title, author, pages, lastRead, cover }: BookCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      <Link to={`/book/${id}`}>
        <Card className="group overflow-hidden rounded-2xl border-border bg-card shadow-premium-md transition-smooth hover:shadow-premium-lg">
          <div className="aspect-[3/4] overflow-hidden bg-muted">
            {cover ? (
              <img
                src={cover}
                alt={title}
                className="h-full w-full object-cover transition-smooth group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-subtle">
                <BookOpen className="h-16 w-16 text-muted-foreground/30" />
              </div>
            )}
          </div>
          <div className="p-4">
            <h3 className="mb-1 truncate text-base font-semibold">{title}</h3>
            {author && (
              <p className="mb-2 truncate text-sm text-muted-foreground">{author}</p>
            )}
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              {pages && <span>{pages} páginas</span>}
              {lastRead && (
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {lastRead}
                </span>
              )}
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}
