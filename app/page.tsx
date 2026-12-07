import Image from "next/image";
import NavBar from "./foundation/NavBar";
import RecentSightings from "./sightings/RecentSightings";
import skunkApeImage from "./images/skunkapehome.jpg";

export default function Home() {
  return (
    <div>
      <NavBar />
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row gap-10">
        <div className="md:flex-[2]">
          <h1 className="text-2xl font-bold">Welcome to SkunkApe</h1>
          <p className="mt-4">
            SkunkApe is a community for people who keep an eye on the swamps. Members post their own skunk ape
            sightings, write and bookmark articles about cryptids, and follow what other researchers and enthusiasts
            are finding.
          </p>

          <Image
            src={skunkApeImage}
            alt="Illustration of the skunk ape standing in a Florida swamp"
            className="mt-8 w-full max-w-sm h-auto rounded"
          />

          <h2 className="text-xl font-bold mt-8">What is the skunk ape?</h2>
          <p className="mt-4">
            The skunk ape is a large, ape-like creature said to live in the swamps and forests of Florida, especially
            the Everglades and Big Cypress. Witnesses describe it as standing six to seven feet tall, covered in
            shaggy dark or reddish-brown hair, and walking upright on two legs.
          </p>
          <p className="mt-4">
            It gets its name from its smell. Nearly every report mentions a powerful odor, often compared to rotten
            eggs, a skunk, or a garbage dump, which is sometimes noticed before the creature is seen at all.
          </p>
          <p className="mt-4">
            Sightings have been reported since the 1960s and 1970s, along with footprints, blurry photos, and the odd
            piece of video. Scientists have found no physical evidence that the animal exists, and many sightings are
            put down to bears, hoaxes, or mistaken identity. That has not stopped people from looking.
          </p>

          <h2 className="text-xl font-bold mt-8">Get involved</h2>
          <p className="mt-4">
            Seen something strange? Log in and post a sighting with where and when it happened. Browse the Articles
            page to read what others have written, or use WikiSearch to look up cryptids on Wikipedia.
          </p>
        </div>

        <div className="md:flex-1">
          <RecentSightings />
        </div>
      </div>
    </div>
  );
}
