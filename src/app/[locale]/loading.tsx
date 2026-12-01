import Image from "next/image";

export default function Loading() {
  return (
    <div className="page-loader" role="status" aria-live="polite" aria-label="Loading">
      <div className="page-loader-mark">
        <span className="page-loader-ring" aria-hidden="true" />
        <Image
          src="/images/logo-mark.png"
          alt=""
          width={100}
          height={83}
          priority
        />
      </div>
      <span className="page-loader-word">equilinks</span>
    </div>
  );
}
