import Link  from "next/link";
import Curiculum from "./cv/page";
import Contacts from "./contacts/page";
import experiences from "./experiences/page";
import Image from "../components/Image";
import {About}  from "@/components/About";
import { Footer } from "@/components/Footer";


export default function Home() {
  return (
    <div className="container">
      <main>
        <nav className="nav-bar">

          <div className="div-home">
            <Link href="/" className="home">Home</Link>
          </div>

          <div className="div-link-nav-bar">
          <Link href="/cv" className="link">CV</Link>
          <Link href="/experiences" className="link">Expériences pro</Link>
          <Link href="/contacts" className="link">Contacts</Link>
          </div>

        </nav>
        <Image/>
        <About/>
      </main>
      <Footer/>
    
    </div>
  );
}
