import React from 'react'
import { FaInstagram } from "react-icons/fa";
import { SiRavelry } from "react-icons/si";

const Footer = () => {
  return (
    <footer className="w-full bg-pink-lighter py-5 mt-5 text-center text-sm text-text-title">
        <h2 className="text-sm xl:text-lg mb-2">A propos</h2>
        <p className="mb-4 text-xs xl:text-sm font-light">
          Je suis Cindy, créatrice de Sweet Knit Studio. <br />
          Je conçois des patrons doux, inclusif et personnalisables.
        </p>
        
        <div className="w-full text-xs xl:text-lg mt-2 border-beige-dark border-t-4 border-dotted py-4 grid grid-cols-3 justify-items-center">
          <div className=" text-pink-dark text-sm xl:text-xl gap-2 xl:gap-4 flex flex-col items-center">
             <a href="https://instagram.com/sweet_knit_sk" target="_blank">
            <FaInstagram/>
            </a>
            <a href="https://www.ravelry.com/designers/sweet-knit" target="_blank">
            <SiRavelry />
            </a>
          </div>

          <div className="flex flex-col items-center gap-2">
            <a href="#" className="text-beige-dark hover:underline mx-2">Accueil</a>
            <a href="#" className="text-beige-dark hover:underline mx-2">Les modèles</a>
          </div>
    
          <div className="flex flex-col items-center gap-2">
            <a href="#" className="text-beige-dark hover:underline mx-2">Contact</a>
            <a href="#" className="text-beige-dark hover:underline mx-2">Mentions légales</a>
            </div>
          </div>
          
        <div className="text-xs xl:text-sm mt-2 font-light-italic text-beige-dark">
          &copy; 2026 Sweet Knit Studio. Tous droits réservés.
        </div>
      </footer>
  )
}

export default Footer
