import Button from "./Button";

const Hero = () => {
  return (
    <section className="text-center mt-10 text-text-title">
      <h2 className="text-3xl md:text-5xl mb-4">
        Crée ton tricot, à ta mesure.
      </h2>

      <p className="text-lg md:text-xl mb-6 font-light">
        Des patrons personnalisables, adaptés à ton corps et à ton fil.
      </p>

      <Button>
        Découvre les modèles
      </Button>
    </section>
  )
}

export default Hero