import "./globals.css";

export const metadata = {
  title: "Alkhail Al Abyadh Documents Clearing — Tourist Visa & Emirates ID, Dubai",
  description:
    "Licensed Dubai documents-clearing company specialising in UAE Tourist Visas and Emirates ID — handled with precision, speed and integrity.",
  icons: {
    icon: "/assets/icon.png",
    apple: "/assets/icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Marcellus&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
