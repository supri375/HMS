import { Head, usePage } from "@inertiajs/react";
import Navbar from "@/components/Frontend/NavBar";

interface PageProps {
  auth: {
    user?: any;
  };
}

export default function Welcome({
  canRegister = true,
}: {
  canRegister?: boolean;
}) {
  const { auth } = usePage<PageProps>().props;

  return (
    <>
      <Head title="Supreme Hotel">
        <link rel="preconnect" href="https://fonts.bunny.net" />
        <link
          href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
          rel="stylesheet"
        />
      </Head>

      <div className="min-h-screen bg-[#FDFDFC] text-[#1b1b18] dark:bg-[#0a0a0a]">
        <Navbar auth={auth} canRegister={canRegister} />

        {/* Hero Section */}
        <section className="flex flex-col items-center justify-center px-6 py-20 text-center">
          <h1 className="mb-6 text-4xl font-bold lg:text-6xl">
            Welcome to Supreme Hotel
          </h1>

          <p className="mb-8 max-w-2xl text-lg text-neutral-600 dark:text-neutral-400">
            Experience luxury, comfort, and unforgettable hospitality.
          </p>

          <a
            href="/book"
            className="rounded-md bg-black px-8 py-3 text-white transition hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
          >
            Book Your Stay
          </a>
        </section>
      </div>
    </>
  );
}