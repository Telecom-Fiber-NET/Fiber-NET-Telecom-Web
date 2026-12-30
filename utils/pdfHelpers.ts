/**
 * Abre uma aba durante o gesto do usuário para evitar o bloqueio de pop-ups
 * no Safari do iOS. A aba é preenchida depois que o PDF chega da API.
 */
export const openPdfTab = (): Window | null => {
  const pdfWindow = window.open("about:blank", "_blank");

  if (pdfWindow) {
    try {
      pdfWindow.document.title = "Carregando documento...";
      pdfWindow.document.body.innerHTML = `
        <main style="font-family: system-ui, sans-serif; padding: 32px; color: #333">
          <p>Carregando seu documento...</p>
        </main>
      `;
    } catch {
      // A navegação para o PDF continuará mesmo se o navegador restringir o documento.
    }
  }

  return pdfWindow;
};

/**
 * Converte Base64 em PDF e abre ou baixa o documento.
 * Em modo view, informe a aba aberta sincronamente no clique do usuário.
 */
export const handlePdfBase64 = (
  base64Data: string,
  fileName: string = "documento.pdf",
  mode: "view" | "download" = "view",
  targetWindow: Window | null = null,
): void => {
  if (!base64Data) {
    throw new Error("O servidor não retornou o conteúdo do PDF.");
  }

  const cleanBase64 = base64Data.replace(/^data:application\\/pdf;base64,/, "").replace(/\\s/g, "");
  const binary = atob(cleanBase64);
  const bytes = new Uint8Array(binary.length);

  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }

  const blob = new Blob([bytes], { type: "application/pdf" });
  const fileURL = URL.createObjectURL(blob);

  if (mode === "view") {
    const pdfWindow = targetWindow || window.open("about:blank", "_blank");

    if (pdfWindow && !pdfWindow.closed) {
      pdfWindow.location.href = fileURL;
    } else {
      // Fallback para navegadores que não permitem abrir uma nova aba.
      window.location.href = fileURL;
    }
  } else {
    const link = document.createElement("a");
    link.href = fileURL;
    link.download = fileName;
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  // Não revogar imediatamente: Safari pode ainda estar carregando o Blob.
  window.setTimeout(() => URL.revokeObjectURL(fileURL), 60_000);
};

/** Identifica iPhone, iPad e iPod, incluindo iPadOS em modo desktop. */
export const isIOSDevice = (): boolean =>
  /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
