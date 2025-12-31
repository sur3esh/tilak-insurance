export default function Unauthorized() {
  return (
    <div className="h-screen flex flex-col items-center justify-center text-center">
      <h1 className="text-3xl font-bold text-red-600">
        Access Denied
      </h1>
      <p className="text-slate-500 mt-2">
        You are not authorized to access admin panel.
      </p>
    </div>
  );
}
