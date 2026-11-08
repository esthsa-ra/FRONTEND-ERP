import { APP_NAME } from "@/shared/config/app.constants";

export function LoginFooter() {
  return (
    <footer className="mt-8 text-center text-xs text-muted">
      © {new Date().getFullYear()} {APP_NAME}
    </footer>
  );
}
