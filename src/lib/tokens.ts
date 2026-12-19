import { getEncoding, type Tiktoken } from "js-tiktoken";

let enc: Tiktoken | null = null;

/** Token estimate with the cl100k_base BPE. Llama/GPT-OSS tokenizers differ by a few %, so the
 *  real count reported by Groq (usage_metadata) is shown next to it whenever a key is supplied. */
export function countTokens(text: string): number {
  enc ??= getEncoding("cl100k_base");
  return enc.encode(text).length;
}
