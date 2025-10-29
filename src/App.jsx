import Navbar from "./components/Navbar";
import ProfileHeader from "./components/ProfileHeader";
import AboutSection from "./components/AboutSection";
import FriendsList from "./components/FriendsList";
import Gallery from "./components/Gallery";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-5xl mx-auto p-4">
        <ProfileHeader />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <div className="md:col-span-2">
            <Gallery />
          </div>
          <div>
            <AboutSection />
            <FriendsList />
          </div>
        </div>
      </div>
    </div>
  );
}
