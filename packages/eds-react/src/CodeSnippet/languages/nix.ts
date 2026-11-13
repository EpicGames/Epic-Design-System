// @ts-ignore - May not have type declarations
import raw from "react-syntax-highlighter/dist/esm/languages/prism/nix.js";
import { type CodeSnippetLanguagePack } from "./types";

const languagePack = raw as CodeSnippetLanguagePack;

export default languagePack;
