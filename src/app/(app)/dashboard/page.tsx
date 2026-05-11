import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = { title: "Dashboard" };

const CARDS = [
  {
    title: "Users",
    description: "Browse and manage application users.",
    href: ROUTES.USERS,
  },
  {
    title: "Profile",
    description: "Update your name and email.",
    href: ROUTES.SETTINGS_PROFILE,
  },
  {
    title: "Security",
    description: "Change your password.",
    href: ROUTES.SETTINGS_SECURITY,
  },
];

export default function DashboardPage() {
  return (
    <Container>
      <header className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Quick links into the app.</p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CARDS.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="group rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <Card className="h-full transition-colors group-hover:bg-accent/30">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  {card.title}
                  <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                </CardTitle>
                <CardDescription>{card.description}</CardDescription>
              </CardHeader>
              <CardContent />
            </Card>
          </Link>
        ))}
      </div>
    </Container>
  );
}
