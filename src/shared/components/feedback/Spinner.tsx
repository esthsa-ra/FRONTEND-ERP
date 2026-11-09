import { Spin } from "antd";

interface SpinnerProps {
  size?: "small" | "default" | "large";
}

export const Spinner = ({ size = "small" }: SpinnerProps) => {
  return (
    <div className="flex justify-center items-center w-full h-full p-30">
      <Spin size={size} />
    </div>
  );
};
