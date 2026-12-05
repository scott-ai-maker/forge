import Link from 'next/link'

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="flex min-h-dvh items-center justify-center bg-[#0f172a] px-6 py-12 text-slate-100"
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-[#1e293b]/80 p-8 text-center shadow-2xl">
        <p className="text-5xl font-extrabold tracking-tight text-amber-400">404</p>
        <h1 className="mt-2 text-xl font-bold tracking-wide text-white">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Client training and messaging now live inside NASM Edge.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-amber-500 px-6 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-400"
        >
          Back to Forge Athletic
        </Link>
      </div>
    </main>
  )
}
