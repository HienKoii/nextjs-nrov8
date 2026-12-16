import Link from "next/link";

export default function Logo({ w = 70, h = "auto" }) {
  return (
    <Link href="/" className="flex-shrink-0">
      <img src="/imgs/logo/lion.png" alt="Ngọc Rồng Online" className="nro-logo" style={{ width: w, height: h, objectFit: "contain" }} />
    </Link>
  );
}
