import Produce from "./Produce";

const PageLoader = ({ label = "Loading…" }) => (
  <div role='status' className='flex min-h-[70vh] flex-col items-center justify-center gap-4 px-6 text-center'>
    <span className='flex gap-2'>
      {["tomato", "pepper", "carrot"].map((kind, index) => (
        <span key={kind} className='block h-12 w-12 animate-bounce' style={{ animationDelay: `${index * 0.12}s` }}>
          <Produce kind={kind} className='h-full w-full' />
        </span>
      ))}
    </span>
    <p className='font-medium text-gray-600'>{label}</p>
  </div>
);

export default PageLoader;
