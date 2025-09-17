import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <p>welocome to sekigae</p>
      <Link href={"/sekigae"}>
        席替えしに行く
      </Link>
      <Link href={"/auth/login"}>
        ログインしに行く
      </Link>
    </div>
  );
}
