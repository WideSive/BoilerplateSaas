export default function TestPage() {
  return (
    <div className="p-10 bg-background text-foreground min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Test DaisyUI</h1>

      {/* Test boutons DaisyUI */}
      <div className="space-y-4">
        <button className="btn btn-primary">Bouton Primary</button>
        <button className="btn btn-secondary">Bouton Secondary</button>
        <button className="btn btn-accent">Bouton Accent</button>
      </div>

      {/* Test autres composants DaisyUI */}
      <div className="mt-8 space-y-4">
        <div className="badge badge-primary">badge primary</div>
        <div className="alert alert-info">
          <span>Test alert</span>
        </div>
      </div>

      {/* Test Tailwind de base */}
      <div className="mt-8 p-4 bg-blue-500 text-white rounded">Test Tailwind de base (doit être bleu)</div>
    </div>
  );
}
