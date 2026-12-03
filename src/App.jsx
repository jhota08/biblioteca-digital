import { useState, useEffect } from "react";
import { initialBooks, genres } from "@/data/books";
import Header from "@/components/Header";
import FilterBar from "@/components/FilterBar";
import BookGrid from "@/components/BookGrid";
import LoanPanel from "@/components/LoanPanel";
import ReservationForm from "@/components/ReservationForm";
import ActivityPanel from "@/components/ActivityPanel";
import { eventBus } from "@/lib/eventBus";

export default function App() {
  const [books, setBooks] = useState(initialBooks);
  const [selectedGenre, setSelectedGenre] = useState("Todos");
  const [searchQuery, setSearchQuery] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  function handleToggleLoan(targetBook) {
    setBooks((prevBooks) =>
      prevBooks.map((book) => {
        if (book.id === targetBook.id) {
          return { ...book, available: !book.available };
        }
        return book;
      })
    );
  }

  function handleReturnBook(targetBook) {
    setBooks((prevBooks) =>
      prevBooks.map((book) =>
        book.id === targetBook.id ? { ...book, available: true } : book
      )
    );
    eventBus.emit("activity", `Devolução: "${targetBook.title}"`);
  }

  const filteredBooks = books.filter((book) => {
    const matchesGenre = selectedGenre === "Todos" || book.genre === selectedGenre;
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      book.title.toLowerCase().includes(query) || book.author.toLowerCase().includes(query);
    return matchesGenre && matchesSearch;
  });

  const loanedBooks = books.filter((book) => !book.available);

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-200 flex flex-col justify-between">
      <div>
        <Header
          loanedCount={loanedBooks.length}
          darkMode={darkMode}
          onToggleDark={() => setDarkMode(!darkMode)}
        />

        {/* Banner com a imagem do Snoopy */}
        <div className="relative mx-auto mt-6 max-w-6xl px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-2xl border border-border shadow-sm">
           <img
  src="/snoop.png"
  alt="Snoopy na Biblioteca"
  className="h-72 w-full object-cover object-center sm:h-96"
/>
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/20" />
            <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-10">
              <span className="mb-1 inline-block w-fit rounded-full bg-white/15 px-3 py-0.5 text-xs font-medium text-white backdrop-blur-xs">
                Portal de Leitura & Pesquisa
              </span>
              <h2 className="max-w-lg text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Biblioteca Digital Acadêmica
              </h2>
              <p className="mt-1 max-w-md text-xs text-zinc-200 sm:text-sm">
                Explore nossa biblioteca digital com 10 obras fundamentais, consulte disponibilidades e gerencie seus empréstimos.
              </p>
            </div>
          </div>
        </div>

        <FilterBar
          genres={genres}
          selectedGenre={selectedGenre}
          onSelectGenre={(gen) => {
            setSelectedGenre(gen);
            eventBus.emit("activity", `Filtro aplicado: ${gen}`);
          }}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <main className="mx-auto mt-8 grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <BookGrid books={filteredBooks} onToggleLoan={handleToggleLoan} />
          </div>
          <aside className="space-y-6 lg:col-span-4">
            <LoanPanel loanedBooks={loanedBooks} onReturnBook={handleReturnBook} />
            <ReservationForm />
            <ActivityPanel />
          </aside>
        </main>
      </div>

      <footer className="mt-16 border-t border-border bg-card py-6 text-xs text-muted-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <p>© 2026 Biblioteca Digital Acadêmica. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <span>Horário: Seg-Sex, 08h às 22h</span>
            <span>Autora: Jhoana Batista Julião</span>
          </div>
        </div>
      </footer>
    </div>
  );
}