// layout.js
import "./globals.css";
import Navbar from "@/components/Navbar"; // Navbar ka import add kiya
import Footer from "@/components/Footer"; // optional, agar Footer component bana rakha hai

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* ✅ Navbar always visible at top */}
        <Navbar />

        <main style={{ flex: 1 }}>
          {children}
        </main>

        {/* ✅ Footer at bottom */}
        <Footer />
      </body>
    </html>
  );
}
