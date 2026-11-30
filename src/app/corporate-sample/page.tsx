import type { Metadata } from "next";
import CorporateSampleClient from "../zh/corporate-sample/CorporateSampleClient";

export const metadata: Metadata = {
  title: "企業用戶免費樣品申請（二入組）｜坪常日 Pingna Day",
  description:
    "坪常日氣泡茶企業用戶免費樣品申請。歡迎各公司行號與不同部門申請二入組體驗包種氣泡茶與橘香氣泡茶。",
};

export default function Page() {
  return <CorporateSampleClient />;
}
