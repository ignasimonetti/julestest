import { postData } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";

export function AuthorCard() {
  const { author } = postData;

  return (
    <section className="bg-muted py-12 md:py-16">
      <div className="container max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <Avatar className="h-24 w-24 md:h-32 md:w-32 border-4 border-background">
            <AvatarImage src={author.avatarUrl} alt={author.name} />
            <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold">About the Author</h3>
            <p className="mt-2 text-lg font-semibold">{author.name}</p>
            <p className="mt-2 max-w-xl text-neutral-600">
              {author.bio}
            </p>
            <Button variant="link" className="mt-2 px-0">
              More about {author.name} &rarr;
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}