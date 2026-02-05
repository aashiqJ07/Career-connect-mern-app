import { useEffect, useState } from "react";
import axios from "axios";

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [file, setFile] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/user/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProfile(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProfile();
  }, [token]);

  const handleUpload = async () => {
    if (!file) return;
    const formData = new FormData();
    formData.append("profilePic", file);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/user/me/upload-pic",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setProfile({ ...profile, profilePic: res.data.profilePic });
    } catch (err) {
      console.error(err);
    }
  };

  if (!profile) return <p>Loading profile...</p>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-black">My Profile</h2>
      <div className="flex items-center gap-4 text-black">
        <img
          src={
            profile.profilePic
              ? `http://localhost:5000${profile.profilePic}`
              : "https://cdn.pixabay.com/photo/2020/07/01/12/58/icon-5359553_1280.png"
          }
          alt="Profile"
          className="w-24 h-24 rounded-full border text-black"
        />
        <div>
          <p className="font-semibold text-black">{profile.name}</p>
          <p className="text-gray-600 text-black">{profile.email}</p>
        </div>
      </div>

      <div className="mt-4 text-black">
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="mb-2"
        />
        <button
          onClick={handleUpload}
          className="px-4 py-2 bg-primary text-black rounded"
        >
          Upload New Picture
        </button>
      </div>
    </div>
  );
}
