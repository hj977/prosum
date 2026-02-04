"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckCircle2, Loader2, Mail, Phone, User } from "lucide-react";
import { RegistrationFormData } from "@/lib/types";

// 폼 유효성 검사 스키마
const formSchema = z.object({
  name: z.string().min(2, "이름은 2자 이상이어야 합니다"),
  email: z.string().email("올바른 이메일 주소를 입력해주세요"),
  phone: z.string().min(10, "올바른 전화번호를 입력해주세요"),
  interest: z.enum(["domestic", "foreign", "both", "crypto"], {
    required_error: "관심 분야를 선택해주세요",
  }),
  experience: z.enum(["beginner", "intermediate", "advanced"], {
    required_error: "투자 경험을 선택해주세요",
  }),
});

export function RegistrationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: RegistrationFormData) => {
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("등록 중 오류가 발생했습니다");
      }

      setIsSuccess(true);
      reset();

      // 3초 후 성공 메시지 초기화
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "등록에 실패했습니다");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <section id="registration" className="py-20 px-4 bg-surface">
        <div className="max-w-2xl mx-auto">
          <Card className="bg-background border-gold-primary/30">
            <CardContent className="pt-12 pb-12 text-center space-y-4">
              <CheckCircle2 className="w-16 h-16 text-gold-primary mx-auto" />
              <h3 className="text-2xl font-bold text-gold-primary">
                등록이 완료되었습니다!
              </h3>
              <p className="text-text-secondary">
                곧 이메일로 투자 인사이트를 보내드리겠습니다.
                <br />
                감사합니다.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section id="registration" className="py-20 px-4 bg-surface">
      <div className="max-w-2xl mx-auto">
        <Card className="bg-background border-border">
          <CardHeader className="text-center space-y-2">
            <CardTitle className="text-3xl font-bold">
              <span className="text-gold-primary">무료</span>로 시작하세요
            </CardTitle>
            <p className="text-text-secondary">
              검증된 투자 전략과 인사이트를 받아보세요
            </p>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* 이름 */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-text-primary">
                  이름 *
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
                  <Input
                    id="name"
                    {...register("name")}
                    placeholder="홍길동"
                    className="pl-10 bg-surface border-border focus:border-gold-primary text-text-primary"
                  />
                </div>
                {errors.name && (
                  <p className="text-sm text-red-500">{errors.name.message}</p>
                )}
              </div>

              {/* 이메일 */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-text-primary">
                  이메일 *
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
                  <Input
                    id="email"
                    type="email"
                    {...register("email")}
                    placeholder="your@email.com"
                    className="pl-10 bg-surface border-border focus:border-gold-primary text-text-primary"
                  />
                </div>
                {errors.email && (
                  <p className="text-sm text-red-500">{errors.email.message}</p>
                )}
              </div>

              {/* 전화번호 */}
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-text-primary">
                  전화번호 *
                </Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
                  <Input
                    id="phone"
                    {...register("phone")}
                    placeholder="010-1234-5678"
                    className="pl-10 bg-surface border-border focus:border-gold-primary text-text-primary"
                  />
                </div>
                {errors.phone && (
                  <p className="text-sm text-red-500">{errors.phone.message}</p>
                )}
              </div>

              {/* 관심 분야 */}
              <div className="space-y-2">
                <Label htmlFor="interest" className="text-text-primary">
                  관심 분야 *
                </Label>
                <Select
                  onValueChange={(value) =>
                    setValue("interest", value as RegistrationFormData["interest"])
                  }
                >
                  <SelectTrigger className="bg-surface border-border focus:border-gold-primary text-text-primary">
                    <SelectValue placeholder="선택해주세요" />
                  </SelectTrigger>
                  <SelectContent className="bg-surface border-border">
                    <SelectItem value="domestic" className="text-text-primary">
                      국내 주식
                    </SelectItem>
                    <SelectItem value="foreign" className="text-text-primary">
                      해외 주식
                    </SelectItem>
                    <SelectItem value="both" className="text-text-primary">
                      국내 + 해외 주식
                    </SelectItem>
                    <SelectItem value="crypto" className="text-text-primary">
                      암호화폐
                    </SelectItem>
                  </SelectContent>
                </Select>
                {errors.interest && (
                  <p className="text-sm text-red-500">{errors.interest.message}</p>
                )}
              </div>

              {/* 투자 경험 */}
              <div className="space-y-2">
                <Label htmlFor="experience" className="text-text-primary">
                  투자 경험 *
                </Label>
                <Select
                  onValueChange={(value) =>
                    setValue("experience", value as RegistrationFormData["experience"])
                  }
                >
                  <SelectTrigger className="bg-surface border-border focus:border-gold-primary text-text-primary">
                    <SelectValue placeholder="선택해주세요" />
                  </SelectTrigger>
                  <SelectContent className="bg-surface border-border">
                    <SelectItem value="beginner" className="text-text-primary">
                      초보 (1년 미만)
                    </SelectItem>
                    <SelectItem value="intermediate" className="text-text-primary">
                      중급 (1-3년)
                    </SelectItem>
                    <SelectItem value="advanced" className="text-text-primary">
                      고급 (3년 이상)
                    </SelectItem>
                  </SelectContent>
                </Select>
                {errors.experience && (
                  <p className="text-sm text-red-500">
                    {errors.experience.message}
                  </p>
                )}
              </div>

              {/* 에러 메시지 */}
              {error && (
                <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
                  <p className="text-sm text-red-500">{error}</p>
                </div>
              )}

              {/* 제출 버튼 */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gold-primary hover:bg-gold-dark text-background font-semibold py-6 text-lg"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    등록 중...
                  </>
                ) : (
                  "무료로 시작하기"
                )}
              </Button>

              <p className="text-xs text-text-secondary text-center">
                등록하시면 이메일로 투자 인사이트와 뉴스레터를 보내드립니다.
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
