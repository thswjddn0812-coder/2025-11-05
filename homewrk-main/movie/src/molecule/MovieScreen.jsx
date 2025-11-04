import Image from "next/image";

const MovieScreen = () => {
  return (
    <section className="container mx-auto p-10">
      <div className="h-[800px] border-20 border-[#1D2837] rounded-2xl">
        <div className="w-full h-full text-white">
          {/* <div className="w-full h-full bg-red-300"></div> */}
          <Image
            src="/test.jpg"
            alt="체인소맨 이미지"
            // fill // 부모 크기 따라감
            width={1000}
            height={500}
            className="h-full w-full object-contain
              "
          />
        </div>
      </div>
    </section>
  );
};

export default MovieScreen;
