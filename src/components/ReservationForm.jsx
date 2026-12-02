import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { eventBus } from "@/lib/eventBus";

export default function ReservationForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setError("Digite seu e-mail para continuar.");
      setSuccess(false);
      return;
    }

    const atIndex = trimmedEmail.indexOf("@");
    const dotIndex = trimmedEmail.lastIndexOf(".");
    if (atIndex < 1 || dotIndex < atIndex + 2 || dotIndex >= trimmedEmail.length - 1) {
      setError("E-mail inválido. Certifique-se de incluir '@' e um domínio válido.");
      setSuccess(false);
      return;
    }

    setError("");
    setSuccess(true);
    
    eventBus.emit("activity", `Reserva efetuada para: ${trimmedEmail}`);
    setEmail("");
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Reserva de Obras por E-mail</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <Input
              type="email"
              placeholder="seu.email@exemplo.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
            />
            {error && <p className="mt-1 text-xs text-red-500 font-medium">{error}</p>}
            {success && <p className="mt-1 text-xs text-emerald-600 font-medium">Reserva cadastrada com sucesso!</p>}
          </div>
          <Button type="submit" className="w-full cursor-pointer">
            Reservar / Cadastrar Leitor
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}