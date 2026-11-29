import { WorkspaceShell } from "@/components/app/WorkspaceShell";

export const instant = false;

export default function AuthenticatedAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <WorkspaceShell>{children}</WorkspaceShell>;
}
