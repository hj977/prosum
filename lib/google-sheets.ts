import { google } from "googleapis";
import { SheetRowData } from "./types";

// 구글 시트 클라이언트 생성
function getGoogleSheetsClient() {
  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    },
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  return google.sheets({ version: "v4", auth });
}

/**
 * 구글 시트에 새로운 행 추가
 * @param data 저장할 데이터
 * @returns 성공 여부
 */
export async function appendToSheet(data: SheetRowData): Promise<boolean> {
  try {
    const sheets = getGoogleSheetsClient();
    const spreadsheetId = process.env.GOOGLE_SHEET_ID;

    if (!spreadsheetId) {
      throw new Error("GOOGLE_SHEET_ID가 설정되지 않았습니다");
    }

    // 데이터를 배열 형태로 변환
    const values = [
      [
        data.timestamp,
        data.name,
        data.email,
        data.phone,
        data.interest,
        data.experience,
      ],
    ];

    // 시트에 데이터 추가
    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: "Sheet1!A:F", // 첫 번째 시트의 A~F 컬럼
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values,
      },
    });

    return true;
  } catch (error) {
    console.error("구글 시트 추가 오류:", error);
    throw new Error("데이터 저장 중 오류가 발생했습니다");
  }
}

/**
 * 관심 분야 한글 변환
 */
export function getInterestLabel(interest: string): string {
  const labels: Record<string, string> = {
    domestic: "국내 주식",
    foreign: "해외 주식",
    both: "국내 + 해외 주식",
    crypto: "암호화폐",
  };
  return labels[interest] || interest;
}

/**
 * 투자 경험 한글 변환
 */
export function getExperienceLabel(experience: string): string {
  const labels: Record<string, string> = {
    beginner: "초보 (1년 미만)",
    intermediate: "중급 (1-3년)",
    advanced: "고급 (3년 이상)",
  };
  return labels[experience] || experience;
}
