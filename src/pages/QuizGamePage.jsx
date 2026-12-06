import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock,
  Cpu,
  Flame,
  Heart,
  RotateCcw,
  SkipForward,
  Trophy,
  XCircle,
} from 'lucide-react';
import ActionButton from '../components/ActionButton';
import BentoCard from '../components/BentoCard';
import { QUIZ_QUESTIONS } from '../data/siskomData';

const QUESTION_SECONDS = 45;
const MAX_LIVES = 3;
const POINTS_PER_CORRECT = 50;

function DiagnosticIllustration({ visualType }) {
  if (visualType === 'cpu') {
    return (
      <svg viewBox="0 0 180 92" className="h-auto w-full max-w-[160px] sm:max-w-[180px]" fill="none" aria-hidden="true">
        <rect x="44" y="10" width="92" height="72" rx="14" fill="#2B2E36" stroke="#7D78E8" strokeWidth="2" />
        <rect x="64" y="24" width="52" height="44" rx="10" fill="#1E2025" stroke="#F79B59" strokeWidth="2" />
        <circle cx="90" cy="46" r="11" fill="#7D78E8" fillOpacity="0.3" stroke="#7D78E8" strokeWidth="1.5" />
        <circle cx="90" cy="46" r="4" fill="#F79B59" />
        <path
          d="M66 4v6M82 4v6M98 4v6M114 4v6M66 82v6M82 82v6M98 82v6M114 82v6M34 30h10M34 46h10M34 62h10M136 30h10M136 46h10M136 62h10"
          stroke="#F79B59"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (visualType === 'psu') {
    return (
      <svg viewBox="0 0 180 92" className="h-auto w-full max-w-[160px] sm:max-w-[180px]" fill="none" aria-hidden="true">
        <rect x="24" y="12" width="132" height="68" rx="12" fill="#2B2E36" stroke="#F79B59" strokeWidth="2" />
        <circle cx="64" cy="46" r="22" fill="#1E2025" stroke="#7D78E8" strokeWidth="2" />
        <path d="M98 30h42M98 46h42M98 62h30" stroke="#7D78E8" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M66 34l-8 12h8l-2 12 10-14h-8l0-10z" fill="#F79B59" />
      </svg>
    );
  }

  if (visualType === 'ssd') {
    return (
      <svg viewBox="0 0 180 92" className="h-auto w-full max-w-[160px] sm:max-w-[180px]" fill="none" aria-hidden="true">
        <rect x="16" y="22" width="148" height="48" rx="10" fill="#2B2E36" stroke="#7D78E8" strokeWidth="2" />
        <rect x="34" y="34" width="32" height="24" rx="5" fill="#1E2025" stroke="#F79B59" strokeWidth="1.8" />
        <rect x="74" y="34" width="32" height="24" rx="5" fill="#1E2025" stroke="#7D78E8" strokeWidth="1.8" />
        <path d="M120 38h28M120 48h20" stroke="#F79B59" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="24" cy="46" r="4" fill="#F79B59" />
      </svg>
    );
  }

  if (visualType === 'gpu') {
    return (
      <svg viewBox="0 0 180 92" className="h-auto w-full max-w-[160px] sm:max-w-[180px]" fill="none" aria-hidden="true">
        <rect x="14" y="16" width="152" height="56" rx="12" fill="#2B2E36" stroke="#7D78E8" strokeWidth="2" />
        <circle cx="58" cy="44" r="18" fill="#1E2025" stroke="#F79B59" strokeWidth="2" />
        <circle cx="114" cy="44" r="18" fill="#1E2025" stroke="#7D78E8" strokeWidth="2" />
        <circle cx="58" cy="44" r="5" fill="#F79B59" />
        <circle cx="114" cy="44" r="5" fill="#7D78E8" />
        <path d="M36 72v8M56 72v8M76 72v8M96 72v8M116 72v8" stroke="#F79B59" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  if (visualType === 'io') {
    return (
      <svg viewBox="0 0 180 92" className="h-auto w-full max-w-[160px] sm:max-w-[180px]" fill="none" aria-hidden="true">
        <rect x="20" y="16" width="60" height="44" rx="8" fill="#2B2E36" stroke="#7D78E8" strokeWidth="2" />
        <rect x="100" y="16" width="60" height="44" rx="8" fill="#2B2E36" stroke="#F79B59" strokeWidth="2" />
        <path d="M32 32h36M32 42h24" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        <circle cx="130" cy="38" r="10" fill="#1E2025" stroke="#F79B59" strokeWidth="2" />
        <path d="M80 38h20" stroke="#F79B59" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M40 72h100" stroke="#7D78E8" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (visualType === 'binary') {
    return (
      <svg viewBox="0 0 180 92" className="h-auto w-full max-w-[160px] sm:max-w-[180px]" fill="none" aria-hidden="true">
        <rect x="14" y="18" width="152" height="56" rx="12" fill="#2B2E36" stroke="#7D78E8" strokeWidth="2" />
        <rect x="28" y="30" width="26" height="32" rx="6" fill="#1E2025" stroke="#F79B59" strokeWidth="1.8" />
        <rect x="60" y="30" width="26" height="32" rx="6" fill="#1E2025" stroke="#7D78E8" strokeWidth="1.8" />
        <rect x="92" y="30" width="26" height="32" rx="6" fill="#1E2025" stroke="#F79B59" strokeWidth="1.8" />
        <rect x="124" y="30" width="26" height="32" rx="6" fill="#1E2025" stroke="#7D78E8" strokeWidth="1.8" />
        <path d="M41 39v14M105 39v14" stroke="#F79B59" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="73" cy="46" r="5" stroke="#7D78E8" strokeWidth="2.4" />
        <circle cx="137" cy="46" r="5" stroke="#7D78E8" strokeWidth="2.4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 180 84" className="h-auto w-full max-w-[160px] sm:max-w-[180px]" fill="none" aria-hidden="true">
      <rect x="6" y="10" width="168" height="58" rx="10" fill="#2B2E36" stroke="#7D78E8" strokeWidth="2" />
      <rect x="18" y="20" width="24" height="32" rx="4" fill="#1E2025" stroke="#F79B59" strokeWidth="1.6" />
      <rect x="50" y="20" width="24" height="32" rx="4" fill="#1E2025" stroke="#7D78E8" strokeWidth="1.6" />
      <rect x="82" y="20" width="24" height="32" rx="4" fill="#1E2025" stroke="#7D78E8" strokeWidth="1.6" />
      <rect x="114" y="20" width="24" height="32" rx="4" fill="#1E2025" stroke="#7D78E8" strokeWidth="1.6" />
      <path d="M148 24h14M148 34h14M148 44h10" stroke="#F79B59" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M20 68v8M32 68v8M44 68v8M56 68v8M68 68v8M80 68v8M104 68v8M116 68v8M128 68v8M140 68v8M152 68v8M164 68v8"
        stroke="#F79B59"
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
  const progressPercent = Math.round(((index + 1) / totalQuestions) * 100);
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

  const advanceQuestion = (skipResetStreak = false) => {
    if (skipResetStreak) {
      setStreak(0);
    }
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

  const handleSkip = () => {
    if (isChecked) {
      advanceQuestion(false);
      return;
    }
    advanceQuestion(true);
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
    <div className="mx-auto flex max-w-[1360px] flex-col gap-4 px-4 py-4 sm:gap-5 sm:px-6 sm:py-6 lg:px-12 lg:py-7">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <div>
          <span className="text-[10px] font-bold tracking-wider text-[#7D78E8] uppercase sm:text-[11px]">
            Evaluasi Interaktif &bull; Sistem Komputer
          </span>
          <h1 className="text-xl font-extrabold text-[#18191D] sm:text-2xl">
            Mode Game &amp; Kuis Interaktif
          </h1>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5">
          <ActionButton variant="outline" onClick={onBack} className="w-full py-2 text-xs sm:w-auto">
            <ArrowLeft className="h-4 w-4" /> Beranda
          </ActionButton>
          <ActionButton variant="dark" onClick={onGoToSimulation} className="w-full py-2 text-xs sm:w-auto">
            <Cpu className="h-4 w-4 text-[#F79B59]" /> Mode Simulasi
          </ActionButton>
        </div>
      </div>

      <section className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        <BentoCard variant="periwinkle" className="flex flex-col justify-between gap-3 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full bg-white/20 px-3 py-1 text-[10px] font-bold tracking-wide uppercase">
              Skor Poin &amp; Streak
            </span>
            <span className="text-[11px] font-semibold text-white/90 sm:text-xs">
              +{POINTS_PER_CORRECT} XP / Benar
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold tracking-tight sm:text-4xl">{quizScore}</span>
            <span className="text-xs font-bold text-white/90 sm:text-sm">Poin XP</span>
          </div>
          <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#1E2025] px-3 py-1.5 text-[10px] font-bold text-white sm:text-[11px]">
            <Flame className="h-3.5 w-3.5 fill-[#F79B59] text-[#F79B59]" />
            <span>
              {streak > 0
                ? `Streak ${streak}x Benar Beruntun!`
                : 'Jawab benar untuk mulai Streak'}
            </span>
          </div>
        </BentoCard>

        <BentoCard variant="peach" className="flex flex-col justify-between gap-3 p-5 sm:p-6 lg:order-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-[#18191D] sm:text-[15px]">Timer &amp; Sisa Nyawa</h2>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1E2025] px-2.5 py-1 text-[10px] font-bold text-white">
              <Clock className="h-3 w-3 text-[#F79B59]" />
              Countdown
            </span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-baseline gap-1.5">
              <span
                className={`text-2xl font-extrabold tracking-tight sm:text-3xl ${
                  timeLeft <= 10 && !isChecked ? 'text-rose-900' : 'text-[#18191D]'
                }`}
              >
                {formattedTime}
              </span>
              <span className="text-xs font-bold text-[#18191D]/75">detik</span>
            </div>

            <div className="flex items-center gap-1.5 rounded-full bg-white/65 px-3 py-1.5">
              {Array.from({ length: MAX_LIVES }).map((_, heartIdx) => {
                const activeHeart = heartIdx < lives;
                return (
                  <Heart
                    key={heartIdx}
                    className={`h-4 w-4 ${
                      activeHeart
                        ? 'fill-rose-600 text-rose-600'
                        : 'text-[#18191D]/30'
                    }`}
                  />
                );
              })}
              <span className="pl-1 text-xs font-extrabold text-[#18191D]">
                {lives}/{MAX_LIVES}
              </span>
            </div>
          </div>

          <p className="text-[11px] font-semibold text-[#18191D]/85">
            {timedOut
              ? 'Waktu habis pada soal ini! Nyawa berkurang 1.'
              : 'Jawab tepat waktu agar nyawa tetap aman.'}
          </p>
        </BentoCard>

        <BentoCard className="flex flex-col justify-between gap-3 p-5 sm:col-span-2 sm:p-6 lg:order-2 lg:col-span-1">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-[#18191D] sm:text-[15px]">Progres Nomor Soal</h2>
            <span className="rounded-full bg-[#EEEEFC] px-3 py-1 text-xs font-bold text-[#7D78E8]">
              Soal {index + 1} / {totalQuestions}
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F6F6F9]">
            <div
              className="h-full rounded-full bg-[#7D78E8] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="truncate font-semibold text-[#5F6472]">Topik: {q.topic}</span>
            <span className="shrink-0 font-bold text-[#18191D]">{progressPercent}% Selesai</span>
          </div>
        </BentoCard>
      </section>

      {finished ? (
        <BentoCard className="flex flex-col items-center gap-5 p-6 text-center sm:p-8">
          <span className="flex h-14 w-14 items-center justify-center rounded-3xl bg-[#FFF1E6] text-[#F79B59] sm:h-16 sm:w-16">
            <Trophy className="h-7 w-7 sm:h-8 sm:w-8" />
          </span>
          <div className="flex flex-col gap-1.5">
            <h2 className="text-xl font-extrabold text-[#18191D] sm:text-2xl">
              {lives === 0 ? 'Nyawa Habis — Sesi Selesai!' : 'Kuis Selesai!'}
            </h2>
            <p className="text-xs text-[#5F6472] sm:text-sm">
              Kamu menjawab benar <strong className="text-[#18191D]">{correctCount}</strong> dari{' '}
              {totalQuestions} soal dengan total <strong className="text-[#7D78E8]">{quizScore} XP</strong>.
            </p>
          </div>

          <div className="grid w-full max-w-xl grid-cols-3 gap-2 sm:gap-3">
            <div className="rounded-2xl bg-[#F6F6F9] p-3 sm:p-4">
              <div className="text-[11px] font-semibold text-[#5F6472] sm:text-xs">Skor XP</div>
              <div className="mt-1 text-lg font-extrabold text-[#7D78E8] sm:text-xl">{quizScore}</div>
            </div>
            <div className="rounded-2xl bg-[#F6F6F9] p-3 sm:p-4">
              <div className="text-[11px] font-semibold text-[#5F6472] sm:text-xs">Streak Terbaik</div>
              <div className="mt-1 text-lg font-extrabold text-[#18191D] sm:text-xl">{bestStreak}x</div>
            </div>
            <div className="rounded-2xl bg-[#F6F6F9] p-3 sm:p-4">
              <div className="text-[11px] font-semibold text-[#5F6472] sm:text-xs">Sisa Nyawa</div>
              <div className="mt-1 text-lg font-extrabold text-[#F79B59] sm:text-xl">
                {lives}/{MAX_LIVES}
              </div>
            </div>
          </div>

          <div className="flex w-full flex-col items-center justify-center gap-2.5 pt-1 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-3">
            <ActionButton variant="periwinkle" onClick={handleRestart} className="w-full sm:w-auto">
              <RotateCcw className="h-4 w-4" /> Main Lagi
            </ActionButton>
            <ActionButton variant="dark" onClick={onGoToSimulation} className="w-full sm:w-auto">
              <Cpu className="h-4 w-4 text-[#F79B59]" /> Lanjut Mode Simulasi
            </ActionButton>
            <ActionButton variant="outline" onClick={onBack} className="w-full sm:w-auto">
              Kembali ke Beranda
            </ActionButton>
          </div>
        </BentoCard>
      ) : (
        <>
          <BentoCard className="grid grid-cols-1 items-center gap-5 p-5 sm:gap-6 sm:p-6 lg:grid-cols-12 lg:p-7">
            <div className="flex flex-col gap-3.5 sm:gap-4 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#EEEEFC] px-3 py-1 text-[10px] font-bold text-[#7D78E8] sm:text-[11px]">
                  STUDI KASUS #{String(index + 1).padStart(2, '0')}
                </span>
                <span className="rounded-full bg-[#FFF1E6] px-3 py-1 text-[10px] font-bold text-[#18191D] sm:text-[11px]">
                  {q.category}
                </span>
              </div>

              <h2 className="text-base font-extrabold leading-relaxed text-[#18191D] sm:text-lg lg:text-[20px]">
                {q.question}
              </h2>

              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                {q.symptoms.map((sym) => (
                  <span
                    key={sym}
                    className="rounded-full border border-[#E6E8EF] bg-[#F6F6F9] px-2.5 py-1 text-[11px] font-semibold text-[#5F6472] sm:px-3 sm:py-1.5 sm:text-xs"
                  >
                    {sym}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center justify-between gap-3 rounded-2xl bg-[#1E2025] p-4 text-white sm:p-5 lg:col-span-4">
              <div className="flex w-full items-center justify-between">
                <span className="rounded-full bg-[#2B2E36] px-2.5 py-1 text-[10px] font-bold tracking-wide text-[#F79B59]">
                  ILUSTRASI KOMPONEN
                </span>
                <span className="text-[11px] font-medium text-[#A9B0BE]">POST Check</span>
              </div>

              <DiagnosticIllustration visualType={q.visualType} />

              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="rounded-full bg-[#2B2E36] px-2.5 py-1 text-[10px] font-bold text-white">
                  BIOS POST
                </span>
                <span className="rounded-full bg-[#7D78E8] px-2.5 py-1 text-[10px] font-bold text-white">
                  {q.componentTag}
                </span>
              </div>
            </div>
          </BentoCard>

          <section className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2">
            {q.options.map((opt, i) => {
              const isSelected = selectedOption === i;
              const isCorrect = i === q.answerIndex;

              let cardClasses =
                'border border-[#E6E8EF] bg-white hover:border-[#7D78E8]/50 hover:bg-[#FAFAFE]';
              let badgeClasses = 'bg-[#F6F6F9] text-[#18191D]';

              if (!isChecked && isSelected) {
                cardClasses = 'border-2 border-[#7D78E8] bg-[#EEEEFC]';
                badgeClasses = 'bg-[#7D78E8] text-white';
              } else if (isChecked) {
                if (isCorrect) {
                  cardClasses = 'border-2 border-emerald-500 bg-emerald-50';
                  badgeClasses = 'bg-emerald-600 text-white';
                } else if (isSelected) {
                  cardClasses = 'border-2 border-rose-400 bg-rose-50';
                  badgeClasses = 'bg-rose-500 text-white';
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleSelectOption(i)}
                  disabled={isChecked}
                  className={`flex items-center gap-3 rounded-2xl px-4 py-3.5 text-left transition-all sm:gap-3.5 sm:rounded-3xl sm:px-5 sm:py-4 ${cardClasses}`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold transition-colors sm:h-10 sm:w-10 sm:rounded-2xl sm:text-sm ${badgeClasses}`}
                  >
                    {optionLetters[i]}
                  </span>
                  <span className="flex-1 text-[13px] font-semibold leading-snug text-[#18191D] sm:text-sm">
                    {opt}
                  </span>
                  {!isChecked && isSelected && (
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#7D78E8] text-white">
                      <Check className="h-3.5 w-3.5 stroke-[3]" />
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
          </section>

          {isChecked && (
            <BentoCard variant="dark" className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-[#F79B59]">
                  {timedOut
                    ? 'Waktu Habis — Jawaban Benar Ditampilkan'
                    : selectedOption === q.answerIndex
                      ? `Diagnosis Tepat! +${POINTS_PER_CORRECT} XP`
                      : 'Diagnosis Kurang Tepat — Nyawa Berkurang 1'}
                </span>
                <p className="text-xs leading-relaxed text-[#E6E8EF]">{q.explanation}</p>
              </div>
              <ActionButton
                variant="peach"
                onClick={() => advanceQuestion(false)}
                className="w-full shrink-0 py-2.5 text-xs sm:w-auto"
              >
                {lives <= 0 || index + 1 >= totalQuestions ? 'Lihat Hasil →' : 'Soal Berikutnya →'}
              </ActionButton>
            </BentoCard>
          )}

          <section className="flex flex-col justify-between gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
            <p className="text-xs font-medium text-[#5F6472]">
              Pilih opsi A–D lalu tekan Cek Jawaban untuk memeriksa diagnosis dan klaim +{POINTS_PER_CORRECT} XP.
            </p>
            <div className="grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-3">
              <ActionButton variant="outline" onClick={handleSkip} className="w-full text-xs sm:w-auto">
                <SkipForward className="h-4 w-4" /> Lewati Soal
              </ActionButton>
              <ActionButton
                variant="dark"
                onClick={handleCheckAnswer}
                disabled={selectedOption === null || isChecked}
                className="w-full px-5 text-xs sm:w-auto sm:px-6"
              >
                <Check className="h-4 w-4" /> Cek Jawaban
              </ActionButton>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
