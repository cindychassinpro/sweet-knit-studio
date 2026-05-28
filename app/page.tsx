import Header from "./components/Header"
import Hero from "./components/Hero"
import Footer from "./components/Footer"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col text-2xl">
      <div className="bg-pink-lighter pb-10">
      <Header />
      <Hero />
      </div>
      <Footer />
    </main>
  );
}