import React, { useState, useEffect } from "react";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { db } from "../firebase/config"; // ton fichier firebase.ts

interface ProfileProps {
  userId: string;
}

const Profile: React.FC<ProfileProps> = ({ userId }) => {
  const [pseudo, setPseudo] = useState("");
  const [bio, setBio] = useState("");
  const [profilePicture, setProfilePicture] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Charger les infos existantes
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const docRef = doc(db, "users", userId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setPseudo(data.pseudo || "");
          setBio(data.bio || "");
          setProfilePicture(data.profilePicture || null);
        }
      } catch (error) {
        console.error("Erreur fetch profile :", error);
      }
    };
    fetchProfile();
  }, [userId]);

  // Redimensionner et compresser l'image
  const resizeImage = (file: File, maxWidth: number, maxHeight: number): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          let { width, height } = img;
          if (width > maxWidth) {
            height *= maxWidth / width;
            width = maxWidth;
          }
          if (height > maxHeight) {
            width *= maxHeight / height;
            height = maxHeight;
          }

          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (!ctx) return reject("Impossible d'obtenir le contexte du canvas");

          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.7); // compression 70%
          resolve(dataUrl);
        };
        img.src = event.target?.result as string;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  // Upload image
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    try {
      const base64String = await resizeImage(file, 300, 300); // image max 300x300 px
      setProfilePicture(base64String);

      await setDoc(
        doc(db, "users", userId),
        { profilePicture: base64String },
        { merge: true }
      );
    } catch (error) {
      console.error("Erreur upload image :", error);
      alert("Impossible d'uploader cette image, elle est trop grosse ou invalide.");
    } finally {
      setLoading(false);
    }
  };

  // Sauvegarder pseudo et bio
  const handleSave = async () => {
    setLoading(true);
    try {
      await setDoc(
        doc(db, "users", userId),
        { pseudo, bio },
        { merge: true }
      );
      alert("Profil mis à jour !");
    } catch (error) {
      console.error("Erreur sauvegarde profil :", error);
      alert("Impossible de sauvegarder votre profil.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "0 auto" }}>
      <h2>Mon Profil</h2>
      <div>
        <label>Pseudo :</label>
        <input
          type="text"
          value={pseudo}
          onChange={(e) => setPseudo(e.target.value)}
          disabled={loading}
        />
      </div>
      <div>
        <label>Bio :</label>
        <textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          disabled={loading}
        />
      </div>
      <div>
        <label>Photo de profil :</label>
        <input type="file" accept="image/*" onChange={handleFileChange} disabled={loading} />
        {profilePicture && (
          <img
            src={profilePicture}
            alt="Profil"
            style={{ width: 100, height: 100, objectFit: "cover", marginTop: 10 }}
          />
        )}
      </div>
      <button onClick={handleSave} disabled={loading} style={{ marginTop: 10 }}>
        {loading ? "Chargement..." : "Sauvegarder"}
      </button>
    </div>
  );
};

export default Profile;
