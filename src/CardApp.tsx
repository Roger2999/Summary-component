import "./CardApp.css";
import { SkillArticle } from "./components/SkillArticle";
import { data } from "./data";
export const CardApp = () => {
  return (
    <>
      <div className="card-container flex justify-center items-center w-dvw h-dvh bg-[#ecf2ff]">
        <div className="card flex flex-row rounded-xl w-[600px] max-w-4/5 h-[500px]">
          <div className="results flex flex-1  gap-4 items-center justify-center flex-col rounded-3xl shadow-2xl">
            <h2 className="text-[20px] text-gray-300 font-semibold">
              Your Result
            </h2>
            <div className="circle flex flex-col justify-center items-center gap-2 rounded-full h-44 w-44">
              <p className="text-6xl text-gray-50 font-bold">76</p>
              <p className="text-gray-400 font-semibold">of 100</p>
            </div>
            <h3 className="text-3xl text-gray-50">Great</h3>
            <p className="p-4 text-center text-gray-300 font-semibold">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos,
              dolorem doloremque ullam deleniti aliquid sunt nemo
              necessitatibus.
            </p>
          </div>

          <div className="summary flex gap-6 items-center justify-start flex-col flex-1 rounded-3xl bg-[#ffffff] shadow-2xl ">
            <h2 className="text-[20px] text-gray-800 font-semibold mt-10">
              Summary
            </h2>
            {data.map((item) => (
              <SkillArticle
                key={item.category}
                category={item.category}
                bgColor={item.color}
                score={item.score}
                icon={item.icon}
                className="font-semibold"
              />
            ))}
            <button className="bg-[#5d3efb] text-gray-50 p-3 rounded-full w-[80%] mt-5 font-semibold hover:bg-[#9277ff] transition-colors duration-300">
              Continue
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
