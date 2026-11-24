import { cn } from "@/lib/utils";

export interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
}

export const Container: React.FC<ContainerProps> = ({
  children,
  className,
  padding = "lg",
}) => {
  const paddingClasses = {
    none: "",
    sm: "px-4",
    md: "px-6",
    lg: "px-8",
  };

  return (
    <div
      className={cn(
        "max-w-7xl mx-auto w-full",
        paddingClasses[padding],
        className,
      )}
    >
      {children}
    </div>
  );
};
