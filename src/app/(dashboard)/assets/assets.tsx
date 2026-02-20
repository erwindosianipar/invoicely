"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ImageSparkleIcon, SignatureIcon, TrashIcon } from "@/assets/icons";
import { deleteImageFromIDB } from "@/lib/indexdb-queries/deleteImage";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants/issues";
import { getAllImages } from "@/lib/indexdb-queries/getAllImages";
import EmptySection from "@/components/ui/icon-placeholder";
import UploadSignatureAsset from "./upload-signature.asset";
import UploadLogoAsset from "./upload-logo-asset";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { toast } from "sonner";
import React from "react";

interface ImageType {
  key: "logo" | "signature";
  icon: React.ReactNode;
  title: "Logos" | "Signatures";
  description: string;
}

const typeOfImages: ImageType[] = [
  {
    key: "logo",
    icon: <ImageSparkleIcon />,
    title: "Logos",
    description:
      "Manage the logos that will be used in the invoices. You can upload a new logo or delete the existing one.",
  },
  {
    key: "signature",
    icon: <SignatureIcon />,
    title: "Signatures",
    description:
      "Manage the signatures that will be used in the invoices. You can upload a new signature or delete the existing one.",
  },
];

const AssetsPage = () => {
  const queryClient = useQueryClient();

  //   Fetch images from indexedDB
  const imagesFromIndexedDB = useQuery({
    queryKey: ["idb-images"],
    queryFn: getAllImages,
  });

  //   Delete image from indexedDB
  const deleteImageFromIndexedDBMutation = useMutation({
    mutationFn: (imageId: string) => deleteImageFromIDB(imageId),
    onSuccess: () => {
      toast.success(SUCCESS_MESSAGES.TOAST_DEFAULT_TITLE, {
        description: SUCCESS_MESSAGES.IMAGE_DELETED,
      });

      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ["idb-images"] });
    },
    onError: (error) => {
      toast.error(ERROR_MESSAGES.TOAST_DEFAULT_TITLE, {
        description: error.message,
      });
    },
  });

  if (imagesFromIndexedDB.isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <EmptySection
          title={SUCCESS_MESSAGES.LOADING_ASSETS}
          description={SUCCESS_MESSAGES.LOADING_ASSETS_DESCRIPTION}
        />
      </div>
    );
  }

  const handleDeleteImage = async (imageId: string) => {
    deleteImageFromIndexedDBMutation.mutate(imageId);
  };

  return (
    <div>
      <Accordion
        type="multiple"
        defaultValue={[typeOfImages[0].key, typeOfImages[1].key]}
        className="w-full divide-y border-b"
      >
        {typeOfImages.map((type) => (
          <AccordionItem key={type.key} value={type.key}>
            <AccordionTrigger>
              <div className="flex items-center gap-2">
                {type.icon}
                <span>{type.title}</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div>
                <div className="instrument-serif text-xl font-bold">Local {type.title}</div>
                <p className="text-muted-foreground text-xs">Manage the {type.key}s that are stored on your device.</p>
              </div>
              {/* List Images */}
              <div className="mt-2 grid grid-cols-2 gap-4 md:grid-cols-5">
                {type.key === "logo" && <UploadLogoAsset />}
                {type.key === "signature" && <UploadSignatureAsset />}
                {imagesFromIndexedDB.data?.map((image) => {
                  if (image.type === type.key) {
                    return (
                      <div key={image.id} className="bg-border/30 relative rounded-md">
                        <Button
                          disabled={deleteImageFromIndexedDBMutation.isPending}
                          variant="ghost"
                          size="xs"
                          className="absolute top-2 right-2 !px-0.5 text-red-500 hover:!bg-red-500 hover:!text-white"
                          onClick={() => handleDeleteImage(image.id)}
                        >
                          <TrashIcon />
                        </Button>
                        <Image
                          src={image.base64}
                          alt={image.id}
                          width={200}
                          height={200}
                          className="aspect-square w-full rounded-md object-cover"
                          unoptimized
                        />
                      </div>
                    );
                  }
                })}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};

export default AssetsPage;
