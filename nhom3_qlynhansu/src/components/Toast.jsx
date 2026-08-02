function Toast({ message, type = "success", onClose }) {
  if (!message) return null;

  return (
    <div className={`app-toast app-toast-${type}`}>
      <span>{type === "success" ? "✓" : "✕"}</span>
      <span>{message}</span>
      <button className="app-toast-close" onClick={onClose}>×</button>
    </div>
  );
}

export default Toast;