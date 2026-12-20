import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { profile } from "@/data/profile";

// wireframe.png 구성: 둥근 카드 안에 위쪽은 프로필(사진·이름·소개), 아래쪽은 링크 카드 3개.
export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center sm:p-8">
      <div className="flex min-h-dvh w-full max-w-md flex-col bg-white px-8 pt-16 pb-12 sm:min-h-[44rem] sm:rounded-[3rem] sm:border sm:border-zinc-300 sm:shadow-lg dark:bg-zinc-900 sm:dark:border-zinc-700">
        <ProfileHeader
          name={profile.name}
          bio={profile.bio}
          image={profile.image}
        />
        <ul className="mt-16 flex flex-col gap-5 sm:mt-auto sm:px-6">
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
