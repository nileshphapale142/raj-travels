"use client";

import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Phone } from "lucide-react";
import Link from "next/link";

// You can change this to your actual phone number
const phoneNumber = "+919876543210";

interface CallNowButtonProps extends ButtonProps {
  showIcon?: boolean;
  title?: string;
}

const CallNowButton = ({ className, showIcon = false, title = "CALL NOW", ...props }: CallNowButtonProps) => {
  return (
    <Link href={`tel:${phoneNumber}`} className="block ">
      <Button
        className={cn(
          "w-full bg-gradient-primary cursor-pointer text-primary-foreground hover:shadow-glow transition-all duration-300 flex items-center justify-center gap-2",
          className
        )}
        {...props}
      >
        {showIcon && <Phone className="w-4 h-4" />}
        {title}
      </Button>
    </Link>
  );
};

export default CallNowButton;