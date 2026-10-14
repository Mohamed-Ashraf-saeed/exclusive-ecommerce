import { useNavigate } from "react-router-dom";
type ButtonProps = {
  name: string;
  to?: string;
  onClickFunc?: () => void;
  btnWidth: string;
  type: "submit" | "reset" | "button" | undefined;
  testId?: string;
};

export default function Button({
  name,
  to,
  type,
  onClickFunc,
  btnWidth,
  testId,
}: ButtonProps) {
  const handleClick = () => {
    if (to) {
      navigate(to);
    } else if (onClickFunc) {
      onClickFunc();
    }
  };

  const navigate = useNavigate();

  return (
    <button
      className="bg-primary hover:bg-primary/80 flex h-14 w-full cursor-pointer justify-center py-4 text-[16px] font-medium text-white transition-all duration-200 hover:scale-105 hover:shadow-lg"
      style={{ width: btnWidth }}
      onClick={handleClick}
      type={type}
      data-testid={testId}
    >
      {name}
    </button>
  );
}
