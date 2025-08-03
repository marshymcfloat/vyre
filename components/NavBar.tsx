import Image from "next/image";
import Link from "next/link";

export default function NavBar() {
  return (
    <div className="fixed top-0 left-0 w-full flex justify-center z-50  p-4">
      <nav
        className="
           max-w-md 
          flex items-center justify-center 
          h-16
          rounded-full 
          backdrop-blur-lg 
          border border-white/10 
          px-8
          bg-[linear-gradient(90deg,rgba(25,25,25,0)_0%,rgba(25,25,25,0.3)_25%,rgba(25,25,25,0.3)_75%,rgba(25,25,25,0)_100%)]
        "
      >
        <ul className="flex items-center   gap-6  text-sm md:text-[14px]">
          <li>
            <Link
              href="/"
              className="text-white font-medium hover:text-yellow-400 transition-colors duration-300"
            >
              Home
            </Link>
          </li>

          <li>
            <span className="font-bold text-2xl font-gothic tracking-[15px] text-white  cursor-default">
              VYRE
            </span>
          </li>
          <li>
            <Link
              href="/login"
              className="text-white font-medium hover:text-yellow-400 transition-colors duration-300"
            >
              Login
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
