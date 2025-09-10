import { Spinner } from "@material-tailwind/react";

const Loading = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-transparent">
      <Spinner className="h-12 w-12 text-green-600" />
    </div>
  );
};

export default Loading;
