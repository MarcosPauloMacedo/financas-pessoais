"use client";

import * as React from "react";
import { MessageSquare, Send, X, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useAuth } from "@/hooks/useAuth";
import { askAssistant } from "@/services/assistantService";

interface AssistantMessage {
  role: "user" | "assistant";
  text: string;
  createdAt: string;
}

export function AssistantChat() {
  const [open, setOpen] = React.useState(false);
  const [history, setHistory] = React.useState<AssistantMessage[]>([]);
  const [input, setInput] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const authState = useAuth((state) => state.authState);

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed) {
      return;
    }

    setError(null);
    const userMessage: AssistantMessage = {
      role: "user",
      text: trimmed,
      createdAt: new Date().toISOString(),
    };

    setHistory((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await askAssistant({ question: trimmed });
      const assistantMessage: AssistantMessage = {
        role: "assistant",
        text: response.assistantMessage,
        createdAt: new Date().toISOString(),
      };
      setHistory((prev) => [...prev, assistantMessage]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Não foi possível obter resposta do assistente.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setHistory([]);
    setInput("");
    setError(null);
  };

  const hasAuth = Boolean(authState?.accessToken);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <div className="fixed bottom-6 right-6 z-50">
        <DialogTrigger asChild>
          <Button
            className="flex h-14 w-14 items-center justify-center rounded-full border border-border bg-primary text-primary-foreground shadow-lg shadow-black/10 transition hover:-translate-y-0.5"
            size="icon"
            aria-label="Abrir assistente financeiro"
          >
            <MessageSquare className="size-5" />
          </Button>
        </DialogTrigger>
      </div>

      <DialogContent className="max-w-lg min-w-150 max-h-[90vh] overflow-auto">
        <DialogHeader>
          <DialogTitle>Assistente Financeiro</DialogTitle>
          <DialogDescription>
            Pergunte algo sobre sua carteira, despesas ou metas financeiras.
          </DialogDescription>
        </DialogHeader>
        <div className="flex h-full flex-col rounded-2xl bg-background shadow-xl">
          <div className="flex-1 overflow-hidden">
            <div className="flex h-full flex-col justify-between gap-4 p-6">
              <div className="min-h-64 overflow-y-auto rounded-3xl border border-border bg-muted p-4">
                {history.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    Sua conversa é armazenada apenas nesta sessão.
                  </p>
                ) : (
                  history.map((message, index) => (
                    <div
                      key={`${message.role}-${index}`}
                      className={`mb-4 rounded-2xl p-4 ${
                        message.role === "user"
                          ? "bg-primary/10 text-foreground self-end"
                          : "bg-background text-muted-foreground"
                      }`}
                    >
                      <p className="text-sm">{message.text}</p>
                    </div>
                  ))
                )}
              </div>

              {error ? (
                <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
                  {error}
                </div>
              ) : null}

              <div className="grid gap-3">
                <textarea
                  className="min-h-24 w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder={
                    hasAuth
                      ? "Digite sua pergunta..."
                      : "Faça login para usar o assistente."
                  }
                  disabled={!hasAuth || isLoading}
                />
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <Button
                    className="w-full sm:w-auto"
                    onClick={handleSend}
                    disabled={!input.trim() || isLoading || !hasAuth}
                  >
                    {isLoading ? "Aguarde..." : "Enviar"}
                    <Send className="size-4" />
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full sm:w-auto"
                    onClick={handleClear}
                    disabled={history.length === 0}
                  >
                    Limpar conversa
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
