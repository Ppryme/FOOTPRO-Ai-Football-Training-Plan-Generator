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
import PlanPreviewPage from "@/components/PlanPreviewPage";


export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between px-3 py-10 sm:px-8 sm:py-16 md:px-16 md:py-32 bg-white dark:bg-black sm:items-start">
    
        <div className="mt-8 flex w-full flex-col flex-wrap gap-4 sm:flex-row">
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

        <div className="mt-8 flex w-full flex-col flex-wrap gap-4 sm:flex-row">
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

        <PlanPreviewPage />
      </main>
    </div>
  );
}
