export type LinkItem = {
  /** 클릭 수 집계에 쓰는 고유 ID. 한 번 정하면 바꾸지 마세요. */
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 기준 경로 또는 외부 이미지 URL */
  image: string;
  links: LinkItem[];
};

// 내 프로필과 링크는 여기서 수정하세요.
// 지금은 화면 확인용 더미 값입니다. 진짜 내용으로 바꿔 주세요.
export const profile: Profile = {
  name: "김진호",
  bio: "개발자",
  image: "https://placehold.co/224x224/orange/white/png",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com/kjinho0012-max" },
    { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/" },
    { id: "blog", title: "Blog", url: "https://blog.naver.com/" },
  ],
};

export function findLink(id: string): LinkItem | undefined {
  return profile.links.find((link) => link.id === id);
}
