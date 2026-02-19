export const metadata = {
  title: "Help Study Admin Panel",
  description: "Frontend Technical Assessment",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
