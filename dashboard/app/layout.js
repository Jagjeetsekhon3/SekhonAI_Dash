// app/layout.js
export const metadata = {
  title: "Sekhon — Control Panel",
  description: "Your AI desk pet, configured.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          background: "#05080d",
          color: "#cfe9f2",
          fontFamily: "system-ui, -apple-system, sans-serif",
          minHeight: "100vh",
        }}
      >
        {children}
      </body>
    </html>
  );
}
