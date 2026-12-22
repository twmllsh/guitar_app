import React, { useState, useMemo } from 'react';
import { X, Search, Volume2, Plus, Sliders, Trash2, Edit2 } from 'lucide-react';
import { ChordFingering } from '../types';
import {
  getAllChordNames,
  getChordVoicings,
  getBuiltInVoicingCount,
  isOpenChordFingering,
  saveGlobalCustomVoicing,
  deleteGlobalCustomVoicing,
  renameGlobalCustomVoicing,
} from '../utils/chordDiagrams';
import { playChordFingering, playGuitarString } from '../utils/guitarAudio';

interface Props {
  isOpen: boolean;
  customChords?: Record<string, ChordFingering>;
  onClose: () => void;
  onInsertChord?: (chordName: string, selectedFingering?: ChordFingering) => void;
  onSelectForEdit?: (chordName: string) => void;
}

const ROOTS = [
  '전체',
  'C',
  'C#/Db',
  'D',
  'D#/Eb',
  'E',
  'F',
  'F#/Gb',
  'G',
  'G#/Ab',
  'A',
  'A#/Bb',
  'B',
] as const;

function matchesRootFilter(chordName: string, rootFilter: (typeof ROOTS)[number]): boolean {
  if (rootFilter === '전체') return true;
  const match = chordName.match(/^([A-G][b#]?)/);
  if (!match) return false;
  const chordRoot = match[1];
  if (rootFilter.includes('/')) {
    return rootFilter.split('/').includes(chordRoot);
  }
  return chordRoot === rootFilter;
}

const MiniChordSvg: React.FC<{ fingering: ChordFingering }> = ({ fingering }) => {
  const numericFrets = fingering.frets.filter((f): f is number => typeof f === 'number' && f > 0);
  const rawBase = fingering.baseFret || 1;
  const maxFret = numericFrets.length > 0 ? Math.max(...numericFrets) : rawBase;
  const minFret = numericFrets.length > 0 ? Math.min(...numericFrets) : rawBase;
  const baseFret = maxFret - rawBase >= 5 ? minFret : rawBase;

  return (
    <svg viewBox="0 0 120 155" className="w-24 h-auto select-none">
      {/* Open / Mute indicators */}
      {fingering.frets.map((fret, i) => {
        const x = 18 + i * 16;
        if (fret === 'x') {
          return (
            <text key={i} x={x} y="14" textAnchor="middle" fill="#ef4444" fontSize="10" fontWeight="bold">
              ✕
            </text>
          );
        }
        if (fret === 0) {
          return <circle key={i} cx={x} cy="11" r="3.2" fill="none" stroke="#a1a1aa" strokeWidth="1.6" />;
        }
        return null;
      })}

      {/* Nut or base fret */}
      <line
        x1="18"
        y1="22"
        x2="98"
        y2="22"
        stroke={baseFret > 1 ? '#71717a' : '#ffffff'}
        strokeWidth={baseFret > 1 ? 1.5 : 3}
      />
      {baseFret > 1 && (
        <text x="6" y="37" fill="#38bdf8" fontSize="9" fontWeight="bold">
          {baseFret}fr
        </text>
      )}

      {/* Fret lines (5 frets) */}
      {[1, 2, 3, 4, 5].map((f) => (
        <line key={f} x1="18" y1={22 + f * 22} x2="98" y2={22 + f * 22} stroke="#52525b" strokeWidth="1" />
      ))}

      {/* String lines */}
      {[0, 1, 2, 3, 4, 5].map((s) => (
        <line key={s} x1={18 + s * 16} y1="22" x2={18 + s * 16} y2="132" stroke="#71717a" strokeWidth="1" />
      ))}

      {/* Barre */}
      {fingering.barre && (
        <rect
          x={18 + (6 - fingering.barre.fromString) * 16 - 5}
          y={22 + (fingering.barre.fret - baseFret + 0.5) * 22 - 5}
          width={(fingering.barre.fromString - fingering.barre.toString) * 16 + 10}
          height="10"
          rx="5"
          fill="#38bdf8"
        />
      )}

      {/* Finger dots */}
      {fingering.frets.map((fret, i) => {
        if (typeof fret !== 'number' || fret === 0) return null;
        const rel = fret - baseFret + 1;
        if (rel < 1 || rel > 5) return null;
        const x = 18 + i * 16;
        const y = 22 + (rel - 0.5) * 22;
        return <circle key={i} cx={x} cy={y} r="5.5" fill="#38bdf8" />;
      })}
    </svg>
  );
};

export const ChordDictionaryModal: React.FC<Props> = ({
  isOpen,
  customChords,
  onClose,
  onInsertChord,
  onSelectForEdit,
}) => {
  const [search, setSearch] = useState('');
  const [selectedRoot, setSelectedRoot] = useState<(typeof ROOTS)[number]>('전체');
  const [openOnly, setOpenOnly] = useState(false);
  const [voicingIndexMap, setVoicingIndexMap] = useState<Record<string, number>>({});
  const [refreshTick, setRefreshTick] = useState(0);

  // New custom chord/voicing creator state
  const [showCreator, setShowCreator] = useState(false);
  const [newChordName, setNewChordName] = useState('');
  const [newVoicingLabel, setNewVoicingLabel] = useState('');
  const [newFrets, setNewFrets] = useState<(number | 'x')[]>(['x', 0, 2, 2, 1, 0]);
  const [newBaseFret, setNewBaseFret] = useState(1);
  const [newIsOpen, setNewIsOpen] = useState(true);

  const handleToggleCreatorOpenMute = (strIdx: number) => {
    const next = [...newFrets];
    if (next[strIdx] === 'x') {
      next[strIdx] = 0;
      playGuitarString(strIdx, 0);
    } else {
      next[strIdx] = 'x';
    }
    setNewFrets(next);
  };

  const handleSelectCreatorFret = (strIdx: number, relFret: number) => {
    const absFret = newBaseFret + relFret - 1;
    const next = [...newFrets];
    if (next[strIdx] === absFret) {
      next[strIdx] = 0;
      playGuitarString(strIdx, 0);
    } else {
      next[strIdx] = absFret;
      playGuitarString(strIdx, absFret);
    }
    setNewFrets(next);
  };

  const handleSaveNewChord = () => {
    const cleanName = newChordName.trim();
    if (!cleanName) return;
    saveGlobalCustomVoicing(cleanName, {
      chord: cleanName,
      frets: [...newFrets],
      baseFret: newBaseFret,
      label: newVoicingLabel.trim() || (newIsOpen ? '오픈 코드' : '커스텀 폼'),
      isOpen: newIsOpen,
    });
    setShowCreator(false);
    setNewChordName('');
    setNewVoicingLabel('');
    setRefreshTick((t) => t + 1);
  };

  const allChords = useMemo(() => {
    const names = Array.from(new Set([...getAllChordNames(), ...Object.keys(customChords || {})]));
    return names.filter((name) => {
      if (!matchesRootFilter(name, selectedRoot)) return false;
      if (search.trim() && !name.toLowerCase().includes(search.trim().toLowerCase())) return false;
      if (openOnly) {
        const voicings = getChordVoicings(name);
        const hasOpen = voicings.some((v) => isOpenChordFingering(v));
        if (!hasOpen) return false;
      }
      return true;
    });
  }, [selectedRoot, search, openOnly, customChords, refreshTick]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-zinc-900 border border-zinc-700 rounded-2xl w-full max-w-4xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/90">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              🎸 전체 코드 운지법 사전
              <span className="text-xs font-normal px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                오픈 코드 &amp; 보이싱 지원
              </span>
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              코드 다이어그램을 확인하고 소리를 들어보거나 악보에 바로 삽입할 수 있습니다.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filters */}
        <div className="px-5 py-3 border-b border-zinc-800 bg-zinc-950/50 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[180px]">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="코드 검색 (예: F, Cadd9, Bm7)..."
              className="w-full pl-9 pr-3 py-1.5 bg-zinc-900 border border-zinc-700 rounded-lg text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-sky-500"
            />
          </div>

          <div className="flex items-center gap-1 flex-wrap">
            {ROOTS.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setSelectedRoot(r)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                  selectedRoot === r
                    ? 'bg-sky-600 text-white'
                    : 'bg-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-700'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-1.5 text-xs text-zinc-300 cursor-pointer select-none px-2.5 py-1.5 rounded-lg bg-zinc-800/80 border border-zinc-700">
            <input
              type="checkbox"
              checked={openOnly}
              onChange={(e) => setOpenOnly(e.target.checked)}
              className="rounded accent-emerald-500"
            />
            <span>오픈 코드만</span>
          </label>

          <button
            type="button"
            onClick={() => setShowCreator((v) => !v)}
            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-1 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>새 코드/운지법 추가</span>
          </button>
        </div>

        {/* Inline Custom Chord / Voicing Creator */}
        {showCreator && (
          <div className="px-5 py-4 border-b border-zinc-800 bg-zinc-900/95 flex flex-col sm:flex-row items-center gap-4">
            <div className="flex-1 w-full space-y-2.5">
              <div className="flex flex-wrap gap-2">
                <input
                  type="text"
                  value={newChordName}
                  onChange={(e) => {
                    const val = e.target.value;
                    setNewChordName(val);
                    setSelectedRoot('전체');
                    setSearch(val);
                  }}
                  placeholder="코드명 (예: Cmaj9, G, F#m11)"
                  className="flex-1 min-w-[140px] px-3 py-1.5 bg-zinc-950 border border-zinc-700 rounded-lg text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500"
                />
                <input
                  type="text"
                  value={newVoicingLabel}
                  onChange={(e) => setNewVoicingLabel(e.target.value)}
                  placeholder="보이싱 이름 (예: 내 오픈 폼)"
                  className="flex-1 min-w-[140px] px-3 py-1.5 bg-zinc-950 border border-zinc-700 rounded-lg text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <span>시작 프렛:</span>
                <button
                  type="button"
                  onClick={() => setNewBaseFret((b) => Math.max(1, b - 1))}
                  className="px-2 py-0.5 rounded bg-zinc-800 hover:bg-zinc-700 text-white"
                >
                  -
                </button>
                <span className="font-bold text-sky-400 w-6 text-center">{newBaseFret}fr</span>
                <button
                  type="button"
                  onClick={() => setNewBaseFret((b) => Math.min(12, b + 1))}
                  className="px-2 py-0.5 rounded bg-zinc-800 hover:bg-zinc-700 text-white"
                >
                  +
                </button>
                <label className="flex items-center gap-1 ml-2 text-emerald-300 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={newIsOpen}
                    onChange={(e) => setNewIsOpen(e.target.checked)}
                    className="rounded accent-emerald-500"
                  />
                  <span>오픈 코드로 등록</span>
                </label>
                <button
                  type="button"
                  onClick={() => playChordFingering(newFrets, 28, 0.45)}
                  className="ml-auto px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1 hover:bg-amber-500/30"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>미리듣기</span>
                </button>
                <button
                  type="button"
                  onClick={handleSaveNewChord}
                  disabled={!newChordName.trim()}
                  className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white font-bold"
                >
                  저장하기
                </button>
              </div>
            </div>

            {/* Interactive Mini Fretboard (5 frets) */}
            <svg viewBox="0 0 140 150" className="w-32 h-auto select-none shrink-0 bg-zinc-950/60 rounded-xl p-1 border border-zinc-800">
              {newFrets.map((fret, i) => {
                const x = 20 + i * 20;
                return (
                  <g key={i} className="cursor-pointer" onClick={() => handleToggleCreatorOpenMute(i)}>
                    <rect x={x - 9} y="2" width="18" height="18" fill="transparent" />
                    {fret === 'x' && (
                      <text x={x} y="15" textAnchor="middle" fill="#ef4444" fontSize="11" fontWeight="bold">✕</text>
                    )}
                    {fret === 0 && (
                      <circle cx={x} cy="11" r="3.5" fill="none" stroke="#a1a1aa" strokeWidth="1.8" />
                    )}
                  </g>
                );
              })}
              <line x1="20" y1="22" x2="120" y2="22" stroke={newBaseFret > 1 ? '#71717a' : '#ffffff'} strokeWidth={newBaseFret > 1 ? 1.5 : 3} />
              {newBaseFret > 1 && (
                <text x="5" y="37" fill="#38bdf8" fontSize="9" fontWeight="bold">
                  {newBaseFret}fr
                </text>
              )}
              {[1, 2, 3, 4, 5].map((f) => (
                <line key={f} x1="20" y1={22 + f * 22} x2="120" y2={22 + f * 22} stroke="#52525b" strokeWidth="1" />
              ))}
              {[0, 1, 2, 3, 4, 5].map((s) => (
                <line key={s} x1={20 + s * 20} y1="22" x2={20 + s * 20} y2="132" stroke="#71717a" strokeWidth="1" />
              ))}
              {[0, 1, 2, 3, 4, 5].map((s) =>
                [1, 2, 3, 4, 5].map((rel) => {
                  const abs = newBaseFret + rel - 1;
                  const active = newFrets[s] === abs;
                  const x = 20 + s * 20;
                  const y = 22 + (rel - 0.5) * 22;
                  return (
                    <g key={`${s}-${rel}`} className="cursor-pointer" onClick={() => handleSelectCreatorFret(s, rel)}>
                      <rect x={x - 9} y={y - 10} width="18" height="20" fill="transparent" />
                      {active && <circle cx={x} cy={y} r="6" fill="#10b981" />}
                    </g>
                  );
                })
              )}
            </svg>
          </div>
        )}

        {/* Grid */}
        <div className="flex-1 overflow-y-auto p-5">
          {allChords.length === 0 ? (
            <div className="text-center py-12 text-zinc-500 text-sm">
              조건에 맞는 코드가 없습니다.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {allChords.map((name) => {
                const voicings = getChordVoicings(name);
                const builtInCount = getBuiltInVoicingCount(name);
                const custom = customChords?.[name];
                const idx = voicingIndexMap[name];
                const selectedIdx = typeof idx === 'number' ? idx : 0;
                const activeFingering =
                  typeof idx === 'number'
                    ? voicings[idx] || voicings[0]
                    : custom || voicings[0];
                if (!activeFingering) return null;

                const isCustomGlobalSelected = selectedIdx >= builtInCount;
                const customGlobalIndex = selectedIdx - builtInCount;

                const isOpen = isOpenChordFingering(activeFingering);

                return (
                  <div
                    key={name}
                    className="bg-zinc-800/60 border border-zinc-700/70 rounded-xl p-3 flex flex-col items-center hover:border-zinc-500 transition-colors"
                  >
                    <div className="w-full flex items-center justify-between mb-1">
                      <span className="font-bold text-base text-white">{name}</span>
                      <div className="flex items-center gap-1">
                        {isOpen && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-medium">
                            Open
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => playChordFingering(activeFingering.frets, 28, 0.45)}
                          className="p-1 rounded-md bg-zinc-700/70 hover:bg-amber-500/20 text-amber-400 transition-colors"
                          title="소리 듣기"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <MiniChordSvg fingering={activeFingering} />

                    {voicings.length > 1 && (
                      <div className="w-full flex items-center justify-center gap-1 mt-1 flex-wrap">
                        {voicings.map((v, vIdx) => {
                          const isSelected =
                            JSON.stringify(activeFingering.frets) === JSON.stringify(v.frets) &&
                            (activeFingering.baseFret || 1) === (v.baseFret || 1);
                          return (
                            <button
                              key={vIdx}
                              type="button"
                              onClick={() =>
                                setVoicingIndexMap((prev) => ({ ...prev, [name]: vIdx }))
                              }
                              className={`px-1.5 py-0.5 rounded text-[10px] border transition-colors ${
                                isSelected
                                  ? 'bg-sky-500/20 text-sky-300 border-sky-500/50'
                                  : 'bg-zinc-900/60 text-zinc-400 border-zinc-700 hover:text-zinc-200'
                              }`}
                            >
                              {v.label || `폼${vIdx + 1}`}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    <div className="w-full flex items-center gap-1.5 mt-2.5">
                      {onInsertChord && (
                        <button
                          type="button"
                          onClick={() => {
                            onInsertChord(name, activeFingering);
                            onClose();
                          }}
                          className="flex-1 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>삽입</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setNewChordName(name);
                          setNewVoicingLabel('');
                          setNewFrets([...activeFingering.frets]);
                          setNewBaseFret(activeFingering.baseFret || 1);
                          setNewIsOpen(isOpenChordFingering(activeFingering));
                          setShowCreator(true);
                        }}
                        className="px-2 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/40 text-emerald-300 border border-emerald-500/30 text-[11px] font-semibold transition-colors"
                        title="이 코드의 다른 운지법 추가"
                      >
                        +폼
                      </button>
                      {isCustomGlobalSelected && (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              const nextName = window.prompt(`"${name}" 운지법의 새 코드명을 입력하세요:`, name);
                              if (nextName && nextName.trim() && nextName.trim() !== name) {
                                renameGlobalCustomVoicing(name, customGlobalIndex, nextName.trim());
                                setVoicingIndexMap((prev) => ({ ...prev, [name]: 0 }));
                                setRefreshTick((t) => t + 1);
                              }
                            }}
                            className="p-1.5 rounded-lg bg-zinc-700 hover:bg-sky-600/40 text-sky-300 transition-colors"
                            title="선택한 커스텀 운지법의 코드명 변경"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              deleteGlobalCustomVoicing(name, customGlobalIndex);
                              setVoicingIndexMap((prev) => ({ ...prev, [name]: 0 }));
                              setRefreshTick((t) => t + 1);
                            }}
                            className="p-1.5 rounded-lg bg-zinc-700 hover:bg-red-600/40 text-red-300 transition-colors"
                            title="선택한 커스텀 운지법 삭제"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}
                      {onSelectForEdit && (
                        <button
                          type="button"
                          onClick={() => onSelectForEdit(name)}
                          className="p-1.5 rounded-lg bg-zinc-700 hover:bg-zinc-600 text-zinc-200 transition-colors"
                          title="운지법 커스텀 설정"
                        >
                          <Sliders className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
