import Navbar from "../components/Navbar";
import Card from "./components/Card";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="flex gap-6 p-6 flex-wrap">
        <Card
          title="Noteworthy technology acquisitions 2021"
          description="Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order."
          image="https://flowbite.com/docs/images/blog/image-4.jpg"
          link="/blog/1"
        />
        <Card
          title="Komponen 2"
          description="Ini adalah komponen kedua dengan gambar."
          image="https://flowbite.com/docs/images/blog/image-2.jpg"
          link="/about"
        />
      </div>
    </>
  );
}