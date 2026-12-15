"use server";

export async function tokenizeText(text: string) {
  const response = await fetch("http://127.0.0.1:8000/api/v1/tokenizer/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  if (!response.ok) {
    throw new Error(`Tokenizer API returned ${response.status}: ${await response.text()}`);
  }
  return await response.json();
}
