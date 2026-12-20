import { NextResponse } from "next/server";
import { findLink } from "@/data/profile";
import { recordClick } from "@/lib/clicks";

// 링크 카드를 누르면 이 주소를 거쳐 클릭 수를 기록한 뒤 실제 링크로 이동합니다.
export async function GET(
  request: Request,
  { params }: RouteContext<"/go/[id]">,
) {
  const { id } = await params;
  const link = findLink(id);
  if (!link) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  await recordClick(link.id);
  return NextResponse.redirect(link.url);
}
