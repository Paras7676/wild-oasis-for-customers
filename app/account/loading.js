import Spinner from "../_components/Spinner";

function Loading() {
  return (
    <div className="grid items-center justify-center">
      <Spinner />
      <p className="text-xl text-primary-200">Please Wait for few momemts...</p>
    </div>
  );
}

export default Loading;
