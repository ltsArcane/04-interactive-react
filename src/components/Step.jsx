export function Step({ num, currentStep }) {
  const isActive = currentStep >= num - 1;
  return <div className={`number ${isActive && "active"}`}>{num}</div>;
}
