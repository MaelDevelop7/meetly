import React, { useState } from "react";
import { doc, updateDoc, arrayUnion, arrayRemove } from "firebase/firestore";
import { db } from "../firebase/config";

interface UserCardProps {
  userId: string;
  profileId: string;
  profileData: {
    pseudo: string;
    bio: string;
    profilePicture?: string | null;
    likes?: string[];
    dislikes?: string[];
  };
}

const UserCard: React.FC<UserCardProps> = ({ userId, profileId, profileData }) => {
  const [likes, setLikes] = useState<string[]>(profileData.likes || []);
  const [dislikes, setDislikes] = useState<string[]>(profileData.dislikes || []);
  const [loading, setLoading] = useState(false);

  const handleLike = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const docRef = doc(db, "users", profileId);
      if (dislikes.includes(userId)) await updateDoc(docRef, { dislikes: arrayRemove(userId) });
      if (likes.includes(userId)) {
        await updateDoc(docRef, { likes: arrayRemove(userId) });
        setLikes(likes.filter((id) => id !== userId));
      } else {
        await updateDoc(docRef, { likes: arrayUnion(userId) });
        setLikes([...likes, userId]);
      }
      if (dislikes.includes(userId)) setDislikes(dislikes.filter((id) => id !== userId));
    } catch (err) {
      console.error(err);
      alert("Erreur lors du like");
    } finally {
      setLoading(false);
    }
  };

  const handleDislike = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const docRef = doc(db, "users", profileId);
      if (likes.includes(userId)) await updateDoc(docRef, { likes: arrayRemove(userId) });
      if (dislikes.includes(userId)) {
        await updateDoc(docRef, { dislikes: arrayRemove(userId) });
        setDislikes(dislikes.filter((id) => id !== userId));
      } else {
        await updateDoc(docRef, { dislikes: arrayUnion(userId) });
        setDislikes([...dislikes, userId]);
      }
      if (likes.includes(userId)) setLikes(likes.filter((id) => id !== userId));
    } catch (err) {
      console.error(err);
      alert("Erreur lors du dislike");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="user-card">
      {profileData.profilePicture && <img src={profileData.profilePicture} alt={profileData.pseudo} className="profile-pic" />}
      <h3>{profileData.pseudo}</h3>
      <p>{profileData.bio}</p>
      <div className="like-buttons">
        <button onClick={handleLike} disabled={loading}>👍 {likes.length}</button>
        <button onClick={handleDislike} disabled={loading}>👎 {dislikes.length}</button>
      </div>
    </div>
  );
};

export default UserCard;
