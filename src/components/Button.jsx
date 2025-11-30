export function Button({ onClick, content }) {
  return (
    <button onClick={onClick}>
      <span>{content}</span>
    </button>
  );
}
