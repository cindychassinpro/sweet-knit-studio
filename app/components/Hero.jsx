import Button from "./Button";

const Hero = () => {
  return (
    <section className="text-center mt-10 text-text-title">
      <h2 className="text-2xl xl:text-3xl mb-4">
        Crée ton tricot, à ta mesure.
      </h2>

      <p className="text-lg xl:text-xl mb-6 font-light">
        Des patrons personnalisables, adaptés à ton corps et à ton fil.
      </p>

      <div className="flex justify-center text-lg xl:text-2xl">
        <Button className="text-sm">
          Découvre les modèles
        </Button>
      </div>
    </section>
  )
}

export default Hero