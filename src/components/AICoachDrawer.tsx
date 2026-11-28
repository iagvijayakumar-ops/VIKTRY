import React, { useState } from 'react';
import { useFormaStore } from '../store/formaStore';
import { GoogleGenAI } from '@google/genai';
import { Sparkles, Key, Bot, X, Loader2 } from 'lucide-react';

interface AICoachDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AICoachDrawer: React.FC<AICoachDrawerProps> = ({ isOpen, onClose }) => {
  const { profile, workoutSessions, bodyWeightLogs, cardioSessions } = useFormaStore();
  const [apiKey, setApiKey] = useState(
    localStorage.getItem('vijtry_gemini_key') || localStorage.getItem('viktry_gemini_key') || ''
  );
  const [analysisResult, setAnalysisResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSaveKey = (key: string) => {
    setApiKey(key);
    localStorage.setItem('vijtry_gemini_key', key);
  };

  const handleRunAnalysis = async () => {
    if (!apiKey.trim()) {
      setAnalysisResult(
        'Tip: Paste your free Google Gemini API key above for live AI inference, or use the 100% Free VIJTRY AI Coach Prompt Exporter in Profile to copy/download your Week 1–5 training report.'
      );
      return;
    }

    setIsLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey });
      const promptText = `Act as an elite hypertrophy coach and sports scientist for ${profile.displayName}. Review my VIJTRY training data and give 4 concise, high-impact recommendations on progressive overload, weekly muscle volume landmarks (10-20 sets), and recovery:
      - Athlete Goal: ${profile.primaryGoal}
      - Workouts Logged: ${workoutSessions.length}
      - Cardio Sessions: ${cardioSessions.length}
      - Current Weight: ${bodyWeightLogs[bodyWeightLogs.length - 1]?.weightKg || profile.startingWeightKg} kg`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: promptText
      });

      setAnalysisResult(response.text || 'Analysis completed successfully.');
    } catch (err: any) {
      setAnalysisResult(`Unable to connect: ${err.message || 'Check API key validity.'}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
      <div className="w-full max-w-xl glass-panel p-6 sm:p-8 space-y-6 border border-[#C6FF00]/40 relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-6 right-6 min-w-[40px] min-h-[40px] flex items-center justify-center text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#C6FF00]/20 flex items-center justify-center text-[#C6FF00]">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">VIJTRY In-App AI Coach (100% Free BYOK)</h3>
            <p className="text-xs text-slate-400">
              Direct client-side Gemini analysis for {profile.displayName}.
            </p>
          </div>
        </div>

        <div>
          <label className="text-xs text-slate-400 flex items-center gap-1.5">
            <Key className="w-3.5 h-3.5 text-[#C6FF00]" /> Gemini API Key (Optional · Stored locally in browser)
          </label>
          <input
            type="password"
            placeholder="AIzaSy..."
            value={apiKey}
            onChange={(e) => handleSaveKey(e.target.value)}
            className="w-full mt-1.5 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white font-mono"
          />
        </div>

        <button
          type="button"
          onClick={handleRunAnalysis}
          disabled={isLoading}
          className="w-full min-h-[48px] py-3.5 rounded-2xl bg-[#C6FF00] hover:opacity-90 font-extrabold text-black text-xs flex items-center justify-center gap-2 shadow-lg transition"
        >
          {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          Analyze Week 1–5 Training Data
        </button>

        {analysisResult && (
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2 max-h-60 overflow-y-auto">
            <p className="text-xs font-bold text-[#C6FF00] uppercase tracking-wider">
              VIJTRY Coach Evaluation:
            </p>
            <p className="text-xs text-slate-200 leading-relaxed whitespace-pre-wrap">
              {analysisResult}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
