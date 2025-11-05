import { Avatar, AvatarImage, AvatarFallback } from "@radix-ui/react-avatar";

export default function NamePage() {
  return (
    <div>
      <div className="flex flex-row flex-wrap items-center gap-12">
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
}
