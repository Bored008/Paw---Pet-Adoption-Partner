import "./globals.css";

export const metadata = {
  title: "Pet Adoption",
  description: "Adopt your new best friend",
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
