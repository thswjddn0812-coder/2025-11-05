import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Text from "@/src/Atom/Text";
import Link from "next/link";


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav>
          <ul className="flex x-screen justify-end text-white bg-black">
            <Link href="/"><li className="p-[20px]"><Text tailWind="text-[15px]" text="Portfolio"></Text></li></Link>
            <Link href="./Contactus"><li className="p-[20px]"><Text tailWind="text-[15px]" text="Contact"></Text></li></Link>
          </ul>
        </nav>
        {children}
      </body>
    </html>
  );
}
