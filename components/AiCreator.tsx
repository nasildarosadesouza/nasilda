import React, { useState } from 'react';
import { generateMarketingContent } from '../services/geminiService';
import { Sparkles, Send, Copy, RefreshCw, AlertCircle } from 'lucide-react';

export const AiCreator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const predefinedPrompts = [
    "Crie uma legenda de Instagram para a persona Nova Mãe focada em conforto.",
    "Escreva um roteiro de Reels de 30s mostrando a tecnologia sem aro.",
    "Crie 3 ideias de Stories interativos para a 'Semana do Frete Grátis'.",
    "Escreva um e-mail marketing de recuperação de carrinho."
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsLoading(true);
    setError(null);
    try {
      const result = await generateMarketingContent(prompt);
      setResponse(result);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(response);
  };

  return (
    <div className="p-8 h-full overflow-y-auto flex flex-col">
       <div className="mb-6">
        <h2 className="text-3xl font-serif text-stone-800 mb-2 flex items-center gap-3">
          <Sparkles className="text-orange-400" />
          Assistente Dilady IA
        </h2>
        <p className="text-stone-500">
          Gere legendas, roteiros e copies otimizados para a campanha usando a inteligência Gemini.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-1 min-h-0">
        
        {/* Input Section */}
        <div className="flex flex-col gap-4">
          <div className="bg-white p-6 rounded-xl border border-stone-100 shadow-sm flex-1 flex flex-col">
            <label className="block text-sm font-medium text-stone-700 mb-2">
              O que você precisa criar hoje?
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full flex-1 p-4 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-200 focus:border-orange-400 outline-none resize-none text-stone-700 placeholder-stone-400"
              placeholder="Ex: Escreva uma copy para anúncio de carrossel focado na linha Lace Curves..."
            />
            
            <div className="mt-4 flex flex-wrap gap-2">
              {predefinedPrompts.map((p, i) => (
                <button
                  key={i}
                  onClick={() => setPrompt(p)}
                  className="text-xs bg-stone-50 hover:bg-stone-100 text-stone-600 px-3 py-1.5 rounded-full border border-stone-200 transition-colors"
                >
                  {p}
                </button>
              ))}
            </div>

            <div className="mt-4 flex justify-end">
              <button
                onClick={handleGenerate}
                disabled={isLoading || !prompt.trim()}
                className="flex items-center gap-2 bg-stone-900 text-white px-6 py-2.5 rounded-lg hover:bg-stone-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isLoading ? <RefreshCw className="animate-spin" size={18} /> : <Send size={18} />}
                {isLoading ? "Gerando..." : "Gerar Conteúdo"}
              </button>
            </div>
          </div>
          
           {/* API Key Warning if needed (handled in service but nice to show UI hint if error) */}
           {error && (
             <div className="bg-red-50 text-red-600 p-4 rounded-lg flex items-start gap-3 text-sm">
               <AlertCircle size={18} className="shrink-0 mt-0.5"/>
               {error}
             </div>
           )}
        </div>

        {/* Output Section */}
        <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 flex flex-col relative h-[500px] lg:h-auto overflow-hidden">
          <div className="flex justify-between items-center mb-4">
             <span className="text-sm font-bold text-stone-600 uppercase tracking-wider">Resultado</span>
             {response && (
               <button onClick={copyToClipboard} className="text-stone-500 hover:text-stone-800 transition-colors" title="Copiar">
                 <Copy size={18} />
               </button>
             )}
          </div>
          
          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
            {response ? (
              <div className="prose prose-stone max-w-none text-sm text-stone-800 whitespace-pre-wrap">
                {response}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-stone-400 text-center p-8">
                <Sparkles size={48} className="mb-4 opacity-20" />
                <p>O conteúdo gerado pela IA aparecerá aqui.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
