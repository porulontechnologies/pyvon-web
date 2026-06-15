import { Zap } from 'lucide-react';

export default function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-4">
        <div className="w-14 h-14 bg-primary-600 rounded-2xl flex items-center justify-center pulse-green">
          <Zap className="w-8 h-8 text-white" />
        </div>
        <p className="text-gray-500 font-medium">Loading Pyvon Tech…</p>
      </div>
    </div>
  );
}
