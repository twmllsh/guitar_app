import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { Song, ParsedLine, ChordFingering } from '../types';
import { parseChordPro } from '../utils/chordProParser';
import { transposeChordProContent, extractUniqueChords, transposeSingleChord, getPlayKey } from '../utils/chordUtils';
import { playChordByName } from '../utils/guitarAudio';
import { getChordFingering, hasChordInDictionary } from '../utils/chordDiagrams';

interface Props {
  song: Song;
  semitones: number;
  fontSize: number;
  isTwoColumn: boolean;
  fingeringDisplayMode?: 'none' | 'top' | 'inline';
  onChordClick: (chord: string) => void;
  onOpenKeySaveModal?: () => void;
  onOpenTabModal?: () => void;
}

export const ChordViewer: React.FC<Props> = ({
  song,
  semitones,
  fontSize,
  isTwoColumn,
  fingeringDisplayMode = 'none',
  onChordClick,
  onOpenKeySaveModal,
  onOpenTabModal,
}) => {
  const [playingChord, setPlayingChord] = useState<string | null>(null);

  // Transpose content before parsing
  const transposedContent = React.useMemo(() => {
    return transposeChordProContent(song.content, semitones);
  }, [song.content, semitones]);

  const { metadata, lines } = React.useMemo(() => {
    return parseChordPro(transposedContent);
  }, [transposedContent]);

  const uniqueChords = React.useMemo(() => {
    return extractUniqueChords(transposedContent);
  }, [transposedContent]);

  const handlePlayChord = (chord: string) => {
    setPlayingChord(chord);
    playChordByName(chord, song.customChords);
    setTimeout(() => {
      setPlayingChord((prev) => (prev === chord ? null : prev));
    }, 1200);
  };

  return (
    <div className="w-full max-w-5xl mx-auto pb-32">
      {/* Song Header */}
      <div className="mb-6 pb-6 border-b border-zinc-800">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {metadata.title || song.title}
            </h1>
            <p className="text-lg text-emerald-400 font-medium mt-1">
              {metadata.artist || song.artist}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            {/* Key & Capo Badges */}
            <div className="flex items-center gap-1.5">
              <span className="px-3 py-1.5 bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-300 font-medium">
                원곡 Key: <strong className="text-emerald-400">{song.originalKey || 'C'}</strong>
                {semitones !== 0 && (
                  <span className="text-amber-400 font-bold ml-1">
                    → {transposeSingleChord(song.originalKey || 'C', semitones)} ({semitones > 0 ? `+${semitones}` : semitones})
                  </span>
                )}
              </span>

              {semitones !== 0 && onOpenKeySaveModal && (
                <button
                  type="button"
                  onClick={onOpenKeySaveModal}
                  className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold text-xs flex items-center gap-1 shadow transition-all active:scale-95"
                  title="현재 조옮김된 키를 기본키로 저장합니다"
                >
                  <span>💾 이 Key로 저장</span>
                </button>
              )}
            </div>

            {song.capo !== undefined && song.capo > 0 && (
              <span className="px-3 py-1.5 bg-amber-950/40 border border-amber-800/60 rounded-lg text-amber-300 font-medium">
                카포: <strong>{song.capo} 프렛</strong>
                <span className="text-emerald-300 font-bold ml-1.5">
                  ({getPlayKey(song.originalKey || 'C', song.capo)}키 운지)
                </span>
              </span>
            )}

            {song.tempo && (
              <span className="px-3 py-1.5 bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-300 font-medium">
                템포: <strong>{song.tempo} BPM</strong>
              </span>
            )}

            {onOpenTabModal && (
              <button
                type="button"
                onClick={onOpenTabModal}
                className="px-3 py-1.5 bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-amber-500/20 hover:from-amber-500/30 hover:to-orange-500/30 text-amber-300 border border-amber-500/40 rounded-lg font-bold text-xs flex items-center gap-1.5 shadow transition-all active:scale-95"
                title="이 곡의 타브(TAB) 악보 및 실제 기타 사운드 연주 듣기"
              >
                <span>🎸 TAB 악보 & 소리 듣기</span>
              </button>
            )}
          </div>
        </div>

        {/* Unique Chords Quick Bar with Sound Buttons */}
        {uniqueChords.length > 0 && (
          <div className="mt-4 pt-3 border-t border-zinc-800/60 flex items-center gap-2 flex-wrap">
            <span className="text-xs text-zinc-500 font-medium mr-1">사용 코드:</span>
            {uniqueChords.map((chord) => {
              const isPlaying = playingChord === chord;
              return (
                <div
                  key={chord}
                  className="inline-flex items-center bg-zinc-800 hover:bg-zinc-700/80 border border-zinc-700 rounded-lg overflow-hidden transition-all shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => onChordClick(chord)}
                    title={`클릭하여 [${chord}] 운지법 확인`}
                    className="px-2 py-1 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    {chord}
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePlayChord(chord);
                    }}
                    title={`[${chord}] 기타 코드 소리 듣기`}
                    className={`px-1.5 py-1 text-zinc-400 hover:text-amber-400 border-l border-zinc-700/60 transition-colors ${
                      isPlaying ? 'text-amber-400 bg-amber-400/20' : ''
                    }`}
                  >
                    <Volume2 className={`w-3 h-3 ${isPlaying ? 'animate-pulse text-amber-400' : ''}`} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Top Chord Diagrams Bar (when fingeringDisplayMode === 'top') */}
      {fingeringDisplayMode === 'top' && uniqueChords.length > 0 && (
        <div className="mb-6 p-3.5 bg-zinc-900/80 border border-zinc-800 rounded-2xl">
          <div className="text-xs font-semibold text-zinc-400 mb-2.5 flex items-center justify-between">
            <span>이 곡에 사용된 코드 운지법</span>
            {semitones !== 0 && (
              <span className="text-[11px] text-amber-400/90">조옮김됨 (사전에 있는 코드만 표시)</span>
            )}
          </div>
          <div className="flex flex-wrap gap-2.5">
            {uniqueChords
              .filter((chord) => (semitones !== 0 ? hasChordInDictionary(chord) : true))
              .map((chord) => {
                const f = getChordFingering(chord, semitones === 0 ? song.customChords : undefined);
                if (!f) return null;
                return (
                  <button
                    key={chord}
                    type="button"
                    onClick={() => onChordClick(chord)}
                    className="flex flex-col items-center p-2 rounded-xl bg-zinc-950/70 border border-zinc-800 hover:border-emerald-500/50 transition-colors"
                    title={`[${chord}] 운지법 자세히 보기`}
                  >
                    <span className="text-xs font-bold text-emerald-400 mb-1">{chord}</span>
                    <InlineChordDiagramSvg fingering={f} />
                  </button>
                );
              })}
          </div>
        </div>
      )}

      {/* Sheet Content Area */}
      <div 
        className={`transition-all duration-150 ${
          isTwoColumn ? 'columns-1 md:columns-2 gap-8' : ''
        }`}
        style={{ fontSize: `${fontSize}px` }}
      >
        {lines.map((line, lineIndex) => (
          <LineRenderer 
            key={lineIndex} 
            line={line} 
            onChordClick={onChordClick} 
            onPlayChord={handlePlayChord}
            playingChord={playingChord}
            showInlineFingering={fingeringDisplayMode === 'inline'}
            customChords={semitones === 0 ? song.customChords : undefined}
          />
        ))}
      </div>
    </div>
  );
};

const InlineChordDiagramSvg: React.FC<{ fingering: ChordFingering }> = ({ fingering }) => {
  const numericFrets = fingering.frets.filter((f): f is number => typeof f === 'number' && f > 0);
  const rawBase = fingering.baseFret || 1;
  const maxFret = numericFrets.length > 0 ? Math.max(...numericFrets) : rawBase;
  const minFret = numericFrets.length > 0 ? Math.min(...numericFrets) : rawBase;
  const baseFret = maxFret - rawBase >= 5 ? minFret : rawBase;

  return (
    <svg viewBox="0 0 120 155" className="w-8 h-10 select-none shrink-0">
      {fingering.frets.map((fret, i) => {
        const x = 18 + i * 16;
        if (fret === 'x') {
          return (
            <text key={i} x={x} y="14" textAnchor="middle" fill="#ef4444" fontSize="11" fontWeight="bold">
              ✕
            </text>
          );
        }
        if (fret === 0) {
          return <circle key={i} cx={x} cy="11" r="3.2" fill="none" stroke="#a1a1aa" strokeWidth="1.8" />;
        }
        return null;
      })}
      <line
        x1="18"
        y1="22"
        x2="98"
        y2="22"
        stroke={baseFret > 1 ? '#71717a' : '#ffffff'}
        strokeWidth={baseFret > 1 ? 1.5 : 3}
      />
      {baseFret > 1 && (
        <text x="5" y="37" fill="#38bdf8" fontSize="10" fontWeight="bold">
          {baseFret}fr
        </text>
      )}
      {[1, 2, 3, 4, 5].map((f) => (
        <line key={f} x1="18" y1={22 + f * 22} x2="98" y2={22 + f * 22} stroke="#52525b" strokeWidth="1.2" />
      ))}
      {[0, 1, 2, 3, 4, 5].map((s) => (
        <line key={s} x1={18 + s * 16} y1="22" x2={18 + s * 16} y2="132" stroke="#71717a" strokeWidth="1.2" />
      ))}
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
      {fingering.frets.map((fret, i) => {
        if (typeof fret !== 'number' || fret === 0) return null;
        const rel = fret - baseFret + 1;
        if (rel < 1 || rel > 5) return null;
        const x = 18 + i * 16;
        const y = 22 + (rel - 0.5) * 22;
        return <circle key={i} cx={x} cy={y} r="6" fill="#38bdf8" />;
      })}
    </svg>
  );
};

const LineRenderer: React.FC<{
  line: ParsedLine;
  onChordClick: (c: string) => void;
  onPlayChord: (c: string) => void;
  playingChord: string | null;
  showInlineFingering?: boolean;
  customChords?: Song['customChords'];
}> = ({ line, onChordClick, onPlayChord, playingChord, showInlineFingering, customChords }) => {
  if (line.type === 'empty') {
    return <div className="h-6" />;
  }

  if (line.type === 'comment') {
    return (
      <div className="my-3 text-sm font-semibold tracking-wide text-zinc-400 bg-zinc-800/40 border-l-2 border-emerald-500 px-3 py-1 rounded-r inline-block">
        {line.comment}
      </div>
    );
  }

  if (line.type === 'lyric' && line.items) {
    return (
      <div className="flex flex-wrap items-end my-1 leading-relaxed">
        {line.items.map((item, itemIdx) => {
          const isPlaying = Boolean(item.chord && playingChord === item.chord);
          return (
            <div key={itemIdx} className="inline-flex flex-col group relative mr-0.5 max-w-full">
              {/* Chord Line (Top) */}
              <div className={`${showInlineFingering ? 'min-h-10 items-end' : 'h-6 items-center'} select-none flex`}>
                {item.chord ? (
                  <div className="inline-flex items-center gap-0.5 group/chord">
                    <button
                      type="button"
                      onClick={() => onChordClick(item.chord!)}
                      className="font-bold text-emerald-400 hover:text-emerald-300 hover:underline cursor-pointer px-0.5 text-[0.88em] tracking-tight transition-transform active:scale-95"
                      title={`[${item.chord}] 운지법 확인`}
                    >
                      {item.chord}
                    </button>
                    {showInlineFingering && (() => {
                      const f = getChordFingering(item.chord!, customChords);
                      if (!f) return null;
                      return (
                        <button
                          type="button"
                          onClick={() => onChordClick(item.chord!)}
                          className="inline-flex items-center p-0.5 rounded bg-zinc-900/80 border border-zinc-700/70 hover:border-sky-500/60 transition-colors"
                          title={`[${item.chord}] 운지법 수정`}
                        >
                          <InlineChordDiagramSvg fingering={f} />
                        </button>
                      );
                    })()}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onPlayChord(item.chord!);
                      }}
                      className={`p-0.5 rounded transition-all active:scale-90 ${
                        isPlaying
                          ? 'text-amber-400 bg-amber-400/20 scale-110'
                          : 'text-zinc-500 hover:text-amber-400 hover:bg-zinc-800/80 opacity-70 group-hover/chord:opacity-100'
                      }`}
                      title={`[${item.chord}] 기타 코드 소리 듣기`}
                    >
                      <Volume2 className={`w-2.5 h-2.5 ${isPlaying ? 'animate-pulse text-amber-400' : ''}`} />
                    </button>
                  </div>
                ) : (
                  <span className="invisible text-[0.88em]">-</span>
                )}
              </div>

              {/* Lyric Line (Bottom) */}
              <div className="text-zinc-100 whitespace-pre-wrap break-words font-normal tracking-wide">
                {item.lyric || '\u00A0'}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return null;
};
