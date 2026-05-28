export default function Home() {
  return (
    <main className="flex min-h-screen flex-col text-2xl">
      <div className="bg-pink-lighter pb-10">
      <header className="w-full border-b-4 border-dotted border-beige-dark py-10 grid grid-cols-3 items-center">
  
        {/* Colonne gauche : vide pour l’instant */}
        <div></div>

        {/* Colonne centre : ton logo */}
        <div className="flex justify-center">
         <img src="/logo.PNG" alt="Sweet Knit Logo" className="max-h-40 h-auto w-auto md:max-h-40" />
        </div>

        {/* Colonne droite : menu */}
        <nav className="hidden md:flex justify-end gap-6 text-base pr-15">
          <button className="bg-pink-lighter border border-beige-dark text-text-body px-6 py-3 rounded-lg leading-snug shadow-lg shadow-grey-400 hover:scale-105 transition-transform duration-300">
          Se connecter
          </button>
          <button className="bg-purple-dark text-white px-6 py-3 rounded-full leading-snug shadow-lg shadow-grey-400 hover:scale-105 transition-transform duration-300">
          S'inscrire
          </button>
        </nav>

      </header>

      {/* Version mobile des liens */}
        <div className="flex md:hidden justify-center items-center gap-4 text-base border-b-4 border-dotted border-beige-dark py-10">
          <button className="bg-pink-lighter border border-beige-dark text-text-body px-6 py-3 rounded-lg leading-snug shadow-lg shadow-grey-400 hover:scale-105 transition-transform duration-300">
          Se connecter
          </button>
          <button className="bg-purple-dark text-white px-6 py-3 rounded-full leading-snug shadow-lg shadow-grey-400 hover:scale-105 transition-transform duration-300">
          S'inscrire
          </button>
        </div>

      <section className="text-center mt-10 text-text-title">
        <h2 className="text-3xl md:text-5xl mb-4">
        Crée ton tricot, à ta mesure.
        </h2>

        <p className="text-lg md:text-xl mb-6 font-light">
        Des patrons personnalisables, adaptés à ton corps et à ton fil.
        </p>

        <button className="bg-purple-dark text-white px-6 py-3 rounded-full leading-snug shadow-lg shadow-grey-400 hover:scale-105 transition-transform duration-300">
        Découvre les modèles
        </button>
      </section>
      </div>
    </main>
  );
}