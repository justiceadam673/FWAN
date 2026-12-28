import { Link, isRouteErrorResponse, useRouteError } from "react-router-dom";
import Logo from "../../assets/img/fwan.png";
import Produce from "./Produce";

const ErrorPage = () => {
  const error = useRouteError();
  const notFound = !error || (isRouteErrorResponse(error) && error.status === 404);
  if (!notFound) console.error(error);

  return (
    <main className='flex min-h-screen flex-col items-center justify-center bg-sky px-6 text-center'>
      <img src={Logo} alt='Fwan' className='h-10 w-auto' />
      <Produce kind='potato' className='mt-8 w-48 animate-float lg:w-64' />
      <h1 className='mt-6 max-w-[16ch] text-[34px] font-extrabold leading-[1.06] md:text-[56px]'>
        {notFound ? "We can’t find that page" : "Something went wrong"}
      </h1>
      <p className='mt-3 max-w-md text-lg'>
        {notFound
          ? "The link may be old or mistyped."
          : "Reload the page to try again. If it keeps happening, contact us."}
      </p>
      <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
        {notFound ? (
          <Link to='/collections' className='btn-primary'>
            Browse produce
          </Link>
        ) : (
          <button type='button' onClick={() => window.location.reload()} className='btn-primary'>
            Reload
          </button>
        )}
        <a href='/' className='btn-outline'>
          Go to the home page
        </a>
      </div>
    </main>
  );
};

export default ErrorPage;
