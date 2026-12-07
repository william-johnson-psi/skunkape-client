import Image from "next/image";
import Link from "next/link";
import banner from "../images/skunkapebanner.png";

export default function WebsiteTitle() {
  return (
    <Link href="/">
      <Image src={banner} alt="Skunkape Society" priority className="h-16 w-auto" />
    </Link>
  );
}
