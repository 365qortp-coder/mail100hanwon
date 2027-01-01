import type { Metadata, Viewport } from "next";
import { Noto_Sans_KR, Noto_Serif_KR } from "next/font/google";
import "./globals.css";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RevealObserver } from "@/components/RevealObserver";
import { clinic } from "@/data/clinic";
import { clinicSchema, directorSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";

const sans = Noto_Sans_KR({
  variable: "--font-pretendard",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "900"],
  display: "swap",
});

const serif = Noto_Serif_KR({
  variable: "--font-noto-serif-kr",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  // 폰 브라우저 맨 위 주소창 색. 2027-01-01 원장님 요청으로 초록 → 흰색
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(clinic.url),
  title: {
    default: `${clinic.name} | 매일감비환 다이어트·공진단·총명공진단`,
    template: `%s | ${clinic.name}`,
  },
  description: `${clinic.name}은 서울 중랑구 공릉로 21에 위치한 한의원입니다. 매일감비환 다이어트 한약, 공진단, 총명공진단, 통증 치료를 진행합니다. 다이어트 한약은 내원 진료로, 공진단은 서울 지역 비대면 진료도 가능합니다.`,
  applicationName: clinic.name,
  authors: [{ name: clinic.director.name }],
  generator: "Next.js",
  keywords: [
    clinic.name,
    "매일감비환",
    "감비환",
    "다이어트 한약",
    "한약 다이어트",
    "공진단",
    "총명공진단",
    "수능 공진단",
    "공진단 비대면",
    "중랑구 한의원",
    "먹골역 한의원",
    "노원 한의원",
    "동대문 한의원",
    "남양주 한의원",
    "송원석 원장",
  ],
  creator: clinic.director.name,
  publisher: clinic.name,
  formatDetection: {
    email: false,
    telephone: true,
    address: true,
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: clinic.url,
    siteName: clinic.name,
    title: `${clinic.name} | 매일감비환·공진단·총명공진단`,
    description: `서울 중랑구 매일백세한의원. 매일감비환 다이어트 한약, 공진단, 총명공진단. 공진단은 서울 지역 비대면 처방 가능.`,
    images: [
      {
        url: "/og-default.png",
        width: 1200,
        height: 630,
        alt: clinic.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: clinic.name,
    description: "매일감비환 다이어트·공진단·총명공진단 · 공진단 서울 비대면",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  verification: {
    google: "BAdKfaTYnNm2T9ADZ2qX78U1Y2HuhSlIm5LVQj1mxlk",
    other: {
      "naver-site-verification": "a51d61ffc56b56288bdb0c741de8f819dd8ff88a",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${sans.variable} ${serif.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <JsonLd id="schema-clinic" data={[clinicSchema(), directorSchema()]} />
        {/* 첫 페인트 전에 sn-js를 붙여 reveal 요소의 깜빡임을 방지 */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('sn-js')`,
          }}
        />
      </head>
      <body className="grain min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <Header />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
        <RevealObserver />
        {/* 핀셋포인트 전환 추적(G4) — 채널별 유입→문의 측정. 개인정보 수집 없음(익명 세션·경로만). */}
        <script async src="https://pincetpoint-geo.vercel.app/api/track.js?c=mail100hanwon" />
      </body>
    </html>
  );
}
