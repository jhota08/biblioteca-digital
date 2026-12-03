import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header({ loanedCount, darkMode, onToggleDark }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        
        {/* Bolinha: marrom no modo claro -> branca com letra preta no modo escuro */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-700 text-white font-bold shadow-sm transition-colors dark:bg-white dark:text-black">
            <span>BD</span>
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-foreground">
              Biblioteca Digital
            </h1>
            <p className="hidden text-xs text-muted-foreground sm:inline">
              Catálogo e Empréstimo de Livros
            </p>
          </div>
        </div>

        {/* Lado direito: Contador de empréstimos e botão de tema */}
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
            Empréstimos ({loanedCount})
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={onToggleDark}
            className="cursor-pointer rounded-full"
            aria-label="Alternar tema"
          >
            {darkMode ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-slate-700" />
            )}
          </Button>
        </div>

      </div>
    </header>
  );
}