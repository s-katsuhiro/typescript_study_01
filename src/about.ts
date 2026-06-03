const aboutText = document.getElementById(
  "about-text",
) as HTMLParagraphElement | null;

if (aboutText) {
  aboutText.textContent = "このテキストは about.ts から書き換えられました！";
  aboutText.style.fontWeight = "bold";
}
