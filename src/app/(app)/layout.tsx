import AppShell from "@/components/layout/AppShell";

export default function ApplicationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = {
    id: "1",
    name: "John",
    email: "john@example.com",
  };

  return (
    <AppShell user={user}>
      {children}
    </AppShell>
  );
}