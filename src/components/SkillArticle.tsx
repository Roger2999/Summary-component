interface Props extends React.ComponentPropsWithRef<"div"> {
  category: string;
  score: number;
  icon: string;
  bgColor?: string;
  className?: string;
}

export const SkillArticle = ({
  category,
  score,
  icon,
  bgColor,
  className,
  ...props
}: Props) => {
  const baseClasses =
    "flex justify-between w-[90%] rounded-2xl h-12 p-3 hover:opacity-80 transition-opacity duration-200";
  return (
    <>
      <div
        {...props}
        className={`${baseClasses} ${className || ""}`}
        style={{ backgroundColor: bgColor }}
      >
        <div className="flex gap-3 items-center">
          <img src={icon} alt={`${category} icon`} />
          <div className="">{category}</div>
        </div>
        <div className="">
          {score}
          <span className="text-gray-500 font-semibold">/100</span>
        </div>
      </div>
    </>
  );
};
