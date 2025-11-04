import ProjectCard from "@/src/molecule/ProjectCard";
import Image from "next/image";

export default function Home() {
  return (
    <div className="relative w-screen h-screen">
      <Image
        src="https://images.unsplash.com/photo-1520088258008-0f0a636a00a9?w=1080"
        alt="샘플 이미지"
        fill
        className="object-cover blur-md brightness-75"
        priority
      ></Image>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ">
        <ProjectCard></ProjectCard>
      </div>
    </div>
  );
}
