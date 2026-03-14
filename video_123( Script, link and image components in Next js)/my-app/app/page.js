import Image from "next/image";

export default function Home() {
  return (
    // image commponent se image ka size kam hoo jaata hai
    <div className="container mx-auto bg-red-500 border-4 border-white my-2 size-80">
      <Image className="mx-auto" width={700} height={700} src="https://www.menucool.com/slider/prod/image-slider-3.jpg" alt="" />
    </div>
  );
}
