import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function LoanPanel({ loanedBooks, onReturnBook }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Meus Empréstimos Ativos</CardTitle>
      </CardHeader>
      <CardContent>
        {loanedBooks.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nenhum livro emprestado no momento.</p>
        ) : (
          <ul className="space-y-3">
            {loanedBooks.map((book) => (
              <li
                key={book.id}
                className="flex items-center justify-between rounded-lg border border-border bg-secondary/40 p-3 text-xs"
              >
                <div>
                  <p className="font-semibold">{book.title}</p>
                  <p className="text-muted-foreground">{book.author}</p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onReturnBook(book)}
                  className="cursor-pointer"
                >
                  Devolver
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}