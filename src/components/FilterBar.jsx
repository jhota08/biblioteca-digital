import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function FilterBar({
  genres,
  selectedGenre,
  onSelectGenre,
  searchQuery,
  onSearchChange,
}) {
  return (
    <section className="mx-auto mt-6 max-w-6xl px-4 sm:px-6">
      <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        {/* Botões de Filtro por Gênero */}
        <div className="flex flex-wrap items-center gap-2">
          {genres.map((genre) => {
            const isSelected = selectedGenre === genre;

            return (
              <Button
                key={genre}
                variant={isSelected ? "default" : "outline"}
                size="sm"
                onClick={() => onSelectGenre(genre)}
                className={`cursor-pointer rounded-full transition-colors ${
                  isSelected
                    ? "bg-amber-700 text-white hover:bg-amber-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
                    : "hover:bg-accent hover:text-accent-foreground"
                }`}
              >
                {genre}
              </Button>
            );
          })}
        </div>

        {/* Barra de Pesquisa */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Buscar livro ou autor..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>
    </section>
  );
}