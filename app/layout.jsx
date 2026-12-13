import "./style.css";
export const metadata = {
  title: "Forma",
  description:
    "Browse original SVG prints, manage a shopping bag and complete a simulated checkout. Checkout clears the bag. No payments or shipping details are collected.",
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
