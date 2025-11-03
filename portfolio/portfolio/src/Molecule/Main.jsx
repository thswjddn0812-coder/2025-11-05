import Text from "../Atom/Text";
import Image from "next/image";
const Main = () => {
    return (
    <section className="w-screen h-screen bg-black">
        <article className="flex border border-white justify-around">
            <div className="flex flex-col pl-[10px] border-white">
                <Text tailWind="text-[30px] text-[#636AE8] font-bold" text="혁신적인 기술로"></Text>
                <Text tailWind="text-[30px] text-[#636AE8] font-bold" text="미래를 구현합니다"></Text>
                <Text tailWind="text-[15px] text-white" text="저는 최첨단 솔루션을  구축하는 데 열정적인 프론트엔드 개발자입니다."></Text>
                <Text tailWind="text-[15px] text-white" text="다양한 프로젝트를 통해 깊은 전문성과 창의력을 선보입니다 ."></Text>
                <div className="flex pt-10 gap-10">
                    <Image src="/React-icon.svg.png" width={100} height={0} alt=""></Image>
                    <Image src="/Tailwind_CSS_Logo.png" width={100} height={50} alt=""></Image>
                    <Image src="/next-js-logo-png_seeklogo-321806.png" width={100} height={50} alt=""></Image>
                </div>
            </div>
            <Image src="/169f57e1a047f8b8.jpg" width={300} height={300} alt="이미지 설명"/>
        </article>
    <article>
        <Text tailWind="text-[30px] text-[#636AE8] font-bold" text="주요 프로젝트"></Text>

    </article>
    </section>
      );
}
 
export default Main;