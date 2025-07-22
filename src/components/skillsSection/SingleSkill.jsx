const SingleSkill = ({ imgSvg, text }) => {
  return (
    <div className="hover:-translate-y-10 transition-all duration-500">
      <div className="flex flex-col items-center gap-2 relative">
        <div className="bg-white text-cyan h-[75px] w-[81px] mt-2 flex items-center justify-center rounded-full hover:text-darkGrey hover:scale-105 transform transition-all duration-500 text-6xl border-4 border-orange">
          {imgSvg}
        </div>
        
        <p className="text-white font-bold text-center whitespace-pre-wrap break-words max-w-[80px] h-[40px] overflow-hidden leading-tight">
          {(text || "").split("\n").map((line, index) => (
           <span key={index} className="block">
           {line}
         </span>
            
          ))}
        </p>
      </div>
      <div className="w-[80px] h-[205px] bg-orange absolute top-[50px] -z-10"></div>
    </div>
  );
};

export default SingleSkill;
