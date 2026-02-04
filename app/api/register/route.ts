import { NextRequest, NextResponse } from "next/server";
import { RegistrationFormData, SheetRowData } from "@/lib/types";
import { getExperienceLabel, getInterestLabel } from "@/lib/google-sheets";

export async function POST(request: NextRequest) {
  try {
    // 요청 본문 파싱
    const body: RegistrationFormData = await request.json();

    // 필수 필드 검증
    if (!body.name || !body.email || !body.phone || !body.interest || !body.experience) {
      return NextResponse.json(
        { error: "모든 필드를 입력해주세요" },
        { status: 400 }
      );
    }

    // 이메일 형식 검증
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: "올바른 이메일 주소를 입력해주세요" },
        { status: 400 }
      );
    }

    // 구글 시트에 저장할 데이터 준비
    const sheetData: SheetRowData = {
      timestamp: new Date().toLocaleString("ko-KR", {
        timeZone: "Asia/Seoul",
      }),
      name: body.name,
      email: body.email,
      phone: body.phone,
      interest: getInterestLabel(body.interest),
      experience: getExperienceLabel(body.experience),
    };

    // Google Apps Script URL 확인
    const appsScriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL;

    if (appsScriptUrl) {
      // Google Apps Script로 데이터 전송
      try {
        const response = await fetch(appsScriptUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(sheetData),
          redirect: "follow",
        });

        const result = await response.json();

        if (result.success) {
          console.log("✅ 구글 시트에 데이터 저장 완료:", sheetData);
        } else {
          throw new Error(result.error || "Apps Script 저장 실패");
        }
      } catch (error) {
        console.error("❌ Apps Script 오류:", error);
        throw error;
      }
    } else {
      // Apps Script가 설정되지 않은 경우 콘솔에만 출력
      console.log("⚠️ Google Apps Script URL이 설정되지 않았습니다. 데이터를 콘솔에 출력합니다:");
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      console.log("📝 새 등록:");
      console.log(`   시간: ${sheetData.timestamp}`);
      console.log(`   이름: ${sheetData.name}`);
      console.log(`   이메일: ${sheetData.email}`);
      console.log(`   전화번호: ${sheetData.phone}`);
      console.log(`   관심분야: ${sheetData.interest}`);
      console.log(`   투자경험: ${sheetData.experience}`);
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    }

    // 성공 응답
    return NextResponse.json(
      {
        success: true,
        message: "등록이 완료되었습니다",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("등록 API 오류:", error);

    return NextResponse.json(
      {
        error: "서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
      },
      { status: 500 }
    );
  }
}
