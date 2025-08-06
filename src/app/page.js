import Blogs from "@/components/Blogs";
import FooterContent from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
export default function Home() {
  return (
    <div className="home">
     <header>
       <Navbar/>
       <Hero/>
     </header>
     <main>
      <Blogs/>
     </main>
     <footer>
      <FooterContent/>
     </footer>

    </div>
  );
}
