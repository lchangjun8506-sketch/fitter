import { ROUTINES } from '../data/exercises';
import type { Muscle } from '../data/muscles';
import { restDays, suggestRoutine } from '../lib/recommend';
import type { Routine, WorkoutLog } from '../lib/types';
import Anatomy from './Anatomy';

const VIEW: Record<Routine, { view: 'front' | 'back'; muscles: Muscle[] }> = {
  '가슴·삼두': { view: 'front', muscles: ['chest', 'triceps'] },
  '등·이두': { view: 'back', muscles: ['lats', 'traps', 'biceps'] },
  '어깨': { view: 'front', muscles: ['delts'] },
  '하체': { view: 'front', muscles: ['quads', 'adductors', 'calves'] },
};

interface Props {
  logs: WorkoutLog[];
  /** 기록을 아직 불러오는 중이면 쉰 날짜를 비워 둠 */
  loading: boolean;
  current: Routine | null;
  onPick: (r: Routine) => void;
}

/** 기록 탭 첫 화면: 오늘 할 부위 고르기 → 누르면 바로 추천 루틴 */
export default function PartPicker({ logs, loading, current, onPick }: Props) {
  const suggested = logs.length ? suggestRoutine(logs) : null;
  const lastLabel = (r: Routine) => {
    if (loading) return ' ';
    const n = restDays(logs, r);
    return n === null ? '아직 기록 없음' : n <= 0 ? '오늘 했어요' : n === 1 ? '어제 했어요' : `${n}일 전에 했어요`;
  };

  return (
    <section aria-label="부위 선택">
      <h2 className="px-1 text-[22px] font-extrabold tracking-[-0.02em]">오늘 어디 할까요?</h2>
      <p className="px-1 mt-1 mb-4 text-[14px] text-sub">부위를 고르면 루틴을 바로 추천해 드려요.</p>
      <div className="grid grid-cols-2 gap-3">
        {ROUTINES.map((r) => (
          <button
            key={r}
            onClick={() => onPick(r)}
            aria-pressed={current === r}
            className={`tap group-card relative flex flex-col items-center px-3 pt-4 pb-3.5 ${current === r ? 'shadow-[inset_0_0_0_2px_rgb(var(--accent))]' : ''}`}
          >
            <Anatomy view={VIEW[r].view} primary={VIEW[r].muscles} height={104} />
            <span className="mt-2 text-[18px] font-bold leading-tight">{r}</span>
            <span className="mt-1 text-[12px] text-sub whitespace-pre">{lastLabel(r)}</span>
            {suggested === r && <span className="absolute top-2 left-2 text-[11px] font-bold px-1.5 py-0.5 rounded-[5px] bg-accent/10 text-accentfg">가장 오래 쉼</span>}
          </button>
        ))}
      </div>
    </section>
  );
}
