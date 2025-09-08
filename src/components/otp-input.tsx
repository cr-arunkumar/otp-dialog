import type { FC } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export const OtpInput: FC<React.ComponentProps<"input">> = (props) => {
  return (
    <Input
      type="text"
      {...props}
      className={cn("w-12 h-12 text-center", props.className)}
    />
  );
};
