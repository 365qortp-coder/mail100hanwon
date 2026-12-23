import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { DietNotice } from "@/components/DietNotice";
import { clinic } from "@/data/clinic";
import { getColumnsBySection, getColumnUrl, getColumnImage, type ColumnMeta } from "@/lib/columns";

export const metadata: Metadata = buildMetadata({
  title: "매일감비환 | 40~60대 엄마 기초대사량 회복 다이어트 한약",
  description:
    "40대~갱년기 엄마들을 위한 기초대사 회복 다이어트 한약 매일감비환. 2026년 기준 7만건 이상 처방. 알약 개수로 1~8단계 복용량 조절, 감량기와 요요방지기를 나눈 처방. 2달 179,000원부터, 한의원 내원 진료로 처방.",
  path: "/diet",
  ogImage: "/photos/diet-product.webp",
  keywords: [
    "감비환",
    "매일감비환",
    "다이어트한약",
    "한방다이어트",
    "기초대사량다이어트",
    "갱년기다이어트",
    "40대다이어트",
    "50대다이어트",
    "폐경후다이어트",
    "요요방지한약",
    "체지방감량한약",
    "다이어트한의원",
    "다이어트한약가격",
    "감비환효과",
    "감비환부작용",
  ],
});

const faqs = [
  {
    q: "감비환에 마황(에페드린)이 들어있나요?",
    a: "네, 매일감비환에는 마황이 포함됩니다. 마황의 에페드린 성분이 교감신경을 자극해 체지방 분해를 촉진하는 것이 핵심 작용입니다. 다이어트 한약 부작용(두통·울렁거림·불면증·떨림·붕뜬 기분 등)은 모두 내 몸이 버틸 수 있는 용량보다 강하게 복용했을 때 나타납니다. 매일감비환은 1~8단계 복용량 미세 조정(알약 개수로 조절)을 통해 본인에게 맞는 단계를 찾습니다. 단계가 맞으면 불편한 반응을 줄이면서 감량기부터 요요방지기까지 이어갈 수 있습니다. 반응에는 개인차가 있어, 복용 전 상담에서 복용 중인 약과 기저질환을 함께 확인합니다.",
  },
  {
    q: "감비환 부작용(두통·울렁거림·불면증)이 왜 생기나요?",
    a: "감비환 부작용은 내 몸이 버틸 수 있는 용량보다 강하게 먹었을 때 생깁니다. 마황의 에페드린 성분이 교감신경을 과도하게 흥분시키면 두통·울렁거림·속쓰림·불면증·떨림·붕뜬 기분이 나타납니다. 매일감비환은 1~8단계 미세 조정이 가능해, 부작용이 생기면 한 단계 낮춰 알약 개수를 줄이면 해결됩니다. 상담 시 체질과 반응을 보면서 단계를 찾아드립니다.",
  },
  {
    q: "갱년기·폐경 후에도 효과가 있나요?",
    a: "갱년기 이후에는 호르몬 변화와 기초대사량 하락이 겹쳐 복부에 살이 붙기 쉽습니다. 이 시기에는 식사량을 더 줄이는 것보다 대사를 회복시키는 방향으로 접근합니다. 여성호르몬제 등 복용 중인 약이 있으면 상담에서 알려 주세요. 개인 상태에 따라 처방 구성이 달라집니다.",
  },
  {
    q: "마운자로·위고비 주사 대신 감비환을 써도 되나요?",
    a: "다른 치료와 견주어 어느 쪽이 낫다고 말씀드릴 수는 없습니다. 감비환이 어떤 방식인지만 말씀드리면, 알약 개수로 복용량을 1~8단계까지 조절하고 처방 기간도 감량기와 요요방지기를 나누어 설계합니다. 다만 마황이 들어가 있어 심혈관 질환이나 갑상선 기능 항진증 등이 있으면 맞지 않을 수 있습니다. 현재 사용 중이거나 중단한 약이 있다면 상담에서 알려 주시면 함께 검토합니다.",
  },
  {
    q: "지방에 사는데 택배로 받을 수는 없나요?",
    a: "다이어트 한약 비대면 진료는 2026년 12월 23일로 종료되었습니다. 12월 24일부터는 한의원 내원 진료로만 처방해드려요. 지방에 계신 분은 카카오톡으로 사는 지역을 남겨주세요. 가까운 곳에서 똑같은 진료 받으실 수 있게 되면 가장 먼저 연락드릴게요.",
  },
  {
    q: "얼마나 빨리 효과가 나타나나요?",
    a: "개인차가 큽니다. 보통 1개월 단위로 복용하며 상태를 확인하고, 기초대사량이 많이 떨어진 분일수록 초기에는 변화가 더디게 느껴질 수 있습니다. 체질·생활 패턴에 따라 달라지므로 상담에서 현재 상태를 보고 기간을 함께 정합니다.",
  },
  {
    q: "복용 중 식단·운동을 따로 해야 하나요?",
    a: "엄격한 식단 관리를 전제로 하는 처방은 아닙니다. 다만 끼니를 거르지 않는 것과 가벼운 걷기 정도는 함께 하시길 권합니다. 수면이 부족하거나 식사 시간이 불규칙하다면 그 부분도 상담에서 함께 살펴봅니다.",
  },
  {
    q: "요요가 생기지 않나요?",
    a: "감비환은 감량기(2~3달)와 요요방지기(6개월)를 구분해 처방합니다. 기초대사량을 회복시켜 체중이 유지되는 체질로 전환하는 것이 목표입니다. 요요를 반복하신 분은 요요방지 플랜 포함 처방을 권장합니다.",
  },
];

const targetGroups = [
  {
    title: "굶어도, 운동해도 체중이 꿈쩍 않는 분",
    desc: "탄수화물을 줄이고 운동도 했는데 살이 안 빠진다면 기초대사량이 떨어진 상태일 수 있습니다.",
  },
  {
    title: "갱년기·폐경 후 복부에 갑자기 살이 찌기 시작한 분",
    desc: "에스트로겐 감소 + 기초대사량 하락이 복합된 상황입니다. 식이 조절보다 대사 회복이 먼저입니다.",
  },
  {
    title: "주사 방식이 부담스러운 분",
    desc: "주 1회 주사가 부담스러워 다른 방법을 찾으시는 분. 복용량을 단계로 조절하는 방식이 맞는지 상담에서 확인합니다.",
  },
  {
    title: "수면 부족·불규칙 생활이라 식단 관리가 어려운 분",
    desc: "수면이 부족하고 식사 시간이 일정하지 않은 환경에서도 이어갈 수 있는 방식인지 함께 확인합니다.",
  },
  {
    title: "요요를 반복하는 분",
    desc: "굶어서 뺐다가 다시 찌는 패턴은 근육 손실 → 기초대사량 하락의 악순환입니다. 감량기 이후 6개월 요요방지 플랜을 함께 처방합니다.",
  },
  {
    title: "지방에 계셔서 오시기 어려운 분",
    desc: "카카오톡으로 사는 지역을 남겨주세요. 가까운 곳에서 똑같은 진료 받으실 수 있게 되면 가장 먼저 연락드릴게요.",
  },
];

/* ── 디자인 요소: 대상자 카드 아이콘 (lucide 스타일 인라인 SVG) ── */
const targetIcons = [
  // dumbbell
  <svg key="t1" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m6.5 6.5 11 11" /><path d="m21 21-1-1" /><path d="m3 3 1 1" /><path d="m18 22 4-4" /><path d="m2 6 4-4" /><path d="m3 10 7-7" /><path d="m14 21 7-7" /></svg>,
  // user (여성)
  <svg key="t2" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="12" cy="8" r="5" /><path d="M12 13v8" /><path d="M9 18h6" /></svg>,
  // syringe
  <svg key="t3" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m18 2 4 4" /><path d="m17 7 3-3" /><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5" /><path d="m9 11 4 4" /><path d="m5 19-3 3" /><path d="m14 4 6 6" /></svg>,
  // moon
  <svg key="t4" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 3a6.364 6.364 0 0 0 9 9 9 9 0 1 1-9-9Z" /></svg>,
  // rotate (요요)
  <svg key="t5" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /><path d="M8 16H3v5" /></svg>,
  // truck (택배)
  <svg key="t6" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M10 17h4V5H2v12h3" /><path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5v8h1" /><circle cx="7.5" cy="17.5" r="2.5" /><circle cx="17.5" cy="17.5" r="2.5" /></svg>,
];

const FormIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v5h5" />
    <path d="M9 13h6" />
    <path d="M9 17h4" />
  </svg>
);

/* eyebrow: h-px 선 + 트래킹 라벨 (DESIGN-BASELINE) */
function Eyebrow({
  label,
  center,
  brand,
  dark,
}: {
  label: string;
  center?: boolean;
  brand?: boolean;
  dark?: boolean;
}) {
  const line = dark ? "bg-white/25" : brand ? "bg-[var(--brand-primary)]" : "bg-black/20";
  const text = dark ? "text-[var(--brand-primary)]" : brand ? "text-[var(--brand-primary)]" : "text-[#8C8A87]";
  return (
    <div className={`inline-flex items-center gap-3 mb-6 ${center ? "justify-center" : ""}`}>
      <span className={`h-px w-6 ${line}`} aria-hidden />
      <span className={`text-[11px] font-bold tracking-[0.2em] uppercase ${text}`}>{label}</span>
      {center && <span className={`h-px w-6 ${line}`} aria-hidden />}
    </div>
  );
}

/* 다이어트 CTA 3종 — 링크·라벨은 기존 CTAButtons와 동일, 디자인만 리뉴얼(rounded-full) */
function DietCTA({ dark = false, center = false }: { dark?: boolean; center?: boolean }) {
  return (
    <div
      className={`flex flex-col sm:flex-row sm:flex-wrap gap-3 ${
        center ? "sm:justify-center" : ""
      }`}
    >
      <a
        href="https://mail100diet.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="rn-btn-primary inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[var(--brand-primary)] text-white text-sm font-bold"
      >
        매일감비환 홈페이지 가기
        <span aria-hidden>→</span>
      </a>
      <a
        href={clinic.contact.dietConsult}
        target="_blank"
        rel="noopener noreferrer"
        className={
          dark
            ? "inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full border border-white/20 text-white text-sm font-semibold hover:bg-white/[0.08] transition-colors"
            : "inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full border border-black/[0.14] text-[#0a0a0a] text-sm font-semibold hover:border-black/30 transition-colors duration-300"
        }
      >
        <FormIcon />
        상담신청
      </a>
    </div>
  );
}

export default function DietPage() {
  return (
    <>
      <JsonLd id="schema-diet-faq" data={faqSchema(faqs)} />
      <JsonLd id="schema-diet-product" data={{
        "@context": "https://schema.org",
        "@type": "Product",
        name: "매일감비환",
        description: "40대~갱년기 엄마들을 위한 기초대사 회복 다이어트 한약. 2026년 7만건 이상 처방. 알약 개수로 1~8단계 복용량 조절, 감량기 2~3개월과 요요방지기 6개월을 나눈 처방.",
        brand: { "@type": "Brand", name: "매일백세한의원" },
        offers: {
          "@type": "Offer",
          price: "179000",
          priceCurrency: "KRW",
          availability: "https://schema.org/InStock",
          seller: { "@type": "Organization", name: clinic.name },
        },
      }} />

      {/* ── 01 HERO ── */}
      <section className="bg-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12 pt-16 pb-24 md:pt-20 md:pb-32 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="sn-reveal order-2 md:order-1">
            <Eyebrow label="다이어트 한약 · 매일백세한의원" brand />

            <h1 className="font-serif text-[1.85rem] md:text-[2.25rem] lg:text-[2.6rem] xl:text-[3.25rem] leading-[1.15] tracking-[-0.025em] text-[#0a0a0a] mb-6">
              굶을수록 살찌는 이유,
              <br />
              <span className="text-[var(--brand-primary)]">기초대사량</span> 때문입니다.
            </h1>

            <p className="text-base md:text-[1.05rem] text-[#525252] leading-[1.75] max-w-[440px] mb-9">
              40~60대 엄마들의 기초대사량 회복에 특화된 매일감비환.
              체지방 위주로 빼고, 근육은 지키며, 6개월 요요방지까지.
              한의원에서 직접 보고 딱 맞게 처방해드려요.
            </p>

            {/* 수치 배지 */}
            <div className="flex flex-wrap gap-3 mb-9">
              {[
                { num: "7만건+", label: "2026년 누적 처방" },
                { num: "1~8단계", label: "복용량 미세 조절" },
                { num: "감량기+요요방지기", label: "기간을 나눈 처방" },
                { num: "179,000원~", label: "2달 처방 시작가" },
              ].map((b) => (
                <div
                  key={b.label}
                  className="bg-[#F8F6F2] border border-black/[0.05] rounded-2xl px-5 py-3.5 text-center"
                >
                  <p className="text-xl font-extrabold text-[var(--brand-primary)]">{b.num}</p>
                  <p className="text-xs text-[#8C8A87] mt-0.5">{b.label}</p>
                </div>
              ))}
            </div>

            <DietCTA />
          </div>

          {/* 제품 사진 */}
          <div className="sn-reveal order-1 md:order-2" style={{ transitionDelay: "90ms" }}>
            <div className="rounded-[28px] bg-black/[0.04] p-2 ring-1 ring-black/[0.06]">
              <div className="relative aspect-[4/3] md:aspect-[3/4] rounded-[22px] overflow-hidden bg-[#EBE7DF] shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)]">
                <Image
                  src="/photos/diet-product.webp"
                  alt="매일감비환 다이어트 한약"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 90vw, 460px"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 01-1 진료 방식 안내 (2026-12-24) ── */}
      <DietNotice />

      {/* ── 02 원장 스토리 ── */}
      <section className="bg-[#F8F6F2] border-t border-black/[0.05]">
        <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12 py-24 md:py-32">
          <div className="sn-reveal grid md:grid-cols-[220px_1fr] gap-8 md:gap-14 items-start bg-white rounded-[24px] p-8 md:p-12 border border-black/[0.06]">
            <div className="relative aspect-[3/4] rounded-[18px] overflow-hidden bg-[#E8E3D9] mx-auto w-40 md:w-full">
              <Image
                src="/photos/director.webp"
                alt="매일백세한의원 송원석 원장"
                fill
                className="object-cover"
                sizes="220px"
                loading="lazy"
              />
            </div>
            <div>
              <Eyebrow label="Story · 송원석 원장" />
              <h2 className="font-serif text-2xl md:text-[2rem] leading-[1.35] tracking-[-0.025em] text-[#0a0a0a] mb-7">
                처음엔 제가, <span className="whitespace-nowrap">다음엔 와이프가</span>
              </h2>
              <div className="space-y-4 text-base text-[#525252] leading-[1.8] max-w-xl">
                <p>
                  출산 후 체중이 돌아오지 않는 아내를 보며 한방 다이어트 처방을 직접
                  연구하기 시작했습니다. 굶어서 빠지는 것이 아닌, 기초대사량을 회복해
                  체지방 위주로 빠지는 처방이 필요했습니다.
                </p>
                <p className="font-bold text-[#0a0a0a]">
                  엄마들을 위한 다이어트한약으로{" "}
                  <span className="text-[var(--brand-primary)]">더 좋게 만들었습니다.</span>
                </p>
                <p>
                  10년 넘게 처방하고 개선해온 결과가 매일감비환입니다.
                  효과 있는 진료만 권해드리겠다는 원칙을 지키기 위해,
                  체질이 맞지 않으면 처방하지 않습니다.
                </p>
              </div>
              <div className="mt-8">
                <a
                  href={clinic.youtube.diet}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-black/[0.12] text-sm font-bold text-[#0a0a0a] hover:border-black/30 transition-colors duration-300"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" className="text-red-600" aria-hidden>
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                  엄마들을 위한 다이어트 채널
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 03 누적 통계 ── */}
      <section className="bg-[#0a0a0a] overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12 py-16 md:py-20">
          <p className="sn-reveal text-[10px] tracking-[0.25em] font-bold text-[var(--brand-primary)] uppercase mb-10 text-center">
            40대~갱년기 엄마들의 기초대사회복 다이어트 · 2026년 기준
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-3xl mx-auto mb-12">
            <div className="sn-reveal rounded-[22px] border border-white/[0.08] bg-white/[0.03] p-8 text-center">
              <p className="font-serif text-5xl md:text-6xl text-white tracking-tight">
                70,000<span className="text-2xl align-top">건+</span>
              </p>
              <p className="text-sm text-white/50 mt-3">누적 처방 (2026년 기준)</p>
            </div>
            <div className="sn-reveal rounded-[22px] border border-white/[0.08] bg-white/[0.03] p-8 text-center" style={{ transitionDelay: "70ms" }}>
              <p className="font-serif text-5xl md:text-6xl text-white tracking-tight">
                1~8<span className="text-2xl align-top">단계</span>
              </p>
              <p className="text-sm text-white/50 mt-3">
복용량 미세 조절 <span className="text-white/30 text-xs">(알약 개수로 조절)</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 border-t border-white/[0.07] pt-10">
            {[
              { num: "감량기", label: "2~3개월 설계" },
              { num: "요요방지기", label: "6개월 설계" },
              { num: "0.3%", label: "간수치 이상 발생률" },
              { num: "내원", label: "직접 보고 처방" },
            ].map((s, i) => (
              <div
                key={s.label}
                className="sn-reveal border-l border-[var(--brand-primary)] pl-4"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <p className="text-xl md:text-2xl font-extrabold text-white">{s.num}</p>
                <p className="text-xs md:text-sm text-white/50 mt-1.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 04 대상자 ── */}
      <section className="bg-white border-t border-black/[0.05]">
        <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12 py-24 md:py-32">
          <div className="text-center mb-14 sn-reveal">
            <Eyebrow label="For You" center />
            <h2 className="font-serif text-3xl md:text-4xl lg:text-[2.6rem] leading-tight tracking-[-0.025em] text-[#0a0a0a]">
              이런 분들께 매일감비환을 권합니다
            </h2>
            <p className="text-sm md:text-base text-[#525252] mt-4 max-w-xl mx-auto leading-[1.75]">
              해당되신다면 상담 한 번 받아보세요. 체질이 맞지 않으면 권하지 않습니다.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {targetGroups.map((g, i) => (
              <div
                key={g.title}
                className="sn-reveal rn-card bg-white border border-black/[0.07] rounded-[20px] p-7 hover:border-black/[0.14]"
                style={{ transitionDelay: `${(i % 3) * 65}ms` }}
              >
                <div className="w-11 h-11 rounded-xl bg-[var(--brand-primary-light)] text-[var(--brand-primary)] flex items-center justify-center mb-5">
                  {targetIcons[i]}
                </div>
                <p className="text-[11px] font-bold tracking-[0.2em] text-[#8C8A87] mb-3">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="font-semibold text-[15px] text-[#0a0a0a] leading-snug mb-3">{g.title}</h3>
                <p className="text-sm text-[#525252] leading-[1.75]">{g.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 04 원리 ── */}
      <section className="bg-[#F8F6F2] border-t border-black/[0.05]">
        <div className="mx-auto max-w-4xl px-5 md:px-8 py-24 md:py-32">
          <div className="text-center mb-14 sn-reveal">
            <Eyebrow label="Why" center />
            <h2 className="font-serif text-3xl md:text-4xl leading-tight tracking-[-0.025em] text-[#0a0a0a]">
              왜 굶을수록 살이 찌는가
            </h2>
          </div>
          <ol className="space-y-4">
            {[
              {
                step: "01",
                title: "굶으면 지방보다 근육이 먼저 빠집니다",
                desc: "칼로리를 급격히 줄이면 우리 몸은 지방 대신 근육을 에너지원으로 사용합니다. 빠른 체중 감소처럼 보이지만, 빠진 것의 상당 부분이 근육입니다.",
              },
              {
                step: "02",
                title: "근육이 줄면 기초대사량이 하락합니다",
                desc: "기초대사량의 약 30%는 근육이 담당합니다. 근육이 줄면 아무것도 안 해도 소모하는 칼로리가 줄어들고, 조금만 먹어도 살찌는 체질로 바뀝니다.",
              },
              {
                step: "03",
                title: "매일감비환은 기초대사량 회복을 먼저 합니다",
                desc: "단순 식욕 억제나 수분 배출이 아닌, 체지방 위주로 빠지게 하면서 기초대사량을 회복시키는 데 초점을 맞춥니다. 감량 후에도 체중이 유지되는 체질로 전환하는 것이 목표입니다.",
              },
            ].map((item, i) => (
              <li
                key={item.step}
                className="sn-reveal rn-card flex gap-5 md:gap-7 p-7 md:p-8 bg-white rounded-[20px] border border-black/[0.07] hover:border-black/[0.14]"
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <span className="font-serif text-[2rem] leading-none text-[var(--brand-primary)]/25 shrink-0 w-10 mt-1">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-bold text-lg text-[#0a0a0a] mb-2.5 tracking-[-0.02em]">{item.title}</h3>
                  <p className="text-sm text-[#525252] leading-[1.8]">{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── 06 8단계 용량 조절 안전성 ── */}
      <section className="bg-[#F8F6F2] border-t border-black/[0.05]">
        <div className="mx-auto max-w-4xl px-5 md:px-8 py-24 md:py-32">
          <div className="text-center mb-12 sn-reveal">
            <Eyebrow label="Safety" center />
            <h2 className="font-serif text-3xl md:text-4xl leading-[1.3] tracking-[-0.025em] text-[#0a0a0a]">
              부작용 걱정?
              <br />
              <span className="text-[var(--brand-primary)]">복용량을 줄이면 됩니다</span>
            </h2>
            <p className="text-sm text-[#525252] mt-5 max-w-xl mx-auto leading-[1.8]">
              두통·울렁거림·불면 등 부작용은 내 몸이 감당할 수 있는 것보다 강하게 복용했을 때 생깁니다.
              매일감비환은 1~8단계 알약 개수 조절로 본인에게 맞는 단계를 찾을 수 있습니다.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-5 mb-5">
            <div className="sn-reveal rn-card bg-white rounded-[20px] border border-black/[0.07] p-7 hover:border-black/[0.14]">
              <p className="text-[11px] font-bold text-[var(--brand-primary)] tracking-[0.18em] uppercase mb-4">1~8단계 조절</p>
              <h3 className="font-bold text-lg text-[#0a0a0a] mb-3 tracking-[-0.02em]">알약 개수로 미세 조정</h3>
              <p className="text-sm text-[#525252] leading-[1.8]">
                부작용이 생기면 한 단계 낮춰 알약 개수를 줄이면 해결됩니다.
                상담 시 체질과 반응을 보면서 본인에게 딱 맞는 단계를 찾아드립니다.
              </p>
            </div>
            <div className="sn-reveal rn-card bg-white rounded-[20px] border border-black/[0.07] p-7 hover:border-black/[0.14]" style={{ transitionDelay: "70ms" }}>
              <p className="text-[11px] font-bold text-[var(--brand-primary)] tracking-[0.18em] uppercase mb-4">간수치 안전 데이터</p>
              <h3 className="font-bold text-lg text-[#0a0a0a] mb-3 tracking-[-0.02em]">17,089명 처방 기준</h3>
              <p className="text-sm text-[#525252] leading-[1.8]">
                간수치 문제 발생률 <strong className="text-[#0a0a0a]">0.3% 이내</strong>. BMJ 2015 연구에서도
                마황 함유 한약의 간독성은 일반 의약품과 유사 수준임이 확인됐습니다.
              </p>
              <p className="text-xs text-[#8C8A87] mt-4">※ BMJ, 2015</p>
            </div>
          </div>

          <div className="sn-reveal bg-white rounded-[20px] border border-black/[0.07] p-7 text-center">
            <p className="text-sm text-[#525252] leading-[1.85]">
              마황(에페드린) 포함 사실을 투명하게 공개합니다.<br />
              체질이 맞지 않으면 처방하지 않고, 복용 중 이상 반응이 있으면 즉시 단계를 낮춥니다.
            </p>
          </div>
        </div>
      </section>

      {/* ── 07 처방 방식 정리 ──
          2026-09-18: 여기 있던 "마운자로·위고비 vs 매일감비환" 비교표를 걷어냈다.
          의료법 제56조는 다른 진료 방법과 비교하는 광고를 금지한다.
          타사 제품의 부작용을 나란히 적고 우리 쪽이 낫다고 보이게 하는 구성은 그 한가운데다.
          고객이 실제로 궁금해하는 것(주사 말고 다른 방법이 있나)은 우리 처방 방식을 그대로 보여 주는 것으로 답한다. */}
      <section className="bg-white border-t border-black/[0.05]">
        <div className="mx-auto max-w-4xl px-5 md:px-8 py-24 md:py-32">
          <div className="text-center mb-12 sn-reveal">
            <Eyebrow label="How it works" center />
            <h2 className="font-serif text-3xl md:text-4xl leading-tight tracking-[-0.025em] text-[#0a0a0a]">
              매일감비환은 <span className="whitespace-nowrap">어떤 방식인가</span>
            </h2>
          </div>
          <div className="sn-reveal overflow-x-auto rounded-[20px] border border-black/[0.07]">
            <table className="w-full text-sm bg-white">
              <thead className="bg-[#F8F6F2]">
                <tr>
                  <th className="text-left p-4 font-bold text-[#8C8A87] text-[11px] tracking-[0.18em] uppercase">항목</th>
                  <th className="text-left p-4 font-bold text-[var(--brand-primary)]">매일감비환</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { item: "복용 형태", ours: "알약 (한약 환제)" },
                  { item: "복용량 조절", ours: "1~8단계 — 알약 개수로 조절" },
                  { item: "핵심 약재", ours: "마황 (에페드린) — 기저질환 확인이 먼저" },
                  { item: "처방 설계", ours: "감량기 2~3개월 + 요요방지기 6개월" },
                  { item: "비용", ours: "2달 179,000원~" },
                  { item: "처방 방법", ours: "한의원 내원 진료 (네이버 예약)" },
                  { item: "반응이 있을 때", ours: "끊는 대신 한 단계 낮춰 다시 확인" },
                  { item: "확인이 필요한 경우", ours: "심혈관 질환·갑상선 기능 항진증·임신·수유·복용 중인 약" },
                ].map((row) => (
                  <tr key={row.item} className="border-t border-black/[0.05]">
                    <td className="p-4 font-medium text-[#525252] whitespace-nowrap">{row.item}</td>
                    <td className="p-4 text-[#0a0a0a]">{row.ours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#8C8A87] mt-4 text-center">
            ※ 반응과 적합 여부는 개인차가 있으며, 복용 전 상담에서 확인합니다.
          </p>
        </div>
      </section>

      {/* ── 08 가격표 (패키지 카드형) ── */}
      <section className="bg-[#F8F6F2] border-t border-black/[0.05]">
        <div className="mx-auto max-w-4xl px-5 md:px-8 py-24 md:py-32">
          <div className="text-center mb-12 sn-reveal">
            <Eyebrow label="Pricing" center />
            <h2 className="font-serif text-3xl md:text-4xl leading-tight tracking-[-0.025em] text-[#0a0a0a]">비용 안내</h2>
            <p className="text-sm text-[#525252] mt-4">기간이 길어질수록 가성비가 커져요</p>
          </div>

          {/* 추천 패키지 카드 — 순서: 3+9 → 2+6(추천) → 3달 → 2달 (2026-12-24) */}
          <div className="grid sm:grid-cols-2 gap-4 mb-5">
            <div className="sn-reveal rn-card relative rounded-[20px] border border-black bg-[#0a0a0a] text-white p-7">
              <p className="text-[11px] font-bold text-[var(--brand-primary)] tracking-[0.18em] uppercase mb-3">3달 감량 + 9개월 요요관리</p>
              <p className="font-serif text-[2.5rem] leading-none tracking-tight mb-3">479,000<span className="text-xl">원</span></p>
              <p className="text-sm font-bold text-white mb-1">한달 39,920원</p>
              <p className="text-xs text-white/50">체중 많이 빼야 하는 분 · 최대 효과</p>
            </div>
            <div className="sn-reveal rn-card relative rounded-[20px] border-2 border-[var(--brand-primary)] bg-[var(--brand-primary-light)] p-7" style={{ transitionDelay: "70ms" }}>
              <p className="absolute -top-3 left-5 bg-[var(--brand-primary)] text-white text-[11px] font-bold px-3 py-1 rounded-full">추천</p>
              <p className="text-[11px] font-bold text-[var(--brand-primary)] tracking-[0.18em] uppercase mb-3">2달 감량 + 6개월 요요관리</p>
              <p className="font-serif text-[2.5rem] leading-none text-[#0a0a0a] tracking-tight mb-3">339,000<span className="text-xl">원</span></p>
              <p className="text-sm font-bold text-[var(--brand-primary)] mb-1">한달 42,375원</p>
              <p className="text-xs text-[#525252]">감량 2달 + 요요방지 6개월 패키지</p>
            </div>
          </div>

          {/* 다이어트만 */}
          <div className="sn-reveal rounded-[20px] border border-black/[0.07] bg-white p-6 mb-4">
            <p className="text-[11px] font-bold text-[#8C8A87] tracking-[0.18em] uppercase mb-4">다이어트만</p>
            <div className="grid grid-cols-2 gap-3 text-center text-sm">
              <div>
                <p className="font-bold text-[#0a0a0a]">3달</p>
                <p className="text-[var(--brand-primary)] font-extrabold text-lg mt-1">259,000원</p>
                <p className="text-xs text-[#525252] mt-0.5">한달 86,400원</p>
              </div>
              <div>
                <p className="font-bold text-[#0a0a0a]">2달</p>
                <p className="text-[var(--brand-primary)] font-extrabold text-lg mt-1">179,000원</p>
                <p className="text-xs text-[#525252] mt-0.5">한달 89,500원</p>
              </div>
            </div>
          </div>

          <p className="text-xs text-[#8C8A87] mb-10 text-center">
            ※ 비용은 표시 시점 기준이며 변경될 수 있습니다. 자세한 처방은 상담 시 안내드립니다.
          </p>
          <div className="sn-reveal">
            <DietCTA center />
          </div>
        </div>
      </section>

      {/* ── 08 진료 절차 ── */}
      <section className="bg-white border-t border-black/[0.05]">
        <div className="mx-auto max-w-4xl px-5 md:px-8 py-24 md:py-32">
          <div className="text-center mb-12 sn-reveal">
            <Eyebrow label="Process" center />
            <h2 className="font-serif text-3xl md:text-4xl leading-tight tracking-[-0.025em] text-[#0a0a0a]">진료 절차</h2>
          </div>
          <ol className="space-y-3">
            {[
              "네이버 예약 (또는 전화 0507-1467-0195 · 카카오톡 문의)",
              "한의원 내원",
              "원장 송원석 대면 상담 (체질·생활 패턴 파악)",
              "체질에 맞춘 감비환 처방",
            ].map((step, i) => (
              <li
                key={i}
                className="sn-reveal flex gap-5 items-center p-5 md:p-6 bg-[#F8F6F2] rounded-[18px] border border-black/[0.05]"
                style={{ transitionDelay: `${i * 55}ms` }}
              >
                <span className="font-serif text-xl text-[var(--brand-primary)]/40 w-9 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[15px] text-[#0a0a0a] leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── 09 FAQ ── */}
      <section className="bg-[#F8F6F2] border-t border-black/[0.05]">
        <div className="mx-auto max-w-3xl px-5 md:px-8 py-24 md:py-32">
          <div className="text-center mb-12 sn-reveal">
            <Eyebrow label="FAQ" center />
            <h2 className="font-serif text-3xl md:text-4xl leading-tight tracking-[-0.025em] text-[#0a0a0a]">자주 묻는 질문</h2>
          </div>
          <div className="space-y-3 sn-reveal" style={{ transitionDelay: "80ms" }}>
            {faqs.map((f, i) => (
              <details
                key={i}
                className="group rounded-2xl border border-black/[0.07] bg-white p-5 md:p-6 hover:border-black/[0.18] transition-colors duration-300"
              >
                <summary className="cursor-pointer flex items-start gap-3 list-none select-none">
                  <span className="text-[var(--brand-primary)] font-bold shrink-0 text-sm pt-0.5">Q.</span>
                  <span className="flex-1 font-semibold text-[#0a0a0a] text-sm md:text-[15px] leading-snug">{f.q}</span>
                  <span
                    className="text-[#888] shrink-0 text-xs mt-1 group-open:rotate-180"
                    style={{ transition: "transform 0.3s cubic-bezier(0.16,1,0.3,1)" }}
                    aria-hidden
                  >
                    ▾
                  </span>
                </summary>
                <p className="mt-4 text-sm text-[#525252] leading-[1.8] pl-7">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── 10 다이어트 칼럼 ── */}
      <DietColumnsSection />

      {/* ── 12 mail100diet.com 링크 배너 ── */}
      <section className="bg-[#F5F2EC] border-t border-black/[0.05]">
        <div className="mx-auto max-w-4xl px-5 md:px-8 py-20 md:py-24 text-center sn-reveal">
          <Eyebrow label="More Info" center />
          <h2 className="font-serif text-2xl md:text-3xl leading-tight tracking-[-0.025em] text-[#0a0a0a] mb-3">
            영상으로 복용법을 보고 싶으시면
          </h2>
          <p className="text-sm text-[#525252] mb-8 leading-[1.75]">
            매일감비환 전용 홈페이지에서 복용 방법과 생활 관리 영상을 확인하실 수 있습니다.
          </p>
          <a
            href="https://mail100diet.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="rn-arrow inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white border border-black/[0.14] text-[#0a0a0a] font-bold text-sm hover:border-black/30 transition-colors duration-300"
          >
            매일감비환 전용 홈페이지 보기 <span aria-hidden>→</span>
          </a>
        </div>
      </section>

      {/* ── 12 FINAL CTA ── */}
      <section className="bg-[#0a0a0a] overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12 py-28 md:py-36 text-center sn-reveal">
          <Eyebrow label="Contact" center dark />
          <h2 className="font-serif text-4xl md:text-5xl lg:text-[4rem] text-white leading-[1.12] tracking-[-0.025em] mb-6">
            상담은 부담 없이,
            <br />
            <span className="text-white/70">처방은 체질 확인 후</span>
          </h2>
          <p className="text-white/40 mb-12 max-w-xl mx-auto text-base leading-[1.8]">
            안 맞는 분께는 권하지 않습니다. 한의원 내원 진료로 처방합니다.
            진료시간·휴일은 네이버 예약에서 확인해주세요.
          </p>
          <DietCTA dark center />
          <p className="mt-10 text-white/35 text-sm">
            서울 중랑구 공릉로 21 · 먹골역 도보 5분 · {clinic.contact.phone}
          </p>
        </div>
      </section>


    </>
  );
}

function DietColumnsSection() {
  const cols = getColumnsBySection("diet").slice(0, 3);
  if (!cols.length) return null;
  return (
    <section className="bg-white border-t border-black/[0.05]">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12 py-24 md:py-32">
        <div className="flex items-end justify-between gap-6 flex-wrap mb-14 sn-reveal">
          <div>
            <Eyebrow label="Column" />
            <h2 className="font-serif text-3xl md:text-4xl leading-tight tracking-[-0.025em] text-[#0a0a0a]">
              다이어트 칼럼
            </h2>
          </div>
          <Link
            href="/diet/columns"
            className="rn-arrow inline-flex items-center gap-2 text-sm font-bold text-[#0F0D0A] shrink-0"
          >
            전체 보기 <span aria-hidden>→</span>
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {cols.map((c: ColumnMeta, i: number) => {
            const img = getColumnImage(c);
            return (
              <div key={c.slug} className="sn-reveal" style={{ transitionDelay: `${i * 85}ms` }}>
                <Link
                  href={getColumnUrl(c)}
                  className="rn-card group block rounded-[22px] overflow-hidden border border-black/[0.07] hover:border-[var(--brand-primary)]/25 bg-white h-full"
                >
                  {img && (
                    <div className="relative aspect-video w-full overflow-hidden bg-[#EBE7DF]">
                      <Image
                        src={img}
                        alt={c.imageAlt ?? c.title}
                        fill
                        className="rn-zoom object-cover"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        unoptimized
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <p className="text-xs text-[#888] mb-2">{c.date}</p>
                    <p className="font-bold text-[15px] leading-snug line-clamp-2 text-[#0a0a0a] group-hover:text-[var(--brand-primary)] transition-colors duration-200">
                      {c.title}
                    </p>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
