import Dashboard from '@/components/dashboard/dashboard';
import Header from '@/components/header';
import ParticlesBackground from '@/components/particles-background';

export default function Home() {
  return (
    <div className="relative min-h-screen w-full">
      <ParticlesBackground className="absolute inset-0 -z-10" />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Header />
        <Dashboard />
      </div>
    </div>
  );
}
