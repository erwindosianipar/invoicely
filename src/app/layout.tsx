import {
  JotaiProvider,
  TanstackProvider,
} from "@/providers";
import { JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import { defaultWebsiteMetadata, defaultWebsiteViewport } from "@/constants/meta-data";
import { TOAST_ICONS, TOAST_OPTIONS } from "@/constants/toast";
import { ThemeProvider } from "next-themes";
import { cn } from "@/lib/utils";
import { Toaster } from "sonner";
import "./globals.css";
import "./fonts.css";

// Google Sans (local .ttf files)
const googleSans = localFont({
  src: [
    { path: "../../public/fonts/google-sans/GoogleSans-Regular.ttf", weight: "400", style: "normal" },
    { path: "../../public/fonts/google-sans/GoogleSans-Medium.ttf", weight: "500", style: "normal" },
    { path: "../../public/fonts/google-sans/GoogleSans-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../../public/fonts/google-sans/GoogleSans-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-google-sans",
});

// JetBrains Mono
const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata = defaultWebsiteMetadata;
export const viewport = defaultWebsiteViewport;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          googleSans.variable,
          jetBrainsMono.variable,
          "antialiased",
        )}
      >
        <TanstackProvider>
          <JotaiProvider>
            <ThemeProvider
              defaultTheme="system"
              attribute="class"
              scriptProps={{
                "data-cfasync": "false",
              }}
            >
              <Toaster
                richColors
                position="top-center"
                toastOptions={TOAST_OPTIONS}
                icons={TOAST_ICONS}
                visibleToasts={4}
              />
              {children}
            </ThemeProvider>
          </JotaiProvider>
        </TanstackProvider>
      </body>
    </html>
  );
}
