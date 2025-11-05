import { Button } from "@/components/ui/button";
import { CircleFadingArrowUpIcon } from "lucide-react";
import { IconGitBranch } from "@tabler/icons-react";

export default function NamePage() {
  return (
    <div className="grid grid-cols-5 gap-2">
      <Button>Hola </Button>
      <Button variant="destructive">Hola </Button>
      <Button variant="ghost">Hola </Button>
      <Button variant="link">Hola </Button>
      <Button variant="outline">Hola </Button>
      <Button variant="secondary">Hola </Button>
      <Button disabled>Hola </Button>
      <Button variant="outline">
        <CircleFadingArrowUpIcon />
      </Button>
      <Button variant="outline" size="sm">
        <IconGitBranch /> New branch
      </Button>
    </div>
  );
}
