import Image from "next/image";

export default function Header() {
  return (
    <header className="inline-flex flex-col items-start justify-start self-stretch overflow-hidden bg-canvas px-6">
      <div className="inline-flex h-20 items-center justify-between self-stretch overflow-hidden">
        <figure className="inline-flex items-center justify-start gap-2.5 overflow-hidden">
          <Image
            loading="eager"
            src="/logo.svg"
            alt="Walkometer paw logo"
            width={25}
            height={25}
          />
          <p className="justify-start font-['Nunito'] text-2xl font-extrabold text-indigo-950">
            Walkometer
          </p>
        </figure>
      </div>
    </header>
  );
}
