import React from 'react';
import { ArrowDownLeft, ArrowUpRight, LogOutIcon } from 'lucide-react';
import Image from "../assets/images/image-1.jpg";
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/auth", { replace: true });
  };

  return (
    <div className="h-screen w-full flex flex-col md:flex-row bg-white overflow-hidden font-sans">
      {/* LEFT PANEL: Interactive Area (White) */}
      <div className="w-full md:w-3/5 h-full flex flex-col relative bg-white order-2 md:order-1">
        <div className="flex-1 flex flex-col w-full h-full p-4 md:p-8 lg:p-12">
          {/* Header Navigation */}
          <div className="flex justify-end items-center mb-6 shrink-0">
            <div className="text-[10px] font-semibold tracking-wider text-gray-400 uppercase">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col justify-between max-w-2xl mx-auto w-full min-h-0">
            <div className="mb-6 shrink-0">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1 tracking-tight">
                Welcome!
              </h1>
              <p className="text-gray-500 text-sm">
                Stay organized and get things done.
              </p>
            </div>

            <div className="flex flex-col items-center justify-center">
              <p className='mb-4 text-2xl text-gray-900 tracking-tight font-medium'>You are authenticated!</p>
              <a
                href="https://github.com/harsh-varun/authflow-frontend"
                target="_blank"
                className="text-gray-700 text-sm hover:text-gray-950 flex gap-1 items-center hover:bg-gray-100 px-4 py-2 rounded-md transition-colors duration-200"
              >
                See source code
                <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="w-fit flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 transition-colors">
              <LogOutIcon size={14} />
              <button onClick={handleLogout} className="ml-2">
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL: Dashboard (Black/Pattern) */}
      <div className="w-full md:w-2/5 h-auto md:h-full bg-black text-white flex flex-col relative overflow-hidden order-1 md:order-2 shrink-0 border-b md:border-b-0 md:border-l border-gray-800">
        {/* Context Content (Overlay on top of pattern) */}
        <div className="relative z-10 p-6 md:p-8 lg:p-10 flex flex-col h-full pointer-events-none justify-center md:justify-start">
          <div className="flex flex-row md:flex-col items-center md:items-start justify-between md:justify-start">
            <div className="mb-0 md:mb-auto w-full">
              <div className="flex items-center justify-between md:block">
                <div className="w-8 h-8 text-white mb-0 md:mb-6">
                  {/* <LogoIcon className="w-full h-full" /> */}
                  <ArrowDownLeft size={36} />
                </div>
                <div className="md:hidden text-right">
                  <p className="text-sm font-bold">Focus Mode</p>
                </div>
              </div>

              <div className="hidden md:block">
                <h2 className="text-2xl font-bold tracking-tight mb-1">
                  {user?.name}
                </h2>
                <p className="text-gray-400 text-sm mb-8">{user?.email}</p>
                {/* <p className="text-gray-400 text-sm mb-8">{user?.id}</p> */}
              </div>
            </div>
          </div>
        </div>

        {/* Background Pattern */}
        <div className="absolute inset-0 z-0 opacity-40 mix-blend-screen pointer-events-none">
          <div className="absolute inset-0 flex items-center justify-center transform scale-125">
            <img src={Image} alt="" className="grayscale" />
            {/* <GeometricPattern /> */}
          </div>
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 z-0 bg-linear-to-b from-black via-black/80 to-transparent pointer-events-none"></div>
      </div>
    </div>
  );
};

export default Home;