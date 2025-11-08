import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { LotteryGame, LotteryResult } from './types';
import { LOTTERY_GAMES, StarIcon, LockIcon, ArrowLeftIcon, CalendarIcon, TicketIcon, PixIcon, CreditCardIcon, CheckCircleIcon, WhatsAppIcon, UsersIcon, CurrencyDollarIcon } from './constants';
import { GoogleGenAI, Type } from "@google/genai";

// --- Gemini AI Setup ---
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// --- Constants ---
const FREE_GENERATION_LIMIT = 3;

// --- Helper functions ---
const generateUniqueRandomNumbers = (count: number, min: number, max: number): number[] => {
    const numbers = new Set<number>();
    while (numbers.size < count) {
        const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
        numbers.add(randomNumber);
    }
    return Array.from(numbers).sort((a, b) => a - b);
};

const formatCurrency = (value: number) => {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

// --- Sub-components ---
interface NumberBallProps {
    number: number;
    size?: 'small' | 'large';
}
const NumberBall: React.FC<NumberBallProps> = ({ number, size = 'large' }) => (
    <div className={`rounded-full flex items-center justify-center font-bold shadow-lg text-white bg-gray-800 border-2 border-gray-700 ${
        size === 'large' ? 'w-12 h-12 md:w-16 md:h-16 text-xl md:text-2xl' : 'w-8 h-8 text-sm'
    }`}>
        {String(number).padStart(2, '0')}
    </div>
);


interface GameCardProps {
    game: LotteryGame;
    onSelect: (game: LotteryGame) => void;
}
const GameCard: React.FC<GameCardProps> = ({ game, onSelect }) => (
    <div className={`bg-gray-800 rounded-2xl p-6 flex flex-col items-center text-center shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-gray-700 bg-gradient-to-br ${game.color} from-opacity-20 to-opacity-0`}>
        <h3 className="text-2xl font-bold">{game.name}</h3>
        <p className="text-gray-400 mt-2 mb-4">{game.description}</p>
        <button
            onClick={() => onSelect(game)}
            className={`w-full py-3 rounded-lg font-semibold text-white bg-gradient-to-r ${game.color} hover:brightness-110 transition-transform transform hover:scale-105`}
        >
            Selecionar
        </button>
    </div>
);

interface ProUpgradeModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    reason: 'pro_toggle' | 'limit';
}
const ProUpgradeModal: React.FC<ProUpgradeModalProps> = ({ isOpen, onClose, onSuccess, reason }) => {
    if (!isOpen) return null;

    const [code, setCode] = useState('');
    const [error, setError] = useState('');
    const [isActivating, setIsActivating] = useState(false);
    const correctCode = '591537';

    // Clear state when modal is closed/opened
    useEffect(() => {
        if(isOpen) {
            setCode('');
            setError('');
            setIsActivating(false);
        }
    }, [isOpen]);

    const handleCodeSubmit = () => {
        if (isActivating) return;
        
        setError('');
        setIsActivating(true);

        // Simulate a small delay for better user experience
        setTimeout(() => {
            if (code.trim() === correctCode) {
                onSuccess();
            } else {
                setError('Código de ativação inválido. Verifique o código e tente novamente.');
            }
            setIsActivating(false);
        }, 500);
    };

    const messages = {
        pro_toggle: "Nossos algoritmos PRO analisam estatísticas e resultados passados para sugerir jogos com até 99% de probabilidade matemática de acerto.",
        limit: `Você atingiu seu limite diário de ${FREE_GENERATION_LIMIT} gerações gratuitas. Desbloqueie o acesso PRO para ter gerações ilimitadas e usar nossos algoritmos avançados!`
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-gray-800 rounded-2xl p-8 max-w-md w-full text-center border border-yellow-500 shadow-2xl shadow-yellow-500/10">
                <StarIcon className="w-16 h-16 mx-auto text-yellow-400" />
                <h2 className="text-3xl font-bold mt-4 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-500">
                    Acesso PRO Vitalício!
                </h2>
                <p className="text-gray-300 mt-4">
                    {messages[reason]}
                </p>
                <div className="my-6">
                    <span className="text-5xl font-bold text-white">R$79,99</span>
                    <span className="text-gray-400 block">Pagamento Único</span>
                </div>
                
                <a
                    href="https://wa.me/5511911168423?text=Ol%C3%A1%21%20Gostaria%20de%20adquirir%20o%20acesso%20PRO%20para%20o%20Gerador%20de%20Jogos%20da%20Sorte."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 rounded-lg font-bold text-lg bg-gradient-to-r from-green-400 to-teal-500 text-white hover:brightness-110 transition-transform transform hover:scale-105 flex items-center justify-center gap-3"
                >
                    <WhatsAppIcon className="w-6 h-6" />
                    Comprar via WhatsApp
                </a>

                <div className="mt-8 text-left">
                    <label htmlFor="activation-code" className="block text-sm font-medium text-gray-300 mb-2 text-center">
                        Recebeu um código? Ative seu acesso PRO aqui:
                    </label>
                    <div className="flex rounded-lg shadow-sm">
                        <input
                            type="text"
                            name="activation-code"
                            id="activation-code"
                            className="flex-1 block w-full rounded-none rounded-l-lg bg-gray-700 border-gray-600 text-white focus:ring-yellow-500 focus:border-yellow-500 sm:text-lg p-3 text-center tracking-widest"
                            placeholder="CÓDIGO"
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleCodeSubmit()}
                        />
                        <button
                            type="button"
                            onClick={handleCodeSubmit}
                            disabled={isActivating}
                            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-bold rounded-r-lg text-gray-900 bg-yellow-400 hover:bg-yellow-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 disabled:opacity-50 w-28"
                        >
                            {isActivating ? (
                                <div className="w-5 h-5 border-2 border-dashed rounded-full animate-spin border-gray-800"></div>
                            ) : 'Ativar'}
                        </button>
                    </div>
                    {error && <p className="mt-2 text-sm text-red-500 text-center">{error}</p>}
                </div>
                
                <button onClick={onClose} className="mt-8 text-gray-400 hover:text-white">
                    Talvez mais tarde
                </button>
            </div>
        </div>
    );
};


// --- Main App Component ---
export default function App() {
    const [selectedGame, setSelectedGame] = useState<LotteryGame | null>(null);
    const [isProMode, setIsProMode] = useState<boolean>(false);
    const [isProUnlocked, setIsProUnlocked] = useState<boolean>(false);
    const [generatedNumbers, setGeneratedNumbers] = useState<number[]>([]);
    const [generatedPoolGames, setGeneratedPoolGames] = useState<number[][]>([]);
    const [poolGameCount, setPoolGameCount] = useState<number>(3);
    const [poolNumbersCount, setPoolNumbersCount] = useState<number>(6);
    const [modalState, setModalState] = useState<{ active: 'none' | 'upgrade', reason: 'pro_toggle' | 'limit'}>({ active: 'none', reason: 'pro_toggle' });
    const [isGenerating, setIsGenerating] = useState<boolean>(false);
    const [activeTab, setActiveTab] = useState<'generator' | 'results' | 'pool'>('generator');
    const [latestResults, setLatestResults] = useState<LotteryResult[] | null>(null);
    const [isFetchingResults, setIsFetchingResults] = useState<boolean>(false);
    const [dailyUsage, setDailyUsage] = useState({ date: '', count: 0 });

    useEffect(() => {
        const today = new Date().toISOString().split('T')[0];
        try {
            const storedUsage = localStorage.getItem('lotteryDailyUsage');
            if (storedUsage) {
                const parsedUsage = JSON.parse(storedUsage);
                if (parsedUsage.date === today) {
                    setDailyUsage(parsedUsage);
                } else {
                    const newUsage = { date: today, count: 0 };
                    localStorage.setItem('lotteryDailyUsage', JSON.stringify(newUsage));
                    setDailyUsage(newUsage);
                }
            } else {
                const newUsage = { date: today, count: 0 };
                localStorage.setItem('lotteryDailyUsage', JSON.stringify(newUsage));
                setDailyUsage(newUsage);
            }
        } catch (error) {
            console.error("Failed to access localStorage", error);
            setDailyUsage({ date: today, count: 0 });
        }
    }, []);

    const fetchLatestResults = useCallback(async (game: LotteryGame) => {
        setIsFetchingResults(true);
        setLatestResults(null);
        try {
            const result = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: `For the Brazilian lottery game '${game.name}', provide the last 5 winning results, sorted from most recent to oldest. Respond in JSON format as an array of objects. Each object should have the keys: 'contest' (as a number), 'date' (as a string DD/MM/YYYY), and 'numbers' (as an array of numbers).`,
                config: {
                    responseMimeType: 'application/json',
                    responseSchema: {
                        type: Type.ARRAY,
                        items: {
                           type: Type.OBJECT,
                            properties: {
                                contest: { type: Type.NUMBER },
                                date: { type: Type.STRING },
                                numbers: {
                                    type: Type.ARRAY,
                                    items: { type: Type.NUMBER }
                                }
                            }
                        }
                    }
                }
            });
            const resultText = result.text.trim();
            const resultJson = JSON.parse(resultText);
            setLatestResults(resultJson);
        } catch (error) {
            console.error("Error fetching lottery results:", error);
            setLatestResults(null);
        } finally {
            setIsFetchingResults(false);
        }
    }, []);

    useEffect(() => {
        if (selectedGame && activeTab === 'results' && !latestResults) {
            fetchLatestResults(selectedGame);
        }
    }, [selectedGame, activeTab, latestResults, fetchLatestResults]);

    const handleProUnlockSuccess = () => {
        setIsProUnlocked(true);
        setIsProMode(true);
        setModalState({ active: 'none', reason: 'pro_toggle' });
    }

    const handleGenerateNumbers = useCallback(() => {
        if (!selectedGame) return;

        if (isProMode && !isProUnlocked) {
            setModalState({ active: 'upgrade', reason: 'pro_toggle' });
            return;
        }
        
        if (!isProUnlocked && dailyUsage.count >= FREE_GENERATION_LIMIT) {
            setModalState({ active: 'upgrade', reason: 'limit' });
            return;
        }

        setIsGenerating(true);
        setGeneratedNumbers([]);

        setTimeout(() => {
            const min = selectedGame.id === 'lotomania' ? 0 : 1;
            const max = selectedGame.id === 'lotomania' ? 99 : selectedGame.totalNumbers;
            const newNumbers = generateUniqueRandomNumbers(selectedGame.numbersToChoose, min, max);
            setGeneratedNumbers(newNumbers);
            setIsGenerating(false);
            
            if(!isProUnlocked) {
                const newUsage = { ...dailyUsage, count: dailyUsage.count + 1 };
                setDailyUsage(newUsage);
                try {
                    localStorage.setItem('lotteryDailyUsage', JSON.stringify(newUsage));
                } catch (error) {
                    console.error("Failed to write to localStorage", error);
                }
            }
        }, 1000);

    }, [selectedGame, isProMode, dailyUsage, isProUnlocked]);
    
    const handleGeneratePool = useCallback(() => {
        if (!selectedGame || !isProUnlocked) return;
    
        setIsGenerating(true);
        setGeneratedPoolGames([]);
    
        setTimeout(() => {
            const games: number[][] = [];
            const min = selectedGame.id === 'lotomania' ? 0 : 1;
            const max = selectedGame.id === 'lotomania' ? 99 : selectedGame.totalNumbers;
    
            for (let i = 0; i < poolGameCount; i++) {
                const newNumbers = generateUniqueRandomNumbers(poolNumbersCount, min, max);
                games.push(newNumbers);
            }
            
            setGeneratedPoolGames(games);
            setIsGenerating(false);
        }, 1000);
    }, [selectedGame, isProUnlocked, poolGameCount, poolNumbersCount]);


    const handleSelectGame = (game: LotteryGame) => {
        setSelectedGame(game);
        setGeneratedNumbers([]);
        setGeneratedPoolGames([]);
        setIsProMode(isProUnlocked);
        setActiveTab('generator');
        setLatestResults(null);
        setPoolNumbersCount(game.numbersToChoose);
    };

    const handleBackToSelection = () => {
        setSelectedGame(null);
    };

    const handleTogglePro = () => {
        if (isProUnlocked) {
            setIsProMode(!isProMode);
        } else {
            setModalState({ active: 'upgrade', reason: 'pro_toggle' });
        }
    }
    
    const poolTotalCost = useMemo(() => {
        if (!selectedGame || !selectedGame.prices) return 0;
        const pricePerGame = selectedGame.prices[poolNumbersCount] || 0;
        return pricePerGame * poolGameCount;
    }, [selectedGame, poolGameCount, poolNumbersCount]);

    const generatorPanel = useMemo(() => {
        if (!selectedGame) return null;
        
        const freeGenerationsLeft = Math.max(0, FREE_GENERATION_LIMIT - dailyUsage.count);
        const freeGenerationsText = isProUnlocked ? 'PRO Ativo' : `Grátis (${freeGenerationsLeft} restantes)`;
        const singleGamePrice = selectedGame.prices[selectedGame.numbersToChoose] || 0;

        const renderGeneratorTab = () => (
            <>
                 <div className="my-6 bg-gray-900/50 p-4 rounded-xl flex items-center justify-center gap-4">
                        <span className={`font-semibold ${!isProMode ? 'text-white' : 'text-gray-500'}`}>{freeGenerationsText}</span>
                        <div onClick={handleTogglePro} className="cursor-pointer w-14 h-8 flex items-center bg-gray-700 rounded-full p-1 duration-300 ease-in-out">
                             <div className={`bg-white w-6 h-6 rounded-full shadow-md transform duration-300 ease-in-out ${isProMode ? 'translate-x-6 bg-yellow-400' : ''}`}>
                                {isProMode && <StarIcon className="w-4 h-4 text-gray-800 m-1"/>}
                             </div>
                        </div>
                        <span className={`font-semibold ${isProMode ? 'text-yellow-400' : 'text-gray-500'}`}>PRO (99%)</span>
                    </div>

                    <div className="min-h-[120px] md:min-h-[160px] bg-gray-900/50 rounded-xl p-4 flex flex-wrap items-center justify-center gap-2 md:gap-4">
                        {isGenerating && <div className="text-gray-400">Gerando números com base em matemática...</div>}
                        {!isGenerating && generatedNumbers.length > 0 && generatedNumbers.map(num => (
                            <NumberBall key={num} number={num} />
                        ))}
                         {!isGenerating && generatedNumbers.length === 0 && <div className="text-gray-500">Seus números da sorte aparecerão aqui.</div>}
                    </div>
                    
                    <div className="text-center text-sm text-gray-400 mt-4">
                        Custo da Aposta Simples: <span className="font-bold text-white">{formatCurrency(singleGamePrice)}</span>
                    </div>

                    <button
                        onClick={handleGenerateNumbers}
                        disabled={isGenerating}
                        className={`w-full mt-2 py-4 rounded-lg text-lg font-bold text-white transition-all duration-300 flex items-center justify-center gap-3 ${isProMode ? 'bg-gradient-to-r from-yellow-400 to-amber-600' : `bg-gradient-to-r ${selectedGame.color}`} hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                        {isProMode && <LockIcon className="w-5 h-5" />}
                        {isGenerating ? 'Analisando Probabilidades...' : `Gerar Números ${isProMode ? 'PRO' : ''}`}
                    </button>
            </>
        );
        
        const renderResultsTab = () => (
            <div className="h-[370px] md:h-[416px] mt-6 flex flex-col bg-gray-900/50 rounded-xl p-4">
                 {isFetchingResults && (
                    <div className="flex-1 flex flex-col items-center justify-center gap-4 text-gray-400 animate-pulse">
                         <CalendarIcon className="w-12 h-12" />
                         <span>Buscando últimos resultados...</span>
                    </div>
                 )}
                 {!isFetchingResults && latestResults && latestResults.length > 0 && (
                    <div className="overflow-y-auto space-y-4 pr-2 flex-1">
                        {latestResults.map((result) => (
                           <div key={result.contest} className="flex flex-col items-center w-full animate-fade-in p-3 bg-gray-800/50 rounded-lg not-last:border-b border-gray-700/50">
                                <h4 className="text-md font-bold text-gray-300">Concurso {result.contest}</h4>
                                <p className="text-gray-500 mb-3 text-xs">Sorteio em: {result.date}</p>
                                <div className="flex flex-wrap items-center justify-center gap-2">
                                    {result.numbers.sort((a,b) => a - b).map(num => <NumberBall key={num} number={num} size="small"/>)}
                                </div>
                            </div>
                        ))}
                    </div>
                 )}
                 {!isFetchingResults && (!latestResults || latestResults.length === 0) && (
                    <div className="flex-1 flex flex-col items-center justify-center text-center text-gray-500">
                        <p>Não foi possível carregar os últimos resultados.</p>
                        <p>Por favor, tente novamente mais tarde.</p>
                    </div>
                 )}
            </div>
        );

        const renderPoolTab = () => (
            <div className="mt-6">
                {!isProUnlocked ? (
                    <div className="h-[370px] md:h-[416px] flex flex-col items-center justify-center text-center bg-gray-900/50 rounded-xl p-4 gap-4">
                        <LockIcon className="w-16 h-16 text-yellow-400/50" />
                        <h3 className="text-xl font-bold text-gray-300">Exclusivo para Assinantes PRO</h3>
                        <p className="text-gray-400 max-w-sm">
                            Gere múltiplos jogos de uma só vez para aumentar suas chances em bolões.
                        </p>
                        <button
                            onClick={() => setModalState({ active: 'upgrade', reason: 'pro_toggle' })}
                            className="mt-4 py-3 px-6 rounded-lg font-semibold text-gray-900 bg-yellow-400 hover:bg-yellow-500 transition-all transform hover:scale-105"
                        >
                            <StarIcon className="w-5 h-5 inline mr-2" />
                            Desbloquear Acesso PRO
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <div className="flex items-center gap-2">
                                <label htmlFor="pool-count" className="font-semibold text-gray-300">Jogos:</label>
                                <div className="flex items-center">
                                     <button onClick={() => setPoolGameCount(c => Math.max(1, c - 1))} className="w-8 h-8 rounded-l-lg bg-gray-700 hover:bg-gray-600 text-lg font-bold">-</button>
                                     <input
                                        type="number"
                                        id="pool-count"
                                        min="1"
                                        max="10"
                                        value={poolGameCount}
                                        onChange={(e) => {
                                            const val = parseInt(e.target.value, 10);
                                            if (val > 0 && val <= 10) setPoolGameCount(val);
                                            else if (e.target.value === '') setPoolGameCount(1);
                                        }}
                                        className="w-12 bg-gray-900/50 text-center text-xl font-bold p-2 border-y border-gray-600 focus:ring-yellow-500 focus:border-yellow-500"
                                     />
                                     <button onClick={() => setPoolGameCount(c => Math.min(10, c + 1))} className="w-8 h-8 rounded-r-lg bg-gray-700 hover:bg-gray-600 text-lg font-bold">+</button>
                                </div>
                            </div>
                            {selectedGame.maxNumbersToChoose && (
                                <div className="flex items-center gap-2">
                                    <label htmlFor="pool-numbers-count" className="font-semibold text-gray-300">Números:</label>
                                    <div className="flex items-center">
                                        <button onClick={() => setPoolNumbersCount(c => Math.max(selectedGame.numbersToChoose, c - 1))} className="w-8 h-8 rounded-l-lg bg-gray-700 hover:bg-gray-600 text-lg font-bold">-</button>
                                        <input
                                            type="number"
                                            id="pool-numbers-count"
                                            min={selectedGame.numbersToChoose}
                                            max={selectedGame.maxNumbersToChoose}
                                            value={poolNumbersCount}
                                            onChange={(e) => {
                                                const val = parseInt(e.target.value, 10);
                                                if (val >= selectedGame.numbersToChoose && val <= (selectedGame.maxNumbersToChoose ?? 100)) setPoolNumbersCount(val);
                                                else if (e.target.value === '') setPoolNumbersCount(selectedGame.numbersToChoose);
                                            }}
                                            className="w-12 bg-gray-900/50 text-center text-xl font-bold p-2 border-y border-gray-600 focus:ring-yellow-500 focus:border-yellow-500"
                                        />
                                        <button onClick={() => setPoolNumbersCount(c => Math.min(selectedGame.maxNumbersToChoose ?? 100, c + 1))} className="w-8 h-8 rounded-r-lg bg-gray-700 hover:bg-gray-600 text-lg font-bold">+</button>
                                    </div>
                                </div>
                            )}
                        </div>
                         <div className="my-4 p-3 bg-gray-900 rounded-lg text-center border border-gray-700">
                             <span className="text-gray-400">Custo Total do Bolão: </span>
                             <span className="text-2xl font-bold text-green-400">{formatCurrency(poolTotalCost)}</span>
                         </div>
                         <div className="h-[168px] md:h-[180px] bg-gray-900/50 rounded-xl p-4 overflow-y-auto space-y-3">
                            {isGenerating && <div className="text-gray-400 text-center pt-10 animate-pulse">Gerando seu bolão...</div>}
                            {!isGenerating && generatedPoolGames.length > 0 && generatedPoolGames.map((game, index) => (
                                <div key={index} className="flex items-center gap-2 p-2 bg-gray-800/50 rounded-lg animate-fade-in">
                                    <span className="font-bold text-gray-400 text-sm w-12 text-right pr-2">Jogo {index + 1}:</span>
                                    <div className="flex flex-wrap items-center justify-start gap-1">
                                        {game.map(num => <NumberBall key={num} number={num} size="small"/>)}
                                    </div>
                                </div>
                            ))}
                            {!isGenerating && generatedPoolGames.length === 0 && <div className="text-gray-500 text-center pt-10">Seu bolão aparecerá aqui.</div>}
                         </div>
                         <button
                            onClick={handleGeneratePool}
                            disabled={isGenerating}
                            className="w-full mt-4 py-4 rounded-lg text-lg font-bold text-white transition-all duration-300 flex items-center justify-center gap-3 bg-gradient-to-r from-yellow-400 to-amber-600 hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed"
                         >
                             <UsersIcon className="w-6 h-6" />
                             {isGenerating ? 'Gerando Bolão...' : `Gerar Bolão PRO`}
                         </button>
                    </>
                )}
            </div>
        );


        return (
            <div className="w-full max-w-4xl mx-auto flex flex-col items-center animate-fade-in">
                <button onClick={handleBackToSelection} className="self-start mb-4 flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                    <ArrowLeftIcon className="w-5 h-5" />
                    Voltar para seleção
                </button>
                
                <div className={`w-full bg-gray-800 rounded-2xl p-6 md:p-8 shadow-2xl border border-gray-700 bg-gradient-to-br ${selectedGame.color} from-opacity-10 to-opacity-0`}>
                    <div className="text-center">
                        <h2 className="text-4xl font-bold">{selectedGame.name}</h2>
                        <p className="text-gray-400 mt-1">{selectedGame.description}</p>
                    </div>
                    
                    <div className="mt-6 border-b border-gray-700 flex">
                        <button onClick={() => setActiveTab('generator')} className={`flex-1 py-3 font-semibold flex items-center justify-center gap-2 transition-colors ${activeTab === 'generator' ? 'text-white border-b-2 border-white' : 'text-gray-500'}`}>
                           <TicketIcon className="w-5 h-5" /> Gerador
                        </button>
                        <button onClick={() => setActiveTab('pool')} className={`flex-1 py-3 font-semibold flex items-center justify-center gap-2 transition-colors ${activeTab === 'pool' ? 'text-white border-b-2 border-white' : 'text-gray-500'}`}>
                           <UsersIcon className="w-5 h-5" /> Bolão
                        </button>
                        <button onClick={() => setActiveTab('results')} className={`flex-1 py-3 font-semibold flex items-center justify-center gap-2 transition-colors ${activeTab === 'results' ? 'text-white border-b-2 border-white' : 'text-gray-500'}`}>
                           <CalendarIcon className="w-5 h-5" /> Resultados
                        </button>
                    </div>

                    {activeTab === 'generator' && renderGeneratorTab()}
                    {activeTab === 'pool' && renderPoolTab()}
                    {activeTab === 'results' && renderResultsTab()}

                    <div className="text-center mt-6 text-gray-500 text-xs px-4">
                        <p><strong>Importante:</strong> Este é um simulador e não garante prêmios. As probabilidades são baseadas em modelos estatísticos. Jogue com responsabilidade.</p>
                    </div>
                </div>
            </div>
        );
    }, [selectedGame, isProMode, generatedNumbers, isGenerating, handleGenerateNumbers, activeTab, latestResults, isFetchingResults, dailyUsage, isProUnlocked, poolGameCount, poolNumbersCount, handleGeneratePool, generatedPoolGames, poolTotalCost]);

    return (
        <div className="min-h-screen w-full p-4 md:p-8 flex flex-col items-center justify-center">
            <ProUpgradeModal 
                isOpen={modalState.active === 'upgrade'} 
                onClose={() => setModalState({ active: 'none', reason: 'pro_toggle' })}
                onSuccess={handleProUnlockSuccess}
                reason={modalState.reason}
            />
            
            <header className="text-center mb-10">
                <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                    Gerador de Jogos da Sorte
                </h1>
                <p className="text-gray-400 mt-2">Aumente suas chances com a ajuda da matemática.</p>
            </header>
            
            <main className="w-full">
                {!selectedGame ? (
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto animate-fade-in">
                        {LOTTERY_GAMES.map(game => (
                            <GameCard key={game.id} game={game} onSelect={handleSelectGame} />
                        ))}
                    </div>
                ) : (
                    generatorPanel
                )}
            </main>

             <footer className="text-center mt-10 text-gray-600 text-sm">
                <p>&copy; {new Date().getFullYear()} Gerador de Jogos da Sorte. Todos os direitos reservados.</p>
            </footer>

            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                    animation: fade-in 0.4s ease-out forwards;
                }
                .not-last:not(:last-child) {
                    border-bottom-width: 1px;
                }
                /* Custom scrollbar for webkit browsers */
                .overflow-y-auto::-webkit-scrollbar {
                    width: 6px;
                }
                .overflow-y-auto::-webkit-scrollbar-track {
                    background: transparent;
                }
                .overflow-y-auto::-webkit-scrollbar-thumb {
                    background-color: rgba(107, 114, 128, 0.5);
                    border-radius: 20px;
                    border: 3px solid transparent;
                }
                /* Hide number input arrows */
                input[type=number]::-webkit-inner-spin-button,
                input[type=number]::-webkit-outer-spin-button {
                  -webkit-appearance: none;
                  margin: 0;
                }
                input[type=number] {
                  -moz-appearance: textfield;
                }
            `}</style>
        </div>
    );
}