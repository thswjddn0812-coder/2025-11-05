"use client";
import ProjectCard from "@/src/molecule/ProjectCard";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "animate.css";
import "@/src/styles/swiperCustom.css";
import { Film, Code2, GraduationCap, Award } from "lucide-react";
import { certificatesData, educationData, projects, skillsData } from "@/data";
import { useRef, useEffect, useState } from "react";
export default function Home() {
  // 여러 섹션 관찰용 state
  const [skillsVisible, setSkillsVisible] = useState(false);
  const [eduVisible, setEduVisible] = useState(false);
  const [certVisible, setCertVisible] = useState(false);
  // ref 각각 생성
  const skillsRef = useRef(null);
  const eduRef = useRef(null);
  const certRef = useRef(null);
  // 공통 옵저버 함수
  const useObserver = (ref, setVisible) => {
    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        },
        { threshold: 0.2 }
      );
      if (ref.current) observer.observe(ref.current);
      return () => observer.disconnect();
    }, []);
  };
  useObserver(skillsRef, setSkillsVisible);
  useObserver(eduRef, setEduVisible);
  useObserver(certRef, setCertVisible);
  return (
    <main className="w-full relative min-h-screen">
      {/* 배경 */}

      <div className="fixed top-0 left-0 w-full h-full -z-10">
        <Image
          src="/배경1.png"
          alt="샘플 이미지"
          fill
          className="object-cover brightness-75"
          priority
        />
      </div>

      {/* 상단 프로젝트 섹션 */}

      <div className="relative w-full h-screen">
        <div className="absolute top-[80px] left-[800px]">
          <Film className="animate__animated animate__zoomInDown text-red-700 w-[60px] h-[60px]" />
        </div>

        <div className="absolute top-[100px] left-[880px]">
          <span className="animate__animated animate__zoomInDown text-white">
            DEVELOPER CINEMA
          </span>
        </div>

        <div className="absolute top-[150px] left-[850px]">
          <span className="animate__animated animate__zoomInDown text-[#D1D5DC] text-[20px]">
            지금 상영 중인 프로젝트
          </span>
        </div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-7xl">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={50}
            slidesPerView={3}
            loop={true}
            pagination={{ clickable: true }}
            navigation={true}
            className="relative"
            breakpoints={{
              320: { slidesPerView: 1, spaceBetween: 20 },
              768: { slidesPerView: 2, spaceBetween: 40 },
              1280: { slidesPerView: 3, spaceBetween: 50 },
            }}
          >
            {projects.map((project, index) => (
              <SwiperSlide key={index} className="flex justify-center py-4">
                <Link href={project.href}>
                  <ProjectCard
                    className={"animate__animated animate__zoomInDown"}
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

      {/* 기술 스택 + 학력 + 자격증 */}

      <div className="w-full min-h-screen bg-transparent text-gray-200 py-24 px-4 sm:px-6 lg:px-8 shadow-2xl">
        <div className="container mx-auto max-w-7xl">
          {/* 기술 스택 */}

          <div
            ref={skillsRef}
            className={`transition-all duration-700 ${
              skillsVisible
                ? "animate__animated animate__fadeInUp"
                : "opacity-0 translate-y-10"
            }`}
          >
            <div className="text-center mb-16">
              <div className="flex justify-center items-center gap-2">
                <Code2 className="w-8 h-8 text-red-500" />

                <h2 className="text-3xl sm:text-4xl font-bold text-white">
                  기술 스택
                </h2>
              </div>

              <p className="text-lg text-gray-400 mt-4">
                다양한 장르를 소화하는 기술들
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {skillsData.map((category, i) => (
                <div
                  key={category.title}
                  className={`bg-slate-800 p-6 rounded-lg shadow-lg border border-slate-700 

                    transition-transform duration-300 ease-in-out hover:scale-105 

                    ${
                      skillsVisible
                        ? `animate__animated animate__fadeInUp animate__delay-${i}s`
                        : "opacity-0"
                    }`}
                >
                  <div className="flex items-center mb-4">
                    {category.icon}

                    <h3 className="text-xl font-semibold text-white ml-3">
                      {category.title}
                    </h3>
                  </div>

                  <ul className="space-y-2">
                    {category.skills.map((skill) => (
                      <li key={skill} className="text-gray-300">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* 학력 + 자격증 */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-24">
            {/* 학력 */}

            <div
              ref={eduRef}
              className={`transition-all duration-700 ${
                eduVisible
                  ? "animate__animated animate__fadeInLeft"
                  : "opacity-0 -translate-x-10"
              }`}
            >
              <div className="flex items-center gap-3 mb-6">
                <GraduationCap className="w-8 h-8 text-white" />

                <h3 className="text-2xl font-bold text-white">학력</h3>
              </div>

              <div className="space-y-6">
                {educationData.map((edu) => (
                  <div
                    key={edu.title}
                    className="bg-slate-800 p-5 rounded-lg flex items-center gap-4"
                  >
                    <div
                      className={`flex-shrink-0 p-3 rounded-full ${edu.bgColor}`}
                    >
                      {edu.icon}
                    </div>

                    <div className="flex-grow">
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="text-lg font-semibold text-white">
                          {edu.title}
                        </h4>

                        <div className="flex gap-2">
                          {edu.tags.map((tag) => (
                            <span
                              key={tag}
                              className={`text-xs font-medium px-2 py-0.5 rounded ${
                                tag === "졸업"
                                  ? "bg-gray-600 text-gray-200"
                                  : "bg-red-500 text-white"
                              }`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <p className="text-gray-400">{edu.description}</p>

                      <p className="text-sm text-gray-500 mt-1">{edu.period}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 자격증 */}

            <div
              ref={certRef}
              className={`transition-all duration-700 ${
                certVisible
                  ? "animate__animated animate__fadeInRight"
                  : "opacity-0 translate-x-10"
              }`}
            >
              <div className="flex items-center gap-3 mb-6">
                <Award className="w-8 h-8 text-white" />

                <h3 className="text-2xl font-bold text-white">자격증</h3>
              </div>

              <div className="space-y-6">
                {certificatesData.map((cert) => (
                  <div
                    key={cert.title}
                    className="bg-slate-800 p-5 rounded-lg flex items-center gap-4"
                  >
                    <div
                      className={`flex-shrink-0 p-3 rounded-full ${cert.bgColor}`}
                    >
                      {cert.icon}
                    </div>

                    <div className="flex-grow">
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="text-lg font-semibold text-white">
                          {cert.title}
                        </h4>

                        <span className="text-xs font-medium px-2 py-0.5 rounded bg-blue-600 text-white">
                          {cert.tags[0]}
                        </span>
                      </div>

                      <p className="text-gray-400">{cert.description}</p>

                      <p className="text-sm text-gray-500 mt-1">
                        {cert.period}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
