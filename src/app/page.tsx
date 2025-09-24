import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="space-y-4 text-center">
        <h1 className="text-4xl font-bold">Perfect Egg Timer</h1>
        <p className="text-muted-foreground">
          shadcn/ui가 성공적으로 설치되었습니다!
        </p>
        <div className="flex gap-2 justify-center">
          <Button>Default Button?</Button>
          <Button variant="outline">Outline Button</Button>
          <Button variant="secondary">Secondary Button</Button>
        </div>
      </div>
    </div>
  );
}
