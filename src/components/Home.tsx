import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";
import UserCard from "./UserCard";
import "./Home.css";

interface HomeProps {
  userId: string;
}

interface ProfileData {
  pseudo: string;
  bio: string;
  profilePicture?: string | null;
  likes?: string[];
  dislikes?: string[];
}

export default function Home({ userId }: HomeProps) {
  const [profiles, setProfiles] = useState<{ id: string; data: ProfileData }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "users"));
        const fetchedProfiles: { id: string; data: ProfileData }[] = [];
        querySnapshot.forEach((doc) => {
          if (doc.id !== userId) { // On ne montre pas le profil de l'utilisateur connecté
            fetchedProfiles.push({ id: doc.id, data: doc.data() as ProfileData });
          }
        });
        setProfiles(fetchedProfiles);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfiles();
  }, [userId]);

  if (loading) return <p>Chargement...</p>;

  return (
    <div className="home-container">
      {profiles.length === 0 && <p>Aucun profil trouvé</p>}
      {profiles.map((profile) => (
        <UserCard
          key={profile.id}
          userId={userId}
          profileId={profile.id}
          profileData={profile.data}
        />
      ))}
    </div>
  );
}
