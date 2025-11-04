import MovieScreen from "@/src/molecule/MovieScreen";
import Ticket from "@/src/molecule/Ticket";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
const SubPage = () => {
  return (
    <div className="bg-black pt-[50px]">
      <Link href="/">
        <button className="w-[50px] h-[50px] rounded-[999px] bg-red-600 flex justify-center items-center ml-[50px]">
          <ArrowLeft />
        </button>
      </Link>
      <MovieScreen></MovieScreen>
      <Ticket></Ticket>
    </div>
  );
};

export default SubPage;
