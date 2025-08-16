// src/ui/Loader.jsx
function Loader() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-slate-200/40 backdrop-blur-sm z-50">
      <span className="loader-spin h-10 w-10 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"></span>
    </div>
  );
}

export default Loader;
