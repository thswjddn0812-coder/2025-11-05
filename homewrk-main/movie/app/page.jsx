"use client"; // 스와이퍼는 브라우저에서 동작하므로 클라이언트 컴포넌트여야 합니다.

import ProjectCard from "@/src/molecule/ProjectCard";
import Image from "next/image";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Film } from "lucide-react";

export const projects = [
  {
    href: "/ChainsawMan",
    src: "/체인소1.webp",
    title: "체인소맨",
    description: "지옥 같은 현실 속에서 살아남는 \n 악마 사냥꾼 이야기",
    startYear: "2019",
    duration: "7년",
    platform: "Netflix",
  },
  {
    href: "/JujutsuKaisen",
    src: "/주술회전2.jpg",
    title: "주술회전",
    description:
      "저주가 넘치는 세상 속에서 저주를\n 퇴치하는 주술사들의 이야기",
    startYear: "2020",
    duration: "5년",
    platform: "Netflix",
  },
  {
    href: "/DemonSlayer",
    src: "/귀칼2.PNG",
    title: "귀멸의 칼날",
    description:
      "가족을 잃은 소년이 귀살대가 되어 \n여동생을 인간으로 되돌리려는 여정",
    startYear: "2019",
    duration: "6년",
    platform: "Netflix",
  },

  {
    href: "/SpyFamily",
    src: "/스파이패밀리.webp",
    title: "스파이 패밀리",
    description: "서로의 정체를 숨긴 위장 가족의 \n 스파이 액션 코미디",
    startYear: "2022",
    duration: "3년",
    platform: "Disney+",
  },
  {
    href: "/AttackOnTitan",
    src: "/진격의 거인.avif",
    title: "진격의 거인",
    description:
      "거인이 모든 것을 지배하는 세상, \n 자유를 향한 인류의 처절한 싸움",
    startYear: "2013",
    duration: "10년",
    platform: "Laftel",
  },
];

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

      <div className="absolute top-[200px] left-[1100px]">
        <Film className="text-red-700 w-[60px] h-[60px]" />
      </div>
      <div className="absolute top-[220px] left-[1180px]">
        <span className="text-white">DEVELOPER CINEMA</span>
      </div>
      <div className="absolute top-[280px] left-[1150px]">
        <span className="text-[#D1D5DC] text-[20px]">
          지금 상영 중인 프로젝트
        </span>
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-7xl">
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={50}
          slidesPerView={3}
          centeredSlides={true}
          loop={true}
          pagination={{ clickable: true }}
          navigation={true}
          breakpoints={{
            320: {
              slidesPerView: 1,
              spaceBetween: 20,
            },

            768: {
              slidesPerView: 2,
              spaceBetween: 40,
            },

            1280: {
              slidesPerView: 3,
              spaceBetween: 50,
            },
          }}
        >
          {projects.map((project, index) => (
            <SwiperSlide key={index} className="flex justify-center py-4">
              {" "}
              <Link href={project.href}>
                <ProjectCard
                  src={project.src}
                  title={project.title}
                  description={project.description}
                  startYear={project.startYear}
                  duration={project.duration}
                  platform={project.platform}
                />
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
