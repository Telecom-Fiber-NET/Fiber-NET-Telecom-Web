import React, { useEffect, useState } from "react";
import { Loader2, X } from "lucide-react";
import Button from "../Button";
import { apiService } from "../../../services/apiService";

interface AssinarContratoModalProps {
  contratoId: number;
  onClose: () => void;
  onSuccess: () => void;
  isOpen: boolean;
}

interface TermoPendente {
  id: number;
  descricao: string;
}

const AssinarContratoModal: React.FC<AssinarContratoModalProps> = ({
  contratoId,
  onClose,
  onSuccess,
  isOpen,
}) => {
  const [termosPendentes, setTermosPendentes] = useState<TermoPendente[]>([]);
  const [termoSelecionado, setTermoSelecionado] = useState<TermoPendente | null>(null);
  const [aceito, setAceito] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen || !contratoId) return;

    let active = true;
    const fetchTermos = async () => {
      setLoading(true);
      setError(null);
      setAceito(false);
      try {
        const termos = await apiService.listarTermos(contratoId);
        if (!active) return;
        setTermosPendentes(termos);
        setTermoSelecionado(termos.length > 0 ? termos[0] : null);
      } catch (err) {
        console.error("Erro ao buscar termos pendentes:", err);
        if (active) setError("Não foi possível carregar os termos pendentes.");
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchTermos();
    return () => {
      active = false;
    };
  }, [isOpen, contratoId]);

  const handleAssinar = async () => {
    if (!termoSelecionado || !aceito || loading) return;

    setLoading(true);
    setError(null);
    try {
      await apiService.assinarContrato(termoSelecionado.id);
      onSuccess();
      onClose();
    } catch (err) {
      console.error("Erro ao assinar termo:", err);
      setError("Não foi possível assinar o contrato. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/85 px-4 py-6">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="assinar-contrato-title"
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-fiber-card shadow-2xl"
      >
        <header className="flex items-center justify-between border-b border-white/10 bg-neutral-900 p-6">
          <h2 id="assinar-contrato-title" className="text-xl font-bold text-white">
            Assinar Contrato Digital
          </h2>
          <button
            type="button"
            aria-label="Fechar"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-white/5 hover:text-white"
          >
            <X size={20} />
          </button>
        </header>

        <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-6">
          {loading && (
            <div className="flex items-center justify-center p-8" role="status">
              <Loader2 className="animate-spin text-fiber-blue" size={32} />
              <span className="sr-only">Carregando termos...</span>
            </div>
          )}

          {error && (
            <p role="alert" className="rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-center text-red-400">
              {error}
            </p>
          )}

          {!loading && !error && termosPendentes.length === 0 && (
            <div className="p-8 text-center text-gray-400">
              <p>Nenhum termo pendente encontrado para este contrato.</p>
              <Button onClick={onClose} className="mt-4">Fechar</Button>
            </div>
          )}

          {!loading && !error && termoSelecionado && (
            <>
              <article className="min-h-48 flex-1 overflow-y-auto rounded-lg border border-white/10 bg-black/30 p-4 text-sm leading-relaxed text-gray-300">
                <h3 className="mb-4 text-lg font-bold text-white">
                  Termo {termoSelecionado.id}
                </h3>
                <div
                  dangerouslySetInnerHTML={{
                    __html: termoSelecionado.descricao.replace(/\n/g, "<br/>"),
                  }}
                />
              </article>

              <label className="flex cursor-pointer items-start gap-3 text-sm text-gray-300">
                <input
                  id="terms-accept"
                  type="checkbox"
                  checked={aceito}
                  onChange={(event) => setAceito(event.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-blue-500"
                />
                <span>Li e aceito os termos do contrato.</span>
              </label>

              <Button
                onClick={handleAssinar}
                disabled={!aceito || loading}
                fullWidth
                className="disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Assinar Contrato
              </Button>
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default AssinarContratoModal;
