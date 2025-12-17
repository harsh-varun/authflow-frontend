
// A visual recreation of the geometric generative art.
// We use a 6x6 grid with merged cells to create the composition.
// Colors: primarily grays, blacks, and whites.

const GeometricPattern = () => {
  return (
    <div className="w-full h-full bg-black p-8 flex items-center justify-center overflow-hidden">
      <div className="w-full aspect-square max-w-[600px] grid grid-cols-6 grid-rows-6 gap-0">
        
        {/* Row 1 */}
        <div className="col-span-1 row-span-1 bg-gray-100 rounded-full m-2"></div>
        <div className="col-span-1 row-span-1 bg-zinc-800 flex items-center justify-center">
            <div className="w-full h-full bg-zinc-600 rounded-tl-full"></div>
        </div>
        <div className="col-span-2 row-span-2 bg-black relative">
             <div className="absolute top-0 right-0 w-full h-full bg-white rounded-bl-full"></div>
        </div>
        <div className="col-span-2 row-span-2 bg-zinc-900 flex items-center justify-center overflow-hidden">
             <div className="w-[120%] h-[120%] bg-zinc-800 rounded-full"></div>
             <div className="absolute w-[50%] h-[50%] bg-zinc-900 rounded-full"></div>
        </div>

        {/* Row 2 (Partial overlap with Row 1 col spans) */}
        <div className="col-span-1 row-span-1 bg-zinc-900 p-2 grid grid-cols-2 gap-1">
             <div className="bg-gray-200 rounded-full"></div>
             <div className="bg-gray-200 rounded-full"></div>
             <div className="bg-gray-200 rounded-full"></div>
             <div className="bg-gray-200 rounded-full"></div>
        </div>
        <div className="col-span-1 row-span-1 bg-zinc-800 flex items-center justify-center">
             <div className="w-8 h-8 bg-white rotate-45 transform"></div>
        </div>

        {/* Row 3 */}
        <div className="col-span-2 row-span-2 bg-zinc-800 relative overflow-hidden">
            <div className="absolute inset-0 bg-zinc-400" style={{clipPath: 'polygon(0 0, 100% 0, 50% 100%)'}}></div>
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-zinc-300 opacity-20"></div>
        </div>
        <div className="col-span-1 row-span-1 bg-black"></div>
        <div className="col-span-1 row-span-1 bg-zinc-800 rounded-tr-3xl"></div>
        <div className="col-span-2 row-span-2 bg-zinc-950 flex items-center justify-center relative">
            <div className="w-24 h-4 bg-white rotate-45 absolute top-4 right-4"></div>
             <div className="w-16 h-16 bg-zinc-700 rounded-full flex items-center justify-center">
                 <div className="w-6 h-6 bg-zinc-400 rounded-full"></div>
             </div>
        </div>

        {/* Row 4 */}
        <div className="col-span-1 row-span-1 bg-zinc-900 flex items-center justify-center p-3">
             <div className="grid grid-cols-3 gap-1 w-full h-full">
                {[...Array(9)].map((_, i) => <div key={i} className="bg-zinc-700 rounded-full"></div>)}
             </div>
        </div>
        <div className="col-span-1 row-span-1 bg-zinc-800 flex items-center justify-center">
             <div className="w-12 h-12 border-4 border-zinc-600 rounded-full"></div>
        </div>

        {/* Row 5 */}
        <div className="col-span-1 row-span-1 bg-black">
             <div className="w-full h-full bg-zinc-200" style={{clipPath: 'polygon(0 0, 100% 100%, 0 100%)'}}></div>
        </div>
        <div className="col-span-1 row-span-1 bg-white flex items-center justify-center">
             <div className="w-1/2 h-1/2 bg-black"></div>
        </div>
        <div className="col-span-1 row-span-1 bg-zinc-800 rounded-br-3xl"></div>
        <div className="col-span-1 row-span-1 bg-zinc-500 flex items-center justify-center">
            <div className="w-2/3 h-2/3 border-4 border-zinc-700 rounded-full"></div>
        </div>
        <div className="col-span-1 row-span-1 bg-black flex items-center justify-center">
             <div className="w-12 h-12 bg-zinc-800 rotate-12 opacity-50"></div>
             <div className="w-12 h-12 bg-zinc-700 -rotate-12 absolute opacity-50"></div>
        </div>
        <div className="col-span-1 row-span-1 bg-zinc-900">
             <div className="h-full w-full bg-zinc-800" style={{clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)'}}></div>
        </div>

        {/* Row 6 */}
        <div className="col-span-2 row-span-1 bg-zinc-900 relative">
             <div className="absolute bottom-0 left-0 w-16 h-16 border-4 border-zinc-700 rounded-full -ml-4 -mb-4"></div>
             <div className="absolute top-2 right-4 w-8 h-8 bg-white opacity-90 rounded-sm">
                <div className="w-4 h-4 bg-black m-2"></div>
             </div>
        </div>
        <div className="col-span-1 row-span-1 bg-white flex items-center justify-center">
             <div className="w-full h-full bg-zinc-900" style={{clipPath: 'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)'}}></div>
        </div>
        <div className="col-span-1 row-span-1 bg-zinc-800 flex items-center justify-center">
            <div className="w-full h-full bg-gray-500 rounded-tr-[50px] rounded-bl-[50px]"></div>
        </div>
        <div className="col-span-1 row-span-1 bg-zinc-900 flex items-center justify-center">
            <div className="w-12 h-6 border-t-4 border-white rounded-t-full mt-4"></div>
            <div className="w-12 h-6 border-b-4 border-white rounded-b-full mb-4 absolute top-8"></div>
        </div>
        <div className="col-span-1 row-span-1 bg-gray-400 p-2 grid grid-cols-3 gap-1">
             {[...Array(9)].map((_, i) => <div key={i} className="bg-black rounded-full"></div>)}
        </div>
        
      </div>
    </div>
  );
};

export default GeometricPattern;
