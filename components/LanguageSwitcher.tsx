"use client";

import { Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Locale } from "@/lib/i18n";

interface LanguageSwitcherProps {
  onLanguageChange: (locale: Locale) => void;
}

export function LanguageSwitcher({ onLanguageChange }: LanguageSwitcherProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Languages className="h-5 w-5" />
          <span className="sr-only">Toggle language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => onLanguageChange("en")}>English</DropdownMenuItem>
        <DropdownMenuItem onClick={() => onLanguageChange("zh")}>中文</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
