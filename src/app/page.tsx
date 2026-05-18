import MultiStepForm from '@/components/MultiStepForm';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 py-4 sm:py-8 px-2 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <header className="text-center mb-6 sm:mb-10">
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-amber-700 dark:text-amber-500 mb-2 sm:mb-3">
            Vedic Astrology Charts
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Generate traditional North Indian Diamond astrology charts
          </p>
        </header>

        <MultiStepForm />
      </div>
    </main>
  );
}
