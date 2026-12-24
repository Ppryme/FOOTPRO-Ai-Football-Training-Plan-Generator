import Image from "next/image";
import Button from "@/components/ui/Button";
import IconButton from "@/components/ui/IconButton";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Spinner from "@/components/ui/Spinner";
import { Field } from "@/components/ui/Field";
import ModalClient from "./ModalClient";
import Badge from "@/components/ui/Badge";
import ToastDemo from "@/components/ui/ToastDemo";
import LayoutDisplay from "@/components/layout/LayoutDisplay";


export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert h-5 w-25"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            To get started, edit the{" "}
            <code className="rounded bg-black/6 px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-white/8">
              page.tsx
            </code>{" "}
            file.
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Looking for a starting point or more instructions? Head over to{" "}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Templates
            </a>{" "}
            or the{" "}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Learning
            </a>{" "}
            center.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert h-3.5 w-4"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={14}
            />
            Deploy Now
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/8 px-5 transition-colors hover:border-transparent hover:bg-black/4 dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-39.5"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>

          
        </div>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <Button variant="primary">Primary Button</Button>
          <Button variant="secondary">Secondary Button</Button>
          <Card variant="glass" padding="md">
            <h2 className="text-lg font-semibold">Card Title</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              This is a description for the card.
            </p>
          </Card>
          <IconButton variant="primary" size="sm" aria-label="Example Icon Button">
            hi
          </IconButton>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Input label="Example Input" placeholder="Type something..." />   <Button variant="primary">Submit</Button>
          <ModalClient />
          <Field id="1" label="Example Field" hint="This is a hint for the field." error="This is an error message." required>
            heyy
          </Field>
          <Spinner />
          <Badge variant="mint">Default Badge</Badge>
          <ToastDemo />
        </div>


        <LayoutDisplay />
      </main>
    </div>
  );
}
