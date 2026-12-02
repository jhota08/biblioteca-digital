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
    <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {genres.map((genre) => (
            <Button
              key={genre}
              variant={selectedGenre === genre ? "default" : "outline"}
              size="sm"
              aria-pressed={selectedGenre === genre}
              onClick={() => onSelectGenre(genre)}
              className="cursor-pointer"
            >
              {genre}
            </Button>
          ))}
        </div>

        <div className="w-full md:w-72">
          <Input
            type="text"
            placeholder="Buscar por título ou autor..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </div>
    </section>
  );
}