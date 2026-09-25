import { useState } from 'preact/compat';

function converterParaBase64(arquivo: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const leitor = new FileReader();
    leitor.onload = () => resolve(leitor.result as string);
    leitor.onerror = (erro) => reject(erro);
    leitor.readAsDataURL(arquivo);
  });
}

export default function App() {
  const [imageBase64, setImageBase64] = useState<string>('');
  const [copiado, setCopiado] = useState(false);

  async function aoSelecionarArquivo(evento: React.ChangeEvent<HTMLInputElement>) {
    const arquivo = evento.currentTarget.files?.[0];
    if (!arquivo) return;

    try {
      const base64String = await converterParaBase64(arquivo);
      setImageBase64(base64String);
      setCopiado(false);
    } catch (erro) {
      console.error('Erro ao converter imagem:', erro);
    }
  }

  function copiarParaClipboard() {
    if (!imageBase64) return;
    navigator.clipboard.writeText(imageBase64);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  }

  return (
    <div className="min-h-dvh w-screen bg-zinc-950 text-zinc-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-2xl flex flex-col gap-6">
        
        <div className="text-center">
          <h1 className="text-xl font-bold tracking-tight">Conversor Base64</h1>
          <p className="text-sm text-zinc-400 mt-1">Jogue sua imagem aqui e pegue o código pronto.</p>
        </div>

        <label className="border-2 border-dashed border-zinc-700 hover:border-zinc-500 transition-colors rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer bg-zinc-950/50">
          <span className="text-sm font-medium text-zinc-300">Selecione uma imagem</span>
          <span className="text-xs text-zinc-500 mt-1">PNG, JPG, WEBP</span>
          <input type="file" accept="image/*" onChange={aoSelecionarArquivo} className="hidden" />
        </label>

        {imageBase64 && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4 bg-zinc-950 p-3 rounded-xl border border-zinc-800">
              <img src={imageBase64} alt="Preview" className="w-16 h-16 object-cover rounded-lg border border-zinc-800" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-zinc-300 truncate">Imagem carregada</p>
                <p className="text-[10px] text-zinc-500 truncate mt-0.5">{imageBase64.substring(0, 40)}...</p>
              </div>
            </div>

            <button
              onClick={copiarParaClipboard}
              className={`w-full py-2.5 px-4 rounded-xl font-medium text-sm transition-all ${
                copiado 
                  ? 'bg-emerald-600 text-white' 
                  : 'bg-zinc-100 text-zinc-900 hover:bg-zinc-200'
              }`}
            >
              {copiado ? 'Copiado para o clipboard!' : 'Copiar Base64'}
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
