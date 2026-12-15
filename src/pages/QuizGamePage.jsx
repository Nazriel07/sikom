import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Cpu,
  Gamepad2,
  Heart,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import ActionButton from '../components/ActionButton';
import BentoCard from '../components/BentoCard';
import { QUIZ_QUESTIONS } from '../data/siskomData';

const QUESTION_SECONDS = 45;
const MAX_LIVES = 3;
const POINTS_PER_CORRECT = 50;

const SIDEBAR_ITEMS = [
  { id: 'definisi', label: 'A. Definisi Sistem Komputer', badge: '✓', isDone: true },
  { id: 'hardware', label: 'B. Hardware (Simulasi 3D)', action: 'simulasi' },
  { id: 'software', label: 'C. Perangkat Lunak (Software)', meta: '4 tipe' },
  { id: 'brainware', label: 'D. Pengguna (Brainware)', meta: '4 peran' },
];

function DiagnosticIllustration({ visualType }) {
  if (visualType === 'cpu') {
    return (
      <svg viewBox="0 0 180 92" className="h-auto w-full max-w-[150px]" fill="none" aria-hidden="true">
        <rect x="44" y="10" width="92" height="72" rx="14" fill="#291D1A" stroke="#A6331B" strokeWidth="2" />
        <rect x="64" y="24" width="52" height="44" rx="10" fill="#160B09" stroke="#F29D89" strokeWidth="2" />
        <circle cx="90" cy="46" r="11" fill="#A6331B" fillOpacity="0.35" stroke="#F29D89" strokeWidth="1.5" />
        <circle cx="90" cy="46" r="4" fill="#FBE3DE" />
        <path
          d="M66 4v6M82 4v6M98 4v6M114 4v6M66 82v6M82 82v6M98 82v6M114 82v6M34 30h10M34 46h10M34 62h10M136 30h10M136 46h10M136 62h10"
          stroke="#F29D89"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (visualType === 'psu') {
    return (
      <svg viewBox="0 0 180 92" className="h-auto w-full max-w-[150px]" fill="none" aria-hidden="true">
        <rect x="24" y="12" width="132" height="68" rx="12" fill="#291D1A" stroke="#F29D89" strokeWidth="2" />
        <circle cx="64" cy="46" r="22" fill="#160B09" stroke="#A6331B" strokeWidth="2" />
        <path d="M98 30h42M98 46h42M98 62h30" stroke="#F29D89" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M66 34l-8 12h8l-2 12 10-14h-8l0-10z" fill="#F59E0B" />
      </svg>
    );
  }

  if (visualType === 'ssd') {
    return (
      <svg viewBox="0 0 180 92" className="h-auto w-full max-w-[150px]" fill="none" aria-hidden="true">
        <rect x="16" y="22" width="148" height="48" rx="10" fill="#291D1A" stroke="#A6331B" strokeWidth="2" />
        <rect x="34" y="34" width="32" height="24" rx="5" fill="#160B09" stroke="#F29D89" strokeWidth="1.8" />
        <rect x="74" y="34" width="32" height="24" rx="5" fill="#160B09" stroke="#A6331B" strokeWidth="1.8" />
        <path d="M120 38h28M120 48h20" stroke="#F29D89" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="24" cy="46" r="4" fill="#AEEECB" />
      </svg>
    );
  }

  if (visualType === 'gpu') {
    return (
      <svg viewBox="0 0 180 92" className="h-auto w-full max-w-[150px]" fill="none" aria-hidden="true">
        <rect x="14" y="16" width="152" height="56" rx="12" fill="#291D1A" stroke="#A6331B" strokeWidth="2" />
        <circle cx="58" cy="44" r="18" fill="#160B09" stroke="#F29D89" strokeWidth="2" />
        <circle cx="114" cy="44" r="18" fill="#160B09" stroke="#A6331B" strokeWidth="2" />
        <circle cx="58" cy="44" r="5" fill="#F29D89" />
        <circle cx="114" cy="44" r="5" fill="#A6331B" />
        <path d="M36 72v8M56 72v8M76 72v8M96 72v8M116 72v8" stroke="#F29D89" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  if (visualType === 'io') {
    return (
      <svg viewBox="0 0 180 92" className="h-auto w-full max-w-[150px]" fill="none" aria-hidden="true">
        <rect x="20" y="16" width="60" height="44" rx="8" fill="#291D1A" stroke="#A6331B" strokeWidth="2" />
        <rect x="100" y="16" width="60" height="44" rx="8" fill="#291D1A" stroke="#F29D89" strokeWidth="2" />
        <path d="M32 32h36M32 42h24" stroke="#FFF8F6" strokeWidth="2" strokeLinecap="round" />
        <circle cx="130" cy="38" r="10" fill="#160B09" stroke="#F29D89" strokeWidth="2" />
        <path d="M80 38h20" stroke="#F29D89" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M40 72h100" stroke="#A6331B" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (visualType === 'binary') {
    return (
      <svg viewBox="0 0 180 92" className="h-auto w-full max-w-[150px]" fill="none" aria-hidden="true">
        <rect x="14" y="18" width="152" height="56" rx="12" fill="#291D1A" stroke="#A6331B" strokeWidth="2" />
        <rect x="28" y="30" width="26" height="32" rx="6" fill="#160B09" stroke="#F29D89" strokeWidth="1.8" />
        <rect x="60" y="30" width="26" height="32" rx="6" fill="#160B09" stroke="#A6331B" strokeWidth="1.8" />
        <rect x="92" y="30" width="26" height="32" rx="6" fill="#160B09" stroke="#F29D89" strokeWidth="1.8" />
        <rect x="124" y="30" width="26" height="32" rx="6" fill="#160B09" stroke="#A6331B" strokeWidth="1.8" />
        <path d="M41 39v14M105 39v14" stroke="#F29D89" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="73" cy="46" r="5" stroke="#AEEECB" strokeWidth="2.4" />
        <circle cx="137" cy="46" r="5" stroke="#AEEECB" strokeWidth="2.4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 180 84" className="h-auto w-full max-w-[150px]" fill="none" aria-hidden="true">
      <rect x="6" y="10" width="168" height="58" rx="10" fill="#291D1A" stroke="#A6331B" strokeWidth="2" />
      <rect x="18" y="20" width="24" height="32" rx="4" fill="#160B09" stroke="#F29D89" strokeWidth="1.6" />
      <rect x="50" y="20" width="24" height="32" rx="4" fill="#160B09" stroke="#A6331B" strokeWidth="1.6" />
      <rect x="82" y="20" width="24" height="32" rx="4" fill="#160B09" stroke="#A6331B" strokeWidth="1.6" />
      <rect x="114" y="20" width="24" height="32" rx="4" fill="#160B09" stroke="#A6331B" strokeWidth="1.6" />
      <path d="M148 24h14M148 34h14M148 44h10" stroke="#F29D89" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M20 68v8M32 68v8M44 68v8M56 68v8M68 68v8M80 68v8M104 68v8M116 68v8M128 68v8M140 68v8M152 68v8M164 68v8"
        stroke="#F29D89"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function QuizGamePage({ onBack, onGoToSimulation, onEarnXp }) {
  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isChecked, setIsChecked] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [lives, setLives] = useState(MAX_LIVES);
  const [timeLeft, setTimeLeft] = useState(QUESTION_SECONDS);
  const [finished, setFinished] = useState(false);

  const totalQuestions = QUIZ_QUESTIONS.length;
  const q = QUIZ_QUESTIONS[index];
  const formattedTime = `00:${String(timeLeft).padStart(2, '0')}`;
  const optionLetters = ['A', 'B', 'C', 'D'];

  useEffect(() => {
    if (finished || isChecked) return undefined;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setTimedOut(true);
          setIsChecked(true);
          setStreak(0);
          setLives((currLives) => Math.max(0, currLives - 1));
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [index, finished, isChecked]);

  const handleSelectOption = (optIdx) => {
    if (isChecked) return;
    setSelectedOption(optIdx);
  };

  const handleCheckAnswer = () => {
    if (selectedOption === null || isChecked) return;
    setIsChecked(true);

    if (selectedOption === q.answerIndex) {
      const nextStreak = streak + 1;
      setQuizScore((prev) => prev + POINTS_PER_CORRECT);
      setCorrectCount((prev) => prev + 1);
      setStreak(nextStreak);
      setBestStreak((prev) => Math.max(prev, nextStreak));
      onEarnXp(POINTS_PER_CORRECT);
    } else {
      setStreak(0);
      setLives((prev) => Math.max(0, prev - 1));
    }
  };

  const advanceQuestion = () => {
    if (lives <= 0 || index + 1 >= totalQuestions) {
      setFinished(true);
      return;
    }
    setIndex((prev) => prev + 1);
    setSelectedOption(null);
    setIsChecked(false);
    setTimedOut(false);
    setTimeLeft(QUESTION_SECONDS);
  };

  const handleRestart = () => {
    setIndex(0);
    setSelectedOption(null);
    setIsChecked(false);
    setTimedOut(false);
    setQuizScore(0);
    setCorrectCount(0);
    setStreak(0);
    setBestStreak(0);
    setLives(MAX_LIVES);
    setTimeLeft(QUESTION_SECONDS);
    setFinished(false);
  };

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-6 sm:px-6 lg:px-12 lg:py-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Sidebar: Daftar Materi & Status Pemain */}
        <aside className="flex flex-col gap-5 lg:col-span-4">
          <BentoCard className="flex flex-col gap-4 p-5">
            <div>
              <span className="text-[10px] font-bold tracking-wider text-[#A6331B] uppercase">
                MODUL MULTIMEDIA
              </span>
              <h2 className="mt-1 text-base font-extrabold text-[#251916] sm:text-lg">
                Daftar Materi Sistem Komputer
              </h2>
            </div>

            <nav className="flex flex-col gap-2">
              {SIDEBAR_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.action === 'simulasi') onGoToSimulation();
                  }}
                  className="flex items-center justify-between gap-2 rounded-xl border border-[#F0DBD7] bg-white px-3.5 py-2.5 text-left text-xs font-semibold text-[#251916] transition hover:border-[#A6331B]/50 hover:bg-[#FFF8F6]"
                >
                  <span className="truncate">{item.label}</span>
                  {item.isDone ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1E7E4C]" />
                  ) : item.meta ? (
                    <span className="shrink-0 font-mono text-[10px] text-[#6E5E5A]">{item.meta}</span>
                  ) : (
                    <Cpu className="h-4 w-4 shrink-0 text-[#A6331B]" />
                  )}
                </button>
              ))}

              <div className="flex items-center justify-between gap-2 rounded-xl border border-[#8CE0B4] bg-[#AEEECB] px-3.5 py-2.5 text-xs font-extrabold text-[#14532D]">
                <span>Game Kuis: Tebak Siskom!</span>
                <Gamepad2 className="h-4 w-4 shrink-0" />
              </div>
            </nav>
          </BentoCard>

          <BentoCard className="flex flex-col gap-3 p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-[#251916] sm:text-base">Status Pemain</h2>
              <Trophy className="h-4 w-4 text-[#A6331B]" />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-[#F0DBD7] bg-[#FFF8F6] p-3">
                <div className="text-[10px] font-semibold text-[#6E5E5A]">Skor Saat Ini</div>
                <div className="mt-1 font-mono text-base font-extrabold text-[#A6331B]">
                  {quizScore} pts
                </div>
              </div>
              <div className="rounded-xl border border-[#F0DBD7] bg-[#FFF8F6] p-3">
                <div className="text-[10px] font-semibold text-[#6E5E5A]">Streak</div>
                <div className="mt-1 font-mono text-base font-extrabold text-[#1E7E4C]">
                  {streak}x
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-[#F0DBD7] bg-[#FFF8F6] px-3.5 py-2.5">
              <span className="text-xs font-semibold text-[#6E5E5A]">Nyawa Kuis</span>
              <div className="flex items-center gap-1">
                {Array.from({ length: MAX_LIVES }).map((_, heartIdx) => (
                  <Heart
                    key={heartIdx}
                    className={`h-4 w-4 ${
                      heartIdx < lives
                        ? 'fill-[#A6331B] text-[#A6331B]'
                        : 'text-[#D5CAC7]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </BentoCard>
        </aside>

        {/* Right Main Workspace */}
        <section className="flex flex-col gap-4 lg:col-span-8">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#6E5E5A]">
              <button type="button" onClick={onBack} className="hover:text-[#A6331B]">
                Beranda
              </button>
              <span>/</span>
              <span className="font-bold text-[#251916]">Lab Interaktif &amp; Game Kuis</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#251916] sm:text-[28px]">
              Simulasi Siklus Multimedia &amp; Game Kuis Siskom
            </h1>
          </div>

          {/* Horizontal Mode Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onGoToSimulation}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F0DBD7] bg-[#FFF0EE] px-4 py-2 text-xs font-bold text-[#251916] transition hover:border-[#A6331B]/50"
            >
              <Cpu className="h-3.5 w-3.5 text-[#A6331B]" /> Simulasi PC 3D
            </button>
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F0DBD7] bg-[#FFF0EE] px-4 py-2 text-xs font-bold text-[#251916] transition hover:border-[#A6331B]/50"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#A6331B]" /> Kembali ke Beranda
            </button>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A6331B] px-4 py-2 text-xs font-bold text-white shadow-xs">
              <Gamepad2 className="h-3.5 w-3.5" /> Game Kuis ({totalQuestions} Soal)
            </span>
          </div>

          {finished ? (
            <BentoCard className="flex flex-col items-center gap-5 p-6 text-center sm:p-8">
              <span className="flex h-14 w-14 items-center justify-center rounded-3xl bg-[#FFE9E5] text-[#A6331B] sm:h-16 sm:w-16">
                <Trophy className="h-7 w-7 sm:h-8 sm:w-8" />
              </span>
              <div className="flex flex-col gap-1.5">
                <h2 className="text-xl font-extrabold text-[#251916] sm:text-2xl">
                  {lives === 0 ? 'Nyawa Habis — Sesi Selesai!' : 'Kuis Selesai!'}
                </h2>
                <p className="text-xs text-[#6E5E5A] sm:text-sm">
                  Kamu menjawab benar <strong className="text-[#251916]">{correctCount}</strong> dari{' '}
                  {totalQuestions} soal dengan total <strong className="text-[#A6331B]">{quizScore} XP</strong>.
                </p>
              </div>

              <div className="grid w-full max-w-xl grid-cols-3 gap-2 sm:gap-3">
                <div className="rounded-2xl border border-[#F0DBD7] bg-[#FFF8F6] p-3 sm:p-4">
                  <div className="text-[11px] font-semibold text-[#6E5E5A] sm:text-xs">Skor XP</div>
                  <div className="mt-1 text-lg font-extrabold text-[#A6331B] sm:text-xl">{quizScore}</div>
                </div>
                <div className="rounded-2xl border border-[#F0DBD7] bg-[#FFF8F6] p-3 sm:p-4">
                  <div className="text-[11px] font-semibold text-[#6E5E5A] sm:text-xs">Streak Terbaik</div>
                  <div className="mt-1 text-lg font-extrabold text-[#1E7E4C] sm:text-xl">{bestStreak}x</div>
                </div>
                <div className="rounded-2xl border border-[#F0DBD7] bg-[#FFF8F6] p-3 sm:p-4">
                  <div className="text-[11px] font-semibold text-[#6E5E5A] sm:text-xs">Sisa Nyawa</div>
                  <div className="mt-1 text-lg font-extrabold text-[#251916] sm:text-xl">
                    {lives}/{MAX_LIVES}
                  </div>
                </div>
              </div>

              <div className="flex w-full flex-col items-center justify-center gap-2.5 pt-1 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-3">
                <ActionButton variant="primary" onClick={handleRestart} className="w-full sm:w-auto">
                  <RotateCcw className="h-4 w-4" /> Main Lagi
                </ActionButton>
                <ActionButton variant="dark" onClick={onGoToSimulation} className="w-full sm:w-auto">
                  <Cpu className="h-4 w-4 text-[#FBE3DE]" /> Lanjut Mode Simulasi 3D
                </ActionButton>
                <ActionButton variant="outline" onClick={onBack} className="w-full sm:w-auto">
                  <ArrowLeft className="h-4 w-4" /> Beranda
                </ActionButton>
              </div>
            </BentoCard>
          ) : (
            <BentoCard className="flex flex-col gap-5 p-5 sm:p-6">
              {/* Game HUD Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F4E2DF] pb-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-lg bg-[#FFE9E5] px-3 py-1 font-mono text-xs font-extrabold text-[#A6331B]">
                    Soal {index + 1} / {totalQuestions}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#6E5E5A]">
                    <span>Nyawa:</span>
                    {Array.from({ length: MAX_LIVES }).map((_, heartIdx) => (
                      <Heart
                        key={heartIdx}
                        className={`h-4 w-4 ${
                          heartIdx < lives
                            ? 'fill-[#A6331B] text-[#A6331B]'
                            : 'text-[#D5CAC7]'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[11px] font-bold ${
                      timeLeft <= 10 && !isChecked
                        ? 'bg-rose-100 text-rose-700'
                        : 'border border-[#F0DBD7] bg-[#FFF8F6] text-[#251916]'
                    }`}
                  >
                    <Clock className="h-3 w-3 text-[#A6331B]" /> {formattedTime}
                  </span>
                  <span className="rounded-full bg-[#AEEECB] px-3 py-1 font-mono text-[11px] font-extrabold text-[#14532D]">
                    Streak: {streak}x
                  </span>
                  <span className="text-xs font-extrabold text-[#251916]">
                    Skor: <span className="font-mono">{quizScore}</span>
                  </span>
                </div>
              </div>

              {/* Question + Diagnostic Illustration */}
              <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-12">
                <div className="flex flex-col gap-2.5 md:col-span-8">
                  <span className="text-[11px] font-extrabold tracking-wider text-[#0E7490] uppercase">
                    KATEGORI: {q.category}
                  </span>
                  <h2 className="text-base font-extrabold leading-relaxed text-[#251916] sm:text-lg">
                    {q.question}
                  </h2>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {q.symptoms.map((sym) => (
                      <span
                        key={sym}
                        className="rounded-full border border-[#F0DBD7] bg-[#FFF8F6] px-2.5 py-1 text-[11px] font-semibold text-[#6E5E5A]"
                      >
                        {sym}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col items-center justify-between gap-2.5 rounded-2xl bg-[#3B2D2A] p-4 text-white md:col-span-4">
                  <div className="flex w-full items-center justify-between text-[10px]">
                    <span className="rounded-full bg-[#291D1A] px-2.5 py-0.5 font-bold text-[#FBE3DE]">
                      DIAGNOSIS
                    </span>
                    <span className="text-[#D5CAC7]">{q.componentTag}</span>
                  </div>
                  <DiagnosticIllustration visualType={q.visualType} />
                </div>
              </div>

              {/* 2x2 Options Grid */}
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {q.options.map((opt, i) => {
                  const isSelected = selectedOption === i;
                  const isCorrect = i === q.answerIndex;

                  let cardClasses =
                    'border border-[#F0DBD7] bg-[#FFF8F6] hover:border-[#A6331B]/50 hover:bg-[#FFF0EE]';
                  let badgeClasses = 'bg-white text-[#251916] border border-[#F0DBD7]';

                  if (!isChecked && isSelected) {
                    cardClasses = 'border-2 border-[#A6331B] bg-[#FFE9E5]';
                    badgeClasses = 'bg-[#A6331B] text-white border border-[#A6331B]';
                  } else if (isChecked) {
                    if (isCorrect) {
                      cardClasses = 'border-2 border-emerald-500 bg-emerald-50';
                      badgeClasses = 'bg-emerald-600 text-white border border-emerald-600';
                    } else if (isSelected) {
                      cardClasses = 'border-2 border-rose-400 bg-rose-50';
                      badgeClasses = 'bg-rose-500 text-white border border-rose-500';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelectOption(i)}
                      disabled={isChecked}
                      className={`flex items-center gap-3 rounded-2xl px-4 py-3.5 text-left transition-all ${cardClasses}`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold transition-colors ${badgeClasses}`}
                      >
                        {optionLetters[i]}
                      </span>
                      <span className="flex-1 text-xs font-semibold leading-snug text-[#251916] sm:text-[13px]">
                        {opt}
                      </span>
                      {!isChecked && isSelected && (
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#A6331B] text-white">
                          <Check className="h-3 w-3 stroke-[3]" />
                        </span>
                      )}
                      {isChecked && isCorrect && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                      )}
                      {isChecked && isSelected && !isCorrect && (
                        <XCircle className="h-5 w-5 shrink-0 text-rose-500" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isChecked && (
                <div className="flex flex-col justify-between gap-3 rounded-2xl bg-[#3B2D2A] p-4 text-white sm:flex-row sm:items-center">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-bold text-[#FBE3DE]">
                      {timedOut
                        ? 'Waktu Habis — Jawaban Benar Ditampilkan'
                        : selectedOption === q.answerIndex
                          ? `Diagnosis Tepat! +${POINTS_PER_CORRECT} XP`
                          : 'Diagnosis Kurang Tepat — Nyawa Berkurang 1'}
                    </span>
                    <p className="text-xs leading-relaxed text-[#D5CAC7]">{q.explanation}</p>
                  </div>
                  <ActionButton
                    variant="primary"
                    onClick={advanceQuestion}
                    className="w-full shrink-0 py-2.5 text-xs sm:w-auto"
                  >
                    {lives <= 0 || index + 1 >= totalQuestions ? 'Lihat Hasil →' : 'Soal Berikutnya →'}
                  </ActionButton>
                </div>
              )}

              <div className="flex flex-col justify-between gap-3 pt-1 sm:flex-row sm:items-center">
                <p className="text-xs font-medium text-[#6E5E5A]">
                  {timedOut
                    ? 'Waktu habis pada soal ini! Tekan Soal Berikutnya untuk melanjutkan.'
                    : `Pilih opsi A–D lalu tekan Cek Jawaban untuk klaim +${POINTS_PER_CORRECT} XP.`}
                </p>
                <ActionButton
                  variant="primary"
                  onClick={handleCheckAnswer}
                  disabled={selectedOption === null || isChecked}
                  className="w-full px-6 py-2.5 text-xs sm:w-auto"
                >
                  <Check className="h-4 w-4" /> Cek Jawaban
                </ActionButton>
              </div>
            </BentoCard>
          )}
        </section>
      </div>
    </div>
  );
}
