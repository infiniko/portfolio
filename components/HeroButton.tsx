"use client";
import { HoverBorderGradient } from "./ui/hover-border-gradient";
import MagicButton from "./ui/magic-button";
import {
  CompassIcon,
  HandSwipeRightIcon,
  TelegramLogoIcon,
} from "@phosphor-icons/react";

const HeroButton = () => {
  return (
    <>
      <MagicButton
        title="About me"
        icon={<HandSwipeRightIcon size={24} weight="duotone" />}
        position="right"
      />
      <HoverBorderGradient className="px-7 md:w-60">
        <div className="flex justify-center items-center gap-2 py-1">
          About me
          <HandSwipeRightIcon size={24} weight="duotone" />
        </div>
      </HoverBorderGradient>
    </>
  );
};

export default HeroButton;
