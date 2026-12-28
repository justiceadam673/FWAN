const PageLoader = ({ label = "Loading…" }) => (
  <div role='status' className='flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center font-[Poppins]'>
    <span className='h-9 w-9 animate-spin rounded-full border-[3px] border-[#3D8236]/20 border-t-[#3D8236]' />
    <p className='text-sm text-gray-600'>{label}</p>
  </div>
);

export default PageLoader;
