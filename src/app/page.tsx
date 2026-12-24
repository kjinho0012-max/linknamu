import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { profile } from "@/data/profile";

// 위쪽은 프로필(사진·이름·소개), 아래쪽은 링크 카드 목록. 한 줄로 가운데 정렬합니다.
export default function Home() {
  return (
    <main className="relative flex flex-1 justify-center overflow-hidden px-6 pt-20 pb-16 sm:px-8 sm:pt-28">
      {/* 유리 카드 뒤로 은은하게 비치는 빛 번짐 (장식용) */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-20 h-72 w-72 rounded-full bg-orange-200/50 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 -right-24 h-80 w-80 rounded-full bg-rose-200/40 blur-3xl"
      />

      <div className="relative w-full max-w-sm">
        <ProfileHeader
          name={profile.name}
          bio={profile.bio}
          image={profile.image}
        />
        <ul className="mt-12 flex flex-col gap-4">
          {profile.links.map((link) => (
            <li key={link.id}>
              <LinkCard link={link} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
