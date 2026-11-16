import { useEffect, useState } from "react";

type Text = string;

type Copied = boolean;
type CopyFn = (text: Text) => Promise<boolean>; // Return success

export const useCopyToClipboard = (
  resetInterval: number | undefined = undefined
): [CopyFn, Copied] => {
  const [isCopied, setIsCopied] = useState(false);

  const copy: CopyFn = async text => {
    if (!navigator?.clipboard) {
      console.warn("Clipboard not supported");
      return false;
    }

    // Try to save to clipboard then save it in the state if worked
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      return true;
    } catch (error) {
      console.warn("Copy failed", error);
      setIsCopied(false);
      return false;
    }
  };

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (isCopied && resetInterval) {
      timeout = setTimeout(() => setIsCopied(false), resetInterval);
    }

    return () => {
      clearTimeout(timeout);
    };
  }, [isCopied, resetInterval]);

  return [copy, isCopied];
};
