import { CreateTwitterPost } from "@/features/create-twitter-post";
import { TwitterFeed } from "@/widgets/twitter-feed";

export default function Feed() {
  return (
    <div className="flex flex-col w-[540px]">
      <div className="sticky top-0 bg-background/80 backdrop-blur-md border-b border-border p-4 z-10">
        <h1 className="text-xl font-bold">Home</h1>
      </div>
      <div className="border-border p-4">
        <div className="flex gap-3">
          <CreateTwitterPost />
        </div>
      </div>
      <TwitterFeed />
    </div>
  );
}
