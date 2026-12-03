function copyToClipboard(text, button) {
    const done = (message) => {
        button.textContent = message;
        setTimeout(() => { button.textContent = "Copy"; }, 2000);
    };
    // Some browsers (in-app webviews, blocked permission) reject or lack navigator.clipboard
    const fallback = () => {
        const area = document.createElement("textarea");
        area.value = text;
        area.readOnly = true;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand("copy");
        area.remove();
        button.focus();
        done(ok ? "Đã sao chép!" : "Lỗi, hãy copy tay");
    };
    if (!navigator.clipboard) return fallback();
    navigator.clipboard.writeText(text).then(() => done("Đã sao chép!"), fallback);
}
