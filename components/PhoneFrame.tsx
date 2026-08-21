export default function PhoneFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone__notch" />
      <div className="phone__screen">{children}</div>
    </div>
  );
}
