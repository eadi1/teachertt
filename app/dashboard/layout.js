
import Drawer from "./components/Drawer";
import Header from "./components/Header";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        <Drawer />
        <Header />
                 <div className="min-h-screen m-0 p-0 bg-gray-100 flex items-center justify-center ">
      <div className="w-full max-w-md bg-white  rounded-2xl shadow-md text-center">
        <main className="p-4">{children}</main>
      </div></div>
      </body>
    </html>
  );
}
