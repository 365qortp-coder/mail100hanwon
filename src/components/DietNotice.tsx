import Link from "next/link";
import { clinic } from "@/data/clinic";

/**
 * 다이어트 한약 비대면 종료 안내 (2026-12-24 내원 전환).
 * - 기본: 다이어트 페이지 첫 화면 아래 큰 안내 상자
 * - compact: 다이어트 칼럼 맨 위 띠 (눌러서 다이어트 페이지 안내로 이동)
 * 공진단은 해당 없음 (서울 지역 비대면 유지).
 */
export function DietNotice({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <Link
        href="/diet#notice"
        className="block mb-8 rounded-[18px] border-[3px] border-[var(--brand-primary)] bg-white px-5 py-4 text-center hover:bg-[#fff6f5] transition-colors"
      >
        <span className="inline-block mb-2 rounded-full bg-[var(--brand-primary)] px-3 py-1 text-xs font-bold text-white">
          📢 꼭 확인해주세요
        </span>
        <p className="text-[16px] md:text-[17px] font-bold leading-[1.6] text-[#0a0a0a]">
          다이어트 한약 비대면 진료는
          <br />
          <span className="text-[var(--brand-primary)]">12월 23일로 종료</span>되었습니다.
          <br />
          12월 24일부터는
          <br />
          <span className="underline decoration-2 underline-offset-4">한의원 내원 진료</span>로만 처방해드려요.
        </p>
        <p className="mt-2 text-sm font-semibold text-[#525252]">예약 · 지방 안내 보기 ›</p>
      </Link>
    );
  }

  return (
    <section id="notice" className="bg-white scroll-mt-20">
      <div className="mx-auto max-w-2xl px-5 md:px-8 pb-16 md:pb-20">
        <div className="sn-reveal rounded-[24px] border-[3px] border-[var(--brand-primary)] bg-white p-7 md:p-10 text-center">
          <span className="inline-block mb-5 rounded-full bg-[var(--brand-primary)] px-4 py-1.5 text-sm font-bold text-white">
            📢 꼭 확인해주세요
          </span>
          <p className="text-[20px] md:text-[22px] font-bold leading-[1.65] text-[#0a0a0a]">
            다이어트 한약 비대면 진료는
            <br />
            <span className="text-[var(--brand-primary)]">12월 23일로 종료</span>되었습니다.
          </p>
          <p className="mt-4 text-[20px] md:text-[22px] font-bold leading-[1.65] text-[#0a0a0a]">
            12월 24일부터는
            <br />
            <span className="underline decoration-[3px] underline-offset-4">한의원 내원 진료</span>로만 처방해드려요.
          </p>
          <p className="mt-6 text-[17px] md:text-[18px] leading-[1.7] text-[#525252]">
            지방에 계신 분은 카카오톡으로
            <br />
            사는 지역을 남겨주세요.
          </p>
          <div className="mt-4 rounded-[16px] bg-[#fff1f0] px-5 py-4 text-[17px] md:text-[18px] font-bold leading-[1.7] text-[var(--brand-primary)]">
            가까운 곳에서 똑같은 진료
            <br />
            받으실 수 있게 되면
            <br />
            가장 먼저 연락드릴게요.
          </div>
          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <a
              href={clinic.contact.naverReserve}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 rounded-full bg-[#03C75A] px-5 py-4 text-base font-bold text-white hover:brightness-95 transition"
            >
              네이버로 진료 예약하기
            </a>
            <a
              href={clinic.contact.kakao}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 rounded-full bg-[#FAE100] px-5 py-4 text-base font-bold text-[#3C1E1E] hover:brightness-95 transition"
            >
              카카오톡으로 지역 남기기
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
