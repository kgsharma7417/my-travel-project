// Storage reusable logic (stub)
//
// This file is created so the app compiles.
// Replace implementations with real Firebase Storage upload flow.

import { useCallback } from "react";

export default function useStorage() {
  const uploadPaymentScreenshot = useCallback(async () => {
    // TODO: Implement screenshot upload
    return { ok: true, downloadURL: "" };
  }, []);

  return {
    uploadPaymentScreenshot,
  };
}
