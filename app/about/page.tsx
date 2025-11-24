'use client';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";

const teamMembers = [
    { name: 'Alice Johnson', role: 'Founder & CEO', imageUrl: 'https://picsum.photos/seed/alice/200/200', dataAiHint: 'professional woman' },
    { name: 'Bob Williams', role: 'Head of Design', imageUrl: 'https://picsum.photos/seed/bob/200/200', dataAiHint: 'male designer' },
    { name: 'Charlie Brown', role: 'Lead Developer', imageUrl: 'https://picsum.photos/seed/charlie/200/200', dataAiHint: 'male developer' },
];

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <section className="text-center mb-16">
        <h1 className="text-4xl font-extrabold tracking-tight font-headline lg:text-5xl">
          About Clothing Store
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          We believe in fashion that is timeless, sustainable, and accessible to everyone.
        </p>
      </section>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <div className="relative h-96 rounded-lg overflow-hidden">
            <Image 
                src="https://picsum.photos/seed/storefront/800/600" 
                alt="Our Storefront" 
                layout="fill" 
                objectFit="cover"
                data-ai-hint="clothing store"
            />
        </div>
        <div>
          <h2 className="text-3xl font-bold font-headline mb-4">Our Story</h2>
          <p className="text-muted-foreground leading-relaxed">
            Founded in 2024, Clothing Store started with a simple idea: to create high-quality, stylish apparel that doesn't break the bank. What began in a small garage has grown into a passionate community of fashion lovers who value craftsmanship and conscious consumption. We're dedicated to creating pieces you'll love and wear for years to come.
          </p>
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
         <div className="order-2 md:order-1">
          <h2 className="text-3xl font-bold font-headline mb-4">Our Mission</h2>
          <p className="text-muted-foreground leading-relaxed">
           Our mission is to empower individual expression through thoughtfully designed clothing. We are committed to using sustainable materials and ethical manufacturing processes, ensuring that our impact on the planet is as positive as our impact on your wardrobe. We strive to build a brand that is transparent, inclusive, and always puts quality first.
          </p>
        </div>
        <div className="relative h-96 rounded-lg overflow-hidden order-1 md:order-2">
            <Image 
                src="https://picsum.photos/seed/fabric/800/600" 
                alt="Sustainable Fabrics" 
                layout="fill" 
                objectFit="cover"
                data-ai-hint="fabric swatch"
            />
        </div>
      </div>

      <section className="text-center">
        <h2 className="text-3xl font-bold font-headline mb-8">Meet the Team</h2>
        <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {teamMembers.map((member) => (
            <Card key={member.name} className="text-center">
              <CardContent className="pt-6">
                <Avatar className="w-24 h-24 mx-auto mb-4">
                  <AvatarImage src={member.imageUrl} alt={member.name} data-ai-hint={member.dataAiHint} />
                  <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <h3 className="text-xl font-semibold">{member.name}</h3>
                <p className="text-primary">{member.role}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
