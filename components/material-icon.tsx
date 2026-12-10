import { Text } from "@mantine/core";

type MaterialIconProps = {
  name: string;
  className?: string;
};

export function MaterialIcon({ name, className }: MaterialIconProps) {
  return (
    <Text
      component="span"
      className={`material-icons${className ? ` ${className}` : ""}`}
      aria-hidden="true"
    >
      {name}
    </Text>
  );
}
