import React, { useEffect, useState } from 'react';
import { Check, Pencil, Sparkles, UserCheck } from 'lucide-react';
import { normalizePlayerName } from '../utils/playerName';

interface SystemAwakeningNameCardProps {
  playerName: string;
  onConfirmName: (name: string) => void;
  onSkip?: () => void;
  submitLabel?: string;
  skipLabel?: string;
  compact?: boolean;
  darkTheme?: boolean;
  autoFocus?: boolean;
}

export const SystemAwakeningNameCard: React.FC<SystemAwakeningNameCardProps> = ({
  playerName,
  onConfirmName,
  onSkip,
  submitLabel = 'Xác nhận tên',
  skipLabel,
  compact = false,
  darkTheme = false,
  autoFocus = false,
}) => {
  const [draft, setDraft] = useState(playerName);
  const [editing, setEditing] = useState(!playerName.trim());
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setDraft(playerName);
    if (!playerName.trim()) {
      setEditing(true);
    }
  }, [playerName]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = normalizePlayerName(draft);
    if (!cleaned) {
      setErrorMsg('Hãy nhập tên của bạn trước khi xác nhận nhé!');
      return;
    }
    setErrorMsg(null);
    onConfirmName(cleaned);
    setEditing(false);
  };

  if (!editing && playerName.trim()) {
    return (
      <div
        className={`rounded-xl border-2 px-4 py-3 flex flex-wrap items-center justify-between gap-3 ${
          darkTheme
            ? 'bg-emerald-950/85 border-emerald-400 text-emerald-50'
            : 'bg-gradient-to-r from-emerald-50 via-sky-50 to-amber-50/70 border-emerald-300 text-slate-900'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
              darkTheme
                ? 'bg-emerald-500 text-slate-950'
                : 'bg-emerald-600 text-white'
            }`}
          >
            <UserCheck className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <p
              className={`font-mono text-[11px] font-bold ${
                darkTheme ? 'text-emerald-300' : 'text-emerald-700'
              }`}
            >
              HỆ THỐNG ĐÃ ĐỊNH DANH KÝ CHỦ
            </p>
            <p className="text-sm font-semibold truncate">
              Xin chào, <span className="font-bold text-sky-700">{playerName}</span>! Mọi nhân vật sẽ gọi bạn bằng tên này.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setDraft(playerName);
            setErrorMsg(null);
            setEditing(true);
          }}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            darkTheme
              ? 'border-emerald-400/60 bg-slate-900 text-emerald-200 hover:bg-slate-800'
              : 'border-sky-300 bg-white text-sky-800 hover:bg-sky-50'
          }`}
        >
          <Pencil className="w-3.5 h-3.5" />
          <span>Đổi tên</span>
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-xl border-2 ${
        compact ? 'p-4' : 'p-5'
      } space-y-3 shadow-sm ${
        darkTheme
          ? 'bg-slate-900/95 border-emerald-400 text-white shadow-2xl'
          : 'bg-gradient-to-br from-emerald-50 via-sky-50 to-amber-50/70 border-emerald-400 text-slate-900'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p
            className={`font-mono text-[11px] font-bold flex items-center gap-1.5 ${
              darkTheme ? 'text-emerald-300' : 'text-emerald-700'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>HỆ THỐNG THỨC TỈNH · ĐẶT TÊN CỦA BẠN</span>
          </p>
          <p
            className={`text-sm font-semibold mt-1 leading-snug ${
              darkTheme ? 'text-slate-100' : 'text-slate-900'
            }`}
          >
            Bạn muốn Hệ Thống Tri Thức và các nhân vật gọi bạn là gì?
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
        <label htmlFor="player-awakening-name-input" className="sr-only">
          Nhập tên của bạn
        </label>
        <input
          id="player-awakening-name-input"
          type="text"
          maxLength={24}
          autoFocus={autoFocus}
          value={draft}
          onChange={(e) => {
            setDraft(e.target.value);
            if (errorMsg) setErrorMsg(null);
          }}
          placeholder="Nhập tên của bạn (vd: Minh, Lan, Gia Bảo...)"
          className={`flex-1 min-w-0 px-3.5 py-2.5 text-sm rounded-lg border-2 focus:outline-none transition-colors ${
            darkTheme
              ? 'bg-slate-950 border-sky-400/70 text-white placeholder:text-slate-400 focus:border-emerald-400'
              : 'bg-white border-sky-300 text-slate-900 placeholder:text-slate-400 focus:border-emerald-500'
          }`}
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Check className="w-4 h-4" />
          <span>{submitLabel}</span>
        </button>
        {onSkip && skipLabel && (
          <button
            type="button"
            onClick={onSkip}
            className={`inline-flex items-center justify-center px-3.5 py-2.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              darkTheme
                ? 'border-slate-600 text-slate-300 hover:bg-slate-800'
                : 'border-slate-300 text-slate-600 hover:bg-white'
            }`}
          >
            {skipLabel}
          </button>
        )}
      </div>

      {errorMsg && (
        <p className={`text-xs font-medium ${darkTheme ? 'text-amber-300' : 'text-red-600'}`}>
          {errorMsg}
        </p>
      )}
    </form>
  );
};
