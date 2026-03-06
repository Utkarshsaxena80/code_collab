import Image from "next/image";
import MyCodingSpace from "../components/MonacoEditor";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      


        <div className="w-full flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
        

          <div className="w-full mt-4">
            <MyCodingSpace />
          </div>
        </div>

      
        </div>
     
  );
}
