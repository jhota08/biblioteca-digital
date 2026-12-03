import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { eventBus } from "@/lib/eventBus";

export default function BookGrid({ books, onToggleLoan }) {
  const [checkingId, setCheckingId] = useState(null);
  const [statusMessage, setStatusMessage] = useState({});

  function handleCheckAvailability(book) {
    setCheckingId(book.id);
    setStatusMessage((prev) => ({ ...prev, [book.id]: "Consultando..." }));

    new Promise((resolve) => {
      setTimeout(() => {
        resolve(book.available ? "Disponível para empréstimo" : "Indisponível no momento");
      }, 1200);
    }).then((result) => {
      setStatusMessage((prev) => ({ ...prev, [book.id]: result }));
      setCheckingId(null);
      eventBus.emit("activity", `Consulta: "${book.title}" -> ${result}`);
    });
  }

  if (books.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border py-12 text-center text-muted-foreground">
        Nenhum livro encontrado com esse filtro.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {books.map((book) => {
        const { id, title, author, genre, pages, available, coverImage, year } = book;

        return (
          <Card
            key={id}
            className="group flex flex-col justify-between overflow-hidden rounded-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div>
              <div className="relative h-48 w-full overflow-hidden bg-zinc-900">
                <img
                  src={coverImage}
                  alt={`Capa de ${title}`}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent pointer-events-none" />
                <span className="absolute bottom-3 left-3 rounded-md bg-amber-100/90 px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-amber-900 uppercase backdrop-blur-xs shadow-sm dark:bg-zinc-800/90 dark:text-white">
                  {genre}
                </span>
              </div>

              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-base leading-snug">{title}</CardTitle>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      available
                        ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                        : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                    }`}
                  >
                    {available ? "Disponível" : "Emprestado"}
                  </span>
                </div>
                <CardDescription>
                  {author} • {year} ({pages} págs.)
                </CardDescription>

                {statusMessage[id] && (
                  <p className="mt-2 text-xs font-semibold text-primary">
                    Status: {statusMessage[id]}
                  </p>
                )}
              </CardHeader>
            </div>

            <CardFooter className="flex flex-col gap-2">
              <Button
                className={`w-full cursor-pointer transition-colors ${
                  available
                    ? "bg-amber-700 text-white hover:bg-amber-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
                    : ""
                }`}
                variant={available ? "default" : "secondary"}
                disabled={!available}
                onClick={() => {
                  onToggleLoan(book);
                  eventBus.emit("activity", `Empréstimo: "${title}"`);
                }}
              >
                {available ? "Pegar Emprestado" : "Indisponível"}
              </Button>

              <Button
                className="w-full cursor-pointer"
                variant="outline"
                size="sm"
                disabled={checkingId === id}
                onClick={() => handleCheckAvailability(book)}
              >
                {checkingId === id ? "Consultando..." : "Consultar Disponibilidade"}
              </Button>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}