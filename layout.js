export const metadata = {
  title: "Luxury Interior Design",
  description: "Premium Interior Website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{margin:0,fontFamily:'Arial, sans-serif'}}>
        {children}
      </body>
    </html>
  );
}