"use client";
import Image from "next/image";
import Link from "next/link";
import { Download, Lock, ShieldCheck, Cpu } from "lucide-react";
import { FaGithub, FaYoutube } from "react-icons/fa";

const features = [
  {
    icon: ShieldCheck,
    title: "AES-256-GCM",
    desc: "Authenticated encryption with a passphrase and a separate recovery key.",
  },
  {
    icon: Lock,
    title: "Password protected",
    desc: "You choose the password used to encrypt your file.",
  },
  {
    icon: Cpu,
    title: "Runs locally",
    desc: "No servers, no uploads, no tracking. Everything stays on your device.",
  },
];

export default function Home() {
  return (
    <main
      className="min-h-screen bg-cover bg-center bg-no-repeat relative flex flex-col items-center justify-center px-5 py-16 text-stone-200"
      style={{ backgroundImage: "url('/background-emerald.png')" }}
    >
      <div className="absolute inset-0 bg-black/40 pointer-events-none" />

      <section className="relative z-10 w-full max-w-4xl text-center space-y-8">
        <div className="flex justify-center">
          <Image
            src="/logo.svg"
            alt="File Encrypter & Decrypter logo"
            width={160}
            height={160}
            priority
            className="object-contain drop-shadow-2xl"
          />
        </div>

        <div className="space-y-4">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-emerald-300">
            <Lock className="w-3 h-3" />
            Local-first file encryption
          </span>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
            File Encrypter / Decrypter
          </h1>
          <p className="mx-auto max-w-2xl text-sm md:text-base leading-relaxed text-stone-300/90">
            Wrap any file in AES-256-GCM security on your own machine. Pick
            Encrypt or Decrypt, choose your file, set a password and a separate
            recovery key — the app does the rest, with no command-line fuss and
            no uploads.
          </p>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-3">
          <Link
            href="https://github.com/itsmeprinceyt/file-encrypt-decrypter/releases/tag/latest"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-md bg-white/5 border border-white/15 hover:border-white/30 hover:bg-white/10 shadow-lg transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <Download className="w-4 h-4" />
            Download
          </Link>

          <Link
            href="https://www.youtube.com/watch?v=e7MSCbvnSZs"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-md bg-white/5 border border-white/15 hover:border-white/30 hover:bg-white/10 shadow-lg transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <FaYoutube className="w-4 h-4" />
            Watch Video
          </Link>

          <Link
            href="https://github.com/itsmeprinceyt/file-encrypt-decrypter"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-md bg-white/5 border border-white/15 hover:border-white/30 hover:bg-white/10 shadow-lg transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <FaGithub className="w-4 h-4" />
            GitHub
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-5 space-y-2 text-left"
            >
              <Icon className="w-5 h-5 text-emerald-300" />
              <p className="text-sm font-semibold text-stone-100">{title}</p>
              <p className="text-xs leading-snug text-stone-400">{desc}</p>
            </div>
          ))}
        </div>

        <p className="text-xs text-stone-400 leading-relaxed border-l-2 border-emerald-500/40 pl-3 mx-auto max-w-2xl text-left">
          Everything runs on your machine — your data never leaves it. Share the
          resulting{" "}
          <code className="text-stone-300 font-mono">.prince</code> file
          confidently and unlock it with its password and recovery key.
        </p>
      </section>

      <Link
        href="https://www.itsmeprince.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="relative z-10 mt-10 text-xs text-stone-400 hover:text-stone-200 transition-colors"
      >
        Made by @itsmeprinceyt
      </Link>
    </main>
  );
}
