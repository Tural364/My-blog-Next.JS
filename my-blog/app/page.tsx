import LikeArticleButton from "@/src/components/LikeArticleButton"
export const revalidate = 30


export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1>My blog</h1>
        <div>
          <h3>1. I started learning Next.js.</h3>
          <LikeArticleButton />
        </div>
        <div>
          <h3>2. This is my first homework assignment using Next.js.</h3>
          <LikeArticleButton />
        </div>
        <div>
          <h3>3. I like Next.js.</h3>
          <LikeArticleButton />
        </div>
        <p>{new Date().toLocaleString()}</p>
      </main>
    </div>
  );
}
