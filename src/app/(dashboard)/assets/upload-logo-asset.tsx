"use client";

import { uploadImage as uploadImageToIndexedDB } from "@/lib/indexdb-queries/uploadImage";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants/issues";
import { useQueryClient } from "@tanstack/react-query";
import ImageInput from "@/components/ui/image/image-input";
import { asyncTryCatch } from "@/lib/neverthrow/tryCatch";
import { toast } from "sonner";
import React from "react";

const UploadLogoAsset = ({ disableIcon = false }: { disableIcon?: boolean }) => {
  const queryClient = useQueryClient();
  const [isUploading, setIsUploading] = React.useState(false);

  const handleBase64Change = async (base64: string | undefined) => {
    if (!base64) return;

    setIsUploading(true);
    // Upload images to indexedDB
    const { success } = await asyncTryCatch(uploadImageToIndexedDB(base64, "logo"));

    if (!success) {
      toast.error(ERROR_MESSAGES.TOAST_DEFAULT_TITLE, {
        description: ERROR_MESSAGES.UPLOADING_IMAGE,
      });
    } else {
      toast.success(SUCCESS_MESSAGES.TOAST_DEFAULT_TITLE, {
        description: SUCCESS_MESSAGES.IMAGE_UPLOADED,
      });
      queryClient.invalidateQueries({ queryKey: ["idb-images"] });
    }
    setIsUploading(false);
  };

  return (
    <ImageInput
      isLoading={isUploading}
      allowPreview={false}
      onBase64Change={handleBase64Change}
      maxSizeMB={0.4}
      disableIcon={disableIcon}
    />
  );
};

export default UploadLogoAsset;
