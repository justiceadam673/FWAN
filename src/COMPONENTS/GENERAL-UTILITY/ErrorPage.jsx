import { Link, isRouteErrorResponse, useRouteError } from "react-router-dom";
import Logo from "../../assets/img/fwan.png";

const ErrorPage = () => {
  const error = useRouteError();
  const notFound = !error || (isRouteErrorResponse(error) && error.status === 404);
  if (!notFound) console.error(error);

  return (
    <main className='flex min-h-screen flex-col items-center justify-center bg-[#f8faf8] px-6 text-center font-[Poppins]'>
      <img src={Logo} alt='Fwan' className='h-10 w-auto' />
      <h1 className='kodchasan-semibold mt-10 text-[30px] leading-tight text-[#1E1E1E] md:text-[42px]'>
        {notFound ? "We can’t find that page" : "Something went wrong"}
      </h1>
      <p className='mt-3 max-w-md text-gray-600'>
        {notFound
          ? "The link may be old or mistyped."
          : "Reload the page to try again. If it keeps happening, contact us."}
      </p>
      <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
        {notFound ? (
          <Link to='/collections' className='flex min-h-12 items-center justify-center rounded-xl bg-[#3D8236] px-6 font-medium text-white hover:bg-[#2c7125]'>
            Browse produce
          </Link>
        ) : (
          <button type='button' onClick={() => window.location.reload()} className='min-h-12 rounded-xl bg-[#3D8236] px-6 font-medium text-white hover:bg-[#2c7125]'>
            Reload
          </button>
        )}
        <a href='/' className='flex min-h-12 items-center justify-center rounded-xl border border-gray-300 bg-white px-6 font-medium text-[#1E1E1E] hover:border-[#3D8236]'>
          Go to the home page
        </a>
      </div>
    </main>
  );
};

export default ErrorPage;
