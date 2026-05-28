import React from 'react'
import Button from './Button'

const Header = () => {
  return (
    <div>
      <header className="w-full border-b-4 border-dotted border-beige-dark py-5 xl:py-10 grid grid-cols-1 xl:grid-cols-[1fr_auto_1fr] items-center">
  
        {/* Colonne gauche : vide mais seulement en desktop */}
        <div className="hidden sm:block"></div>

        {/* Colonne centre : ton logo */}
        <div className="flex justify-center">
         <img src="/logo.PNG" alt="Sweet Knit Logo" className="max-h-14 h-auto w-auto xl:max-h-40" />
        </div>

        {/* Colonne droite : menu */}
        <nav className="hidden xl:flex justify-end gap-6 text-base pr-15">
          <Button variant="secondary">
            Se connecter
          </Button>
          <Button variant="primary">
            S'inscrire
          </Button>
        </nav>

      </header>

      {/* Version mobile des liens */}
        <div className="flex xl:hidden justify-center items-center gap-4 text-sm border-b-4 border-dotted border-beige-dark 
        py-5">
          <Button variant="secondary">
            Se connecter
          </Button>
          <Button variant="primary">
            S'inscrire
          </Button>
        </div></div>
  )
}

export default Header
