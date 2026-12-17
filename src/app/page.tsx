import { Header } from "@/components/Header";
import { ChatInterface } from "@/components/ChatInterface";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <ChatInterface />
      </main>
      <Footer />
    </div>
  );
}
