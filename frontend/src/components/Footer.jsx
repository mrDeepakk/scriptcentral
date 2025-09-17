import { Heart, Code, Github } from "lucide-react";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="flex items-center justify-between bg-slate-50 p-10">
      <div>
        <p className="text-sm text-slate-500 ml-6 py-4">
          &copy; {year} Script Central. All rights reserved.
        </p>
      </div>
      <div className="flex items-center text-slate-400">
        <span className="mr-2">Crafted with</span>
        <Heart className="h-4 w-4 text-red-500 mx-1" />
        <span className="mx-2">by</span>
        <a
          href="https://github.com/mrdeepakk"
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-orange-400 flex items-center group relative"
        >
          <Code className="h-4 w-4 mr-1" />
          Deepak Kumar
          <Github className="h-4 w-4 ml-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute -right-5" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
