import Image from 'next/image';
import Link from 'next/link';
import { Dumbbell } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-1');

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-grid-slate-50/[0.05] p-4">
      <div className="container mx-auto flex max-w-4xl flex-col items-center justify-center gap-8">
        <Card className="w-full shadow-2xl shadow-primary/10">
          <CardContent className="grid grid-cols-1 items-center gap-8 p-8 md:grid-cols-2 lg:gap-12">
            <div className="flex flex-col items-center text-center md:items-start md:text-left">
              <div className="mb-4 flex items-center gap-3">
                <Dumbbell className="h-10 w-10 text-primary" />
                <h1 className="font-headline text-4xl font-bold tracking-tight text-primary">
                  StudentFit AI
                </h1>
              </div>
              <p className="mb-2 max-w-prose text-xl text-muted-foreground">
                Your personal AI-powered fitness and diet coach.
              </p>
              <p className="mb-6 max-w-prose text-lg text-muted-foreground/80">
                Crafted for students, mindful of your budget and lifestyle. Get a plan that truly fits you.
              </p>
              <Button asChild size="lg" className="font-bold">
                <Link href="/dashboard">Get Started Free</Link>
              </Button>
            </div>
            <div className="relative h-64 w-full overflow-hidden rounded-lg md:h-full">
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  fill
                  sizes="50vw"
                  className="object-cover"
                  data-ai-hint={heroImage.imageHint}
                  priority
                />
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
