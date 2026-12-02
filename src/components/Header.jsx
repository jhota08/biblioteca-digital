import { Button } from "@/components/ui/button";

export default function Header({ loanedCount, darkMode, onToggleDark }) {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold shadow-sm">
            BD
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight">Biblioteca Digital</h1>
            <p className="text-xs text-muted-foreground">Sistema Acadêmico</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
            Empréstimos ativos: <span className="font-bold text-primary">{loanedCount}</span>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={onToggleDark}
            className="cursor-pointer"
          >
            {darkMode ? " Claro" : " Escuro"}
          </Button>
        </div>
      </div>
    </header>
  );
}