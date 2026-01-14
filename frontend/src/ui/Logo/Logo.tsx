import Link from "next/link";
import Image from "next/image";

export default function Logo() {
  return (
    <Link href="/">
      <Image src="/logo.svg" alt="Майский" width={200} height={80} />
    </Link>
  );
}
