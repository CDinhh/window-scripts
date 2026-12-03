function copyToClipboard(text, button) {
    const show = (message, ms) => {
        button.textContent = message;
        setTimeout(() => { button.textContent = "Copy"; }, ms);
    };
    // A blocker (e.g. uBlock Origin) or the browser may refuse: don't work around it, let the user decide
    const blocked = () => {
        getSelection().selectAllChildren(button.previousElementSibling);
        show("Trình duyệt chặn copy, nhấn Ctrl+C nếu bạn tin lệnh này", 6000);
    };
    if (!navigator.clipboard) return blocked();
    navigator.clipboard.writeText(text).then(() => show("Đã sao chép!", 2000), blocked);
}
