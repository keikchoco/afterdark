import type { Metadata } from "next";
import { MotionProvider } from "@/components/MotionProvider";
import { RegisterFlow } from "@/components/register/RegisterFlow";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";

export const metadata: Metadata = {
  title: "Register — Centro Bar Valentine's Night",
  description: "Reserve your spot and tell us about yourself so we can find your match.",
};

export default function RegisterPage() {
  return (
    <MotionProvider>
      <div className="flex flex-1 flex-col bg-ink text-blush">
        <Navbar />
        <main className="flex-1 overflow-x-clip">
          <div className="mx-auto max-w-2xl px-5 py-12 sm:px-8 sm:py-16">
            <RegisterFlow />
          </div>
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}
