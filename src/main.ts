const titleElement = document.getElementById(
  "app-title",
) as HTMLHeadingElement | null;
const buttonElement = document.getElementById(
  "change-btn",
) as HTMLButtonElement | null;

if (titleElement) {
  titleElement.textContent = "TypeScript の DOM開発環境へようこそ！";
}

if (buttonElement && titleElement) {
  buttonElement.addEventListener("click", () => {
    titleElement.textContent = "🎉 Docker と Vite で無事に起動しました！";
    titleElement.style.color = "fuchsia";
  });
}
