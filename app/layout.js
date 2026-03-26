import "./globals.css";

export const metadata = {
  title: "LeanLoss AI - Muscle Preservation for GLP-1 Users",
  description: "3D Body Scanning and AI Monitoring to track muscle mass during rapid weight loss.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
