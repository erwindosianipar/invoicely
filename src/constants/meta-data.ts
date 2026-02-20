import { Metadata, Viewport } from "next";

export const defaultWebsiteViewport: Viewport = {
  themeColor: "#09090B",
  maximumScale: 1,
  initialScale: 1,
  width: "device-width",
  userScalable: false,
};

export const defaultWebsiteMetadata: Metadata = {
  title: "Invoicely",
  description: "Create beautiful and professional invoices",
  icons: {
    icon: "/official/invoicely-logo.png",
  },
};

export const generateWebsiteMetadata = ({ title }: { title: string }): Metadata => {
  return {
    ...defaultWebsiteMetadata,
    title: title || defaultWebsiteMetadata.title,
  };
};
