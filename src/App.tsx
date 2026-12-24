import React, { useState, useEffect, useRef } from 'react';
import { Song, ChordFingering } from './types';
import { DEFAULT_SONGS } from './data/defaultSongs';
import { ChordViewer } from './components/ChordViewer';
import { TabViewer } from './components/TabViewer';
import { TabEditor } from './components/TabEditor';
import { SongEditor } from './components/SongEditor';
import { AutoScroller } from './components/AutoScroller';
import { SongListSidebar } from './components/SongListSidebar';
import { ChordDiagramModal } from './components/ChordDiagramModal';
import { KeySaveModal } from './components/KeySaveModal';
import { LoginModal } from './components/LoginModal';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';
import { AiSongGeneratorModal } from './components/AiSongGeneratorModal';
import { TabPlayerModal } from './components/TabPlayerModal';
import { NewSongModal } from './components/NewSongModal';
import { AdBanner } from './components/AdBanner';
import { transposeChordProContent, transposeSingleChord } from './utils/chordUtils';
import { updateSongSeo } from './utils/seo';
import { isAuthenticated, logout } from './utils/auth';
import { GeneratedSong } from './utils/aiGenerator';
import { Menu, Edit3, Eye, Maximize2, Minimize2, LogIn, LogOut, ShieldCheck, Lock, Info, Music2, Play, Pause, ListMusic } from 'lucide-react';

const STORAGE_KEY = 'guitar_chord_app_songs_v1';
const ACTIVE_SONG_KEY = 'guitar_chord_app_active_song_id';

// Helper to extract song ID from URL path (e.g. /song/song-let-it-be)
const getSongIdFromPath = (): string | null => {
  if (typeof window === 'undefined') return null;
  const match = window.location.pathname.match(/\/song\/([a-zA-Z0-9_-]+)/);
  return match ? match[1] : null;
};

export const App: React.FC = () => {
  // Authentication State
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => isAuthenticated());
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

  // Modals
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState<boolean>(false);
  const [isSidebarAiModalOpen, setIsSidebarAiModalOpen] = useState<boolean>(false);
  const [isTabModalOpen, setIsTabModalOpen] = useState<boolean>(false);
  const [isNewSongModalOpen, setIsNewSongModalOpen] = useState<boolean>(false);

  // Load songs from localStorage and merge new default presets seamlessly
  const [songs, setSongs] = useState<Song[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: Song[] = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Merge in any newly introduced default songs without overwriting user changes
          const existingIds = new Set(parsed.map((s) => s.id));
          const newDefaults = DEFAULT_SONGS.filter((s) => !existingIds.has(s.id));
          return [...parsed, ...newDefaults];
        }
      }
    } catch (e) {
      console.warn('Failed to parse songs from localStorage', e);
    }
    return DEFAULT_SONGS;
  });

  // URL route prioritized activeSongId (default to '' so song list shows first on /)
  const [activeSongId, setActiveSongId] = useState<string>(() => {
    const urlSongId = getSongIdFromPath();
    if (urlSongId && songs.some((s) => s.id === urlSongId)) {
      return urlSongId;
    }
    return '';
  });

  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);
  const [semitones, setSemitones] = useState<number>(0);
  const [fontSize, setFontSize] = useState<number>(17);
  const [isTwoColumn, setIsTwoColumn] = useState<boolean>(false);
  const [fingeringDisplayMode, setFingeringDisplayMode] = useState<'none' | 'top' | 'inline'>(() => {
    try {
      const saved = localStorage.getItem('guitar_app_fingering_display_mode');
      if (saved === 'top' || saved === 'inline' || saved === 'none') return saved;
      if (localStorage.getItem('guitar_app_show_inline_fingering') === 'true') return 'inline';
      return 'none';
    } catch {
      return 'none';
    }
  });
  const [selectedChord, setSelectedChord] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isKeySaveModalOpen, setIsKeySaveModalOpen] = useState<boolean>(false);
  const mainScrollRef = useRef<HTMLElement>(null);

  const requireAuth = (action: () => void) => {
    if (isLoggedIn) {
      action();
    } else {
      setPendingAction(() => action);
      setIsLoginModalOpen(true);
    }
  };

  // Sync songs to localStorage
  const hasLoadedServerRef = useRef(false);

  // Load songs from server on mount (fallback to localStorage)
  useEffect(() => {
    let cancelled = false;
    fetch('/api/songs')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled) return;
        if (data && Array.isArray(data.songs) && data.songs.length > 0) {
          const existingIds = new Set(data.songs.map((s: Song) => s.id));
          const newDefaults = DEFAULT_SONGS.filter((s) => !existingIds.has(s.id));
          setSongs([...data.songs, ...newDefaults]);
        } else if (data && data.songs === null) {
          // Seed server on first run
          fetch('/api/songs', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ songs }),
          }).catch(() => {});
        }
      })
      .catch(() => {
        // Offline or Vite dev server without backend: silently use localStorage
      })
      .finally(() => {
        if (!cancelled) hasLoadedServerRef.current = true;
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(songs));
    } catch (e) {
      console.error('Failed to save songs to localStorage', e);
    }

    if (hasLoadedServerRef.current) {
      fetch('/api/songs', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ songs }),
      }).catch(() => {});
    }
  }, [songs]);

  // Sync activeSongId to LocalStorage, browser URL, and update SEO tags
  useEffect(() => {
    if (activeSong) {
      localStorage.setItem(ACTIVE_SONG_KEY, activeSong.id);
      // Reset semitones transpose when song changes
      setSemitones(0);

      // Update Document Title, OpenGraph, Meta Description, JSON-LD Schema
      updateSongSeo(activeSong);

      // Synchronize browser URL without page reload
      const expectedPath = `/song/${activeSong.id}`;
      if (window.location.pathname !== expectedPath) {
        window.history.pushState({ songId: activeSong.id }, '', expectedPath);
      }
    }
  }, [activeSongId]);

  // Listen for browser back / forward navigation (popstate)
  useEffect(() => {
    const handlePopState = () => {
      const pathId = getSongIdFromPath();
      if (pathId && songs.some((s) => s.id === pathId)) {
        setActiveSongId(pathId);
        setIsEditing(false);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [songs]);

  const activeSong = songs.find((s) => s.id === activeSongId) || songs[0];

  const handleSelectSong = (id: string) => {
    setActiveSongId(id);
    setIsEditing(false);
  };

  const handleCreateNewSong = (newSong: Song) => {
    setSongs([newSong, ...songs]);
    setActiveSongId(newSong.id);
    // 완성된 TAB 악보(기타프로 가져오기 또는 AI 스캔본)는 바로 연주/감상할 수 있도록 뷰어로 진입
    const isReadyTabSong = newSong.sheetType === 'tab' && !!newSong.tabData && newSong.tabData.length > 250;
    setIsEditing(!isReadyTabSong);
  };

  const handleApplySidebarAiGenerated = (generated: GeneratedSong) => {
    const newSong: Song = {
      id: `song-${Date.now()}`,
      title: generated.title || '새 악보',
      artist: generated.artist || '아티스트 미상',
      originalKey: generated.originalKey || 'C',
      capo: generated.capo || 0,
      tempo: generated.tempo,
      content: generated.chordProContent,
      updatedAt: Date.now(),
    };
    setSongs([newSong, ...songs]);
    setActiveSongId(newSong.id);
    setIsEditing(false);
  };

  const handleDeleteSong = (id: string) => {
    const remaining = songs.filter((s) => s.id !== id);
    setSongs(remaining);
    if (activeSongId === id && remaining.length > 0) {
      setActiveSongId(remaining[0].id);
    }
  };

  const handleDuplicateSong = (song: Song) => {
    const dup: Song = {
      ...song,
      id: `song-${Date.now()}`,
      title: `${song.title} (사본)`,
      updatedAt: Date.now(),
    };
    setSongs([dup, ...songs]);
    setActiveSongId(dup.id);
  };

  const handleSaveSong = (updatedSong: Song) => {
    setSongs(songs.map((s) => (s.id === updatedSong.id ? updatedSong : s)));
    setIsEditing(false);
  };

  const handleConfirmOverwriteKey = (newKey: string, newCapo: number) => {
    if (!activeSong) return;

    // Transpose chords in content
    let newContent = transposeChordProContent(activeSong.content, semitones);

    // Update {key: ...} directive if present, or add it
    if (/\{\s*(key|k)\s*:\s*.*?\s*\}/i.test(newContent)) {
      newContent = newContent.replace(/\{\s*(key|k)\s*:\s*.*?\s*\}/i, `{key: ${newKey}}`);
    }

    // Update {capo: ...} directive if present
    if (/\{\s*capo\s*:\s*.*?\s*\}/i.test(newContent)) {
      newContent = newContent.replace(/\{\s*capo\s*:\s*.*?\s*\}/i, `{capo: ${newCapo}}`);
    }

    const updatedSong: Song = {
      ...activeSong,
      originalKey: newKey,
      capo: newCapo,
      content: newContent,
      updatedAt: Date.now(),
    };

    setSongs(songs.map((s) => (s.id === updatedSong.id ? updatedSong : s)));
    setSemitones(0); // Reset transpose since content is now in new key
    setIsKeySaveModalOpen(false);
  };

  const handleConfirmSaveAsNewKey = (newTitle: string, newKey: string, newCapo: number) => {
    if (!activeSong) return;

    let newContent = transposeChordProContent(activeSong.content, semitones);

    if (/\{\s*(title|t)\s*:\s*.*?\s*\}/i.test(newContent)) {
      newContent = newContent.replace(/\{\s*(title|t)\s*:\s*.*?\s*\}/i, `{title: ${newTitle}}`);
    }
    if (/\{\s*(key|k)\s*:\s*.*?\s*\}/i.test(newContent)) {
      newContent = newContent.replace(/\{\s*(key|k)\s*:\s*.*?\s*\}/i, `{key: ${newKey}}`);
    }
    if (/\{\s*capo\s*:\s*.*?\s*\}/i.test(newContent)) {
      newContent = newContent.replace(/\{\s*capo\s*:\s*.*?\s*\}/i, `{capo: ${newCapo}}`);
    }

    const newSong: Song = {
      ...activeSong,
      id: `song-${Date.now()}`,
      title: newTitle,
      originalKey: newKey,
      capo: newCapo,
      content: newContent,
      updatedAt: Date.now(),
    };

    setSongs([newSong, ...songs]);
    setActiveSongId(newSong.id);
    setSemitones(0);
    setIsKeySaveModalOpen(false);
  };

  const handleSaveCustomFingering = (chordName: string, fingering: ChordFingering) => {
    if (!activeSong) return;
    const currentCustom = activeSong.customChords || {};
    const updatedSong: Song = {
      ...activeSong,
      customChords: {
        ...currentCustom,
        [chordName]: fingering,
      },
      updatedAt: Date.now(),
    };
    setSongs(songs.map((s) => (s.id === updatedSong.id ? updatedSong : s)));
  };

  const handleResetCustomFingering = (chordName: string) => {
    if (!activeSong || !activeSong.customChords) return;
    const nextCustom = { ...activeSong.customChords };
    delete nextCustom[chordName];
    const updatedSong: Song = {
      ...activeSong,
      customChords: nextCustom,
      updatedAt: Date.now(),
    };
    setSongs(songs.map((s) => (s.id === updatedSong.id ? updatedSong : s)));
  };

  const handleReplaceChordName = (oldChord: string, newChord: string) => {
    if (!activeSong) return;
    // Replace all instances of [oldChord] in content
    const escapedOld = oldChord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\[${escapedOld}\\]`, 'g');
    const newContent = activeSong.content.replace(regex, `[${newChord}]`);

    // If custom fingerings exist for oldChord, optionally carry it over
    let newCustom = activeSong.customChords ? { ...activeSong.customChords } : undefined;
    if (newCustom && newCustom[oldChord]) {
      newCustom[newChord] = { ...newCustom[oldChord], chord: newChord };
    }

    const updatedSong: Song = {
      ...activeSong,
      content: newContent,
      customChords: newCustom,
      updatedAt: Date.now(),
    };

    setSongs(songs.map((s) => (s.id === updatedSong.id ? updatedSong : s)));
    setSelectedChord(newChord);
  };

  const handleExportSongs = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(songs, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `guitar_chords_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImportSongs = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const imported = JSON.parse(content);
        if (Array.isArray(imported) && imported.length > 0 && imported[0].content) {
          setSongs(imported);
          setActiveSongId(imported[0].id);
          alert(`${imported.length}곡의 악보를 성공적으로 불러왔습니다.`);
        } else {
          alert('올바른 악보 백업 JSON 형식이 아닙니다.');
        }
      } catch (err) {
        alert('파일을 파싱하는 중 오류가 발생했습니다.');
      }
    };
    reader.readAsText(file);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-zinc-900 text-zinc-100">
      {/* Sidebar (Song List) */}
      <SongListSidebar
        songs={songs}
        activeSongId={activeSongId}
        onSelectSong={handleSelectSong}
        onNewSong={() => requireAuth(() => setIsNewSongModalOpen(true))}
        onAiNewSong={() => requireAuth(() => setIsSidebarAiModalOpen(true))}
        onDeleteSong={(id) => requireAuth(() => handleDeleteSong(id))}
        onDuplicateSong={(song) => requireAuth(() => handleDuplicateSong(song))}
        onExportSongs={handleExportSongs}
        onImportSongs={(file) => requireAuth(() => handleImportSongs(file))}
        onOpenPrivacyPolicy={() => setIsPrivacyModalOpen(true)}
        onOpenTabModal={() => setIsTabModalOpen(true)}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Navigation Bar */}
        <header className="h-14 border-b border-zinc-800 bg-zinc-900/80 backdrop-blur-md px-4 flex items-center justify-between shrink-0 z-30">
          <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="p-2 -ml-2 text-zinc-400 hover:text-white rounded-lg md:hidden"
              >
                <Menu className="w-5 h-5" />
              </button>
              {activeSong && (
                <button
                  type="button"
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setIsEditing(false);
                    setActiveSongId('');
                    if (window.location.pathname !== '/') {
                      window.history.pushState({}, '', '/');
                    }
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white text-xs font-semibold flex items-center gap-1 shrink-0"
                  title="노래 목록으로 돌아가기"
                >
                  <ListMusic className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">목록</span>
                </button>
              )}
              {!isEditing && activeSong && activeSong.sheetType !== 'tab' && (
                <button
                  type="button"
                  onClick={() => setIsAutoPlaying((p) => !p)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 shrink-0 transition-colors ${
                    isAutoPlaying
                      ? 'bg-amber-500 text-black hover:bg-amber-400'
                      : 'bg-emerald-600 text-white hover:bg-emerald-500'
                  }`}
                  title={isAutoPlaying ? '자동 스크롤 정지' : '바로 자동 스크롤 시작'}
                >
                  {isAutoPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  <span>{isAutoPlaying ? '정지' : '플레이'}</span>
                </button>
              )}
            <div className="flex items-center gap-2 truncate max-w-[200px] sm:max-w-md">
              {activeSong && (
                <span className={`px-1.5 py-0.5 rounded text-[10px] font-extrabold uppercase shrink-0 ${
                  activeSong.sheetType === 'tab'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                }`}>
                  {activeSong.sheetType === 'tab' ? 'TAB' : '코드'}
                </span>
              )}
              <span className="text-sm font-bold text-white truncate">
                {activeSong ? activeSong.title : '악보를 선택하세요'}
              </span>
              {activeSong && (
                <span className="text-xs text-zinc-400 truncate hidden sm:inline">
                  • {activeSong.artist}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* View / Edit Mode Toggle (Requires Login to Edit) */}
            <button
              onClick={() => {
                if (isEditing) {
                  setIsEditing(false);
                } else {
                  requireAuth(() => setIsEditing(true));
                }
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                isEditing
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                  : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700'
              }`}
            >
              {isEditing ? (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  <span>악보 보기</span>
                </>
              ) : (
                <>
                  {isLoggedIn ? (
                    <Edit3 className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Lock className="w-3.5 h-3.5 text-amber-400" />
                  )}
                  <span>{activeSong?.sheetType === 'tab' ? 'TAB 편집하기' : '코드 편집하기'}</span>
                </>
              )}
            </button>

            {/* Login / Logout Indicator */}
            {isLoggedIn ? (
              <div className="flex items-center gap-1 pl-2 pr-1 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-xs text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline font-semibold text-[11px]">편집권한</span>
                <button
                  onClick={() => {
                    logout();
                    setIsLoggedIn(false);
                    setIsEditing(false);
                  }}
                  title="로그아웃"
                  className="p-1 hover:text-red-400 rounded-lg hover:bg-zinc-800 transition-colors ml-0.5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsLoginModalOpen(true)}
                title="편집자 로그인"
                className="flex items-center gap-1.5 px-2.5 py-1.5 bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 border border-zinc-700 rounded-xl text-xs font-medium transition-all"
              >
                <LogIn className="w-3.5 h-3.5 text-zinc-400" />
                <span className="hidden sm:inline">로그인</span>
              </button>
            )}

            {/* Info / Privacy Policy Button */}
            <button
              onClick={() => setIsPrivacyModalOpen(true)}
              title="서비스 소개 및 개인정보처리방침"
              className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800"
            >
              <Info className="w-4 h-4" />
            </button>

            {/* Fullscreen Button */}
            <button
              onClick={toggleFullscreen}
              title="전체 화면"
              className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 hidden sm:block"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* Scrollable Sheet / Editor Body */}
        <main ref={mainScrollRef as any} className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 relative scrollbar-thin">
          {activeSong ? (
            isEditing ? (
              activeSong.sheetType === 'tab' ? (
                <TabEditor
                  song={activeSong}
                  onSave={handleSaveSong}
                  onCancel={() => setIsEditing(false)}
                />
              ) : (
                <SongEditor
                  song={activeSong}
                  onSave={handleSaveSong}
                  onCancel={() => setIsEditing(false)}
                />
              )
            ) : (
              <>
                {activeSong.sheetType === 'tab' ? (
                  <TabViewer
                    song={activeSong}
                    onStartEdit={() => requireAuth(() => setIsEditing(true))}
                    onOpenTabModal={() => setIsTabModalOpen(true)}
                  />
                ) : (
                  <ChordViewer
                    song={activeSong}
                    semitones={semitones}
                    fontSize={fontSize}
                    isTwoColumn={isTwoColumn}
                    fingeringDisplayMode={fingeringDisplayMode}
                    onChordClick={(chord) => setSelectedChord(chord)}
                    onOpenKeySaveModal={() => requireAuth(() => setIsKeySaveModalOpen(true))}
                    onOpenTabModal={() => setIsTabModalOpen(true)}
                  />
                )}

                {/* Google AdSense / Sponsor Banner Slot */}
                <AdBanner slot="guitar-sheet-bottom" className="max-w-2xl mx-auto" />
              </>
            )
          ) : (
            <div className="max-w-4xl mx-auto py-4 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white">🎸 악보 목록</h2>
                  <p className="text-xs text-zinc-400 mt-0.5">연주할 곡을 선택하세요. (총 {songs.length}곡)</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {songs.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => handleSelectSong(s.id)}
                    className="text-left p-4 rounded-2xl bg-zinc-800/60 hover:bg-zinc-800 border border-zinc-700/70 hover:border-emerald-500/50 transition-all group"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-bold text-white group-hover:text-emerald-400 truncate">
                        {s.title}
                      </span>
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                        s.sheetType === 'tab' ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300'
                      }`}>
                        {s.sheetType === 'tab' ? 'TAB' : '코드'}
                      </span>
                    </div>
                    <div className="text-xs text-zinc-400 truncate">{s.artist}</div>
                    <div className="mt-2 flex items-center gap-2 text-[11px] text-zinc-500">
                      <span>Key: <strong className="text-zinc-300">{s.originalKey || 'C'}</strong></span>
                      {s.capo ? <span>Capo {s.capo}</span> : null}
                      {s.tempo ? <span>{s.tempo} BPM</span> : null}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </main>

        {/* Floating Auto-Scroller & Performance Controls (Only in View Mode for Chord Sheets) */}
        {!isEditing && activeSong && activeSong.sheetType !== 'tab' && (
          <AutoScroller
            scrollContainerRef={mainScrollRef}
            isPlaying={isAutoPlaying}
            onTogglePlay={() => setIsAutoPlaying((p) => !p)}
            tempo={activeSong.tempo}
            semitones={semitones}
            onTranspose={(amount) => setSemitones((prev) => prev + amount)}
            fontSize={fontSize}
            onChangeFontSize={(delta) => setFontSize((prev) => Math.min(28, Math.max(12, prev + delta)))}
            isTwoColumn={isTwoColumn}
            onToggleTwoColumn={() => setIsTwoColumn((prev) => !prev)}
            fingeringDisplayMode={fingeringDisplayMode}
            onCycleFingeringMode={() =>
              setFingeringDisplayMode((prev) => {
                const next = prev === 'none' ? 'top' : prev === 'top' ? 'inline' : 'none';
                try {
                  localStorage.setItem('guitar_app_fingering_display_mode', next);
                } catch {}
                return next;
              })
            }
            onOpenKeySaveModal={() => requireAuth(() => setIsKeySaveModalOpen(true))}
          />
        )}
      </div>

      {/* Chord Diagram & Custom Fingering Popup Modal */}
      <ChordDiagramModal
        chordName={selectedChord}
        currentKey={activeSong ? transposeSingleChord(activeSong.originalKey || 'C', semitones) : 'C'}
        customChords={activeSong?.customChords}
        onClose={() => setSelectedChord(null)}
        onSaveFingering={isEditing ? (chord, fingering) => requireAuth(() => handleSaveCustomFingering(chord, fingering)) : undefined}
        onResetFingering={isEditing ? (chord) => requireAuth(() => handleResetCustomFingering(chord)) : undefined}
        onReplaceChordName={isEditing ? (oldC, newC) => requireAuth(() => handleReplaceChordName(oldC, newC)) : undefined}
      />

      {/* Key Change & Save Modal */}
      {activeSong && (
        <KeySaveModal
          song={activeSong}
          semitones={semitones}
          isOpen={isKeySaveModalOpen}
          onClose={() => setIsKeySaveModalOpen(false)}
          onConfirmOverwrite={handleConfirmOverwriteKey}
          onConfirmSaveAsNew={handleConfirmSaveAsNewKey}
        />
      )}

      {/* Editor Login Modal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => {
          setIsLoginModalOpen(false);
          setPendingAction(null);
        }}
        onSuccess={() => {
          setIsLoggedIn(true);
          setIsLoginModalOpen(false);
          if (pendingAction) {
            pendingAction();
            setPendingAction(null);
          }
        }}
      />

      {/* Privacy Policy & About Service Modal (Required for AdSense) */}
      <PrivacyPolicyModal
        isOpen={isPrivacyModalOpen}
        onClose={() => setIsPrivacyModalOpen(false)}
      />

      {/* New Song Wizard Modal (Chord & TAB) */}
      <NewSongModal
        isOpen={isNewSongModalOpen}
        onClose={() => setIsNewSongModalOpen(false)}
        onCreateSong={handleCreateNewSong}
        isLoggedIn={isLoggedIn}
        onRequireLogin={() => requireAuth(() => {})}
      />

      {/* Interactive TAB Sheet Music & Audio Player Modal */}
      <TabPlayerModal
        isOpen={isTabModalOpen}
        onClose={() => setIsTabModalOpen(false)}
        initialTitle={activeSong?.title}
        initialArtist={activeSong?.artist}
        initialAlphaTex={activeSong?.tabData}
        isLoggedIn={isLoggedIn}
        onRequireLogin={() => requireAuth(() => {})}
      />
    </div>
  );
};
export default App;
