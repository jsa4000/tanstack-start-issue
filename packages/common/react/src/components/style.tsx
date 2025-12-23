type StyleProps = {
  children: string;
  global?: "true" | "false";
};

export function Style({ children, global = "false" }: StyleProps) {
  return (
    <style {...{ jsx: "true", global }}>
      {`
${children}
`}
    </style>
  );
}
