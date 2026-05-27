import Link from "next/link";

export default function Home() {
  return (
    <div className="h-10 border-2 flex items-center justify-center">
      <i className="font-bold">Get hit with latest and trending news with news arrow !</i>
      <Link href="/signup">Sign up</Link>
      <Link href="/login">Log in</Link>
    </div>
  );
}
