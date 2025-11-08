
 
const Footer = () => {
  return (
    <footer className="w-screen bg-black py-4 text-white ">
      <div className="container  h-[10vh] mx-auto flex flex-col items-center justify-around gap-4 px-4 md:flex-row">
        <p className="text-center text-sm font-light md:text-left">
          ©Vito 2025. All rights reserved
        </p>

        <a
          href="#privacy-policy"
          className="text-center text-sm font-light hover:underline md:text-right  "
        >
          Privacy Policy
        </a>
      </div>
    </footer>
  );
};

export default Footer;