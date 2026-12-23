export default function ConfirmDialog({ message, onConfirm, onCancel }) {
  return (
    <div className="overlay">
      <div className="card dialog" role="alertdialog" aria-modal="true" aria-label="Confirm delete">
        <h2>Please confirm</h2>
        <p>{message}</p>
        <div className="actions">
          <button className="btn danger" onClick={onConfirm}>Yes, delete</button>
          <button className="btn" onClick={onCancel} autoFocus>Cancel</button>
        </div>
      </div>
    </div>
  );
}
