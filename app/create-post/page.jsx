import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CreatePost } from "@/components/CreatePost";

export default function Page() {
  return (
    <div>
      <div className="text-center mt-4">
        <Button className="bg-yellow-200 text-blue-700" asChild>
          <Link href="/">ホーム</Link>
        </Button>
      </div>
      <CreatePost />
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">ログインしてください</h1>
        <Button asChild>
          <Link href="login">ログイン</Link>
        </Button>
      </div>
    </div>
  );
}
