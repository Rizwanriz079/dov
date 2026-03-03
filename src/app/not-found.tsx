import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <main className="flex flex-col items-center justify-center pt-64 pb-32 text-center px-6">
                <h1 className="text-[15rem] font-black text-boutique-red/5 absolute -top-20 select-none">404</h1>
                <h2 className="text-4xl font-black text-boutique-black mb-6 uppercase tracking-widest">Piece Not Found</h2>
                <p className="text-gray-400 mb-12 max-w-md text-sm font-medium italic">
                    The exclusive collection or page you&apos;re seeking has gracefully departed.
                </p>
                <Link
                    href="/"
                    className="px-12 py-4 bg-boutique-black text-white hover:bg-boutique-red transition-all duration-300 font-black uppercase tracking-[0.2em] text-xs shadow-2xl"
                >
                    Return to Atelier
                </Link>
            </main>
            <Footer />
        </div>
    );
}
