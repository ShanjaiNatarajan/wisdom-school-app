"use client"

import {
  useState
} from "react";

import {
  addDoc,
  collection
} from "firebase/firestore";

import { db }
from "../../firebase/config";

export default function TeacherAnnouncement() {

  const [title, setTitle] =
    useState("");

  const [message, setMessage] =
    useState("");

  const [date, setDate] =
    useState("");

  const uploadAnnouncement =
    async () => {

      if (
        !title ||
        !message ||
        !date
      ) {

        alert("Fill all fields");

        return;

      }

      try {

        await addDoc(
          collection(
            db,
            "announcements"
          ),
          {
            title,
            message,
            date
          }
        );

        alert(
          "Announcement Posted Successfully"
        );

        setTitle("");
        setMessage("");
        setDate("");

      } catch (error) {

        console.log(error);

        alert("Upload Failed");

      }

    };

  return (

    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-200 p-8">

      <div className="bg-white max-w-2xl mx-auto rounded-3xl shadow-2xl p-10">

        <div className="text-center mb-10">

          <h1 className="text-5xl font-extrabold text-purple-700">

            Teacher Announcement Panel

          </h1>

          <p className="text-gray-600 text-xl mt-3">

            WISDOM Nursery And Primary School

          </p>

        </div>

        <div className="space-y-6">

          <input
            type="text"
            placeholder="Announcement Title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            className="w-full border-2 border-purple-200 p-4 rounded-2xl outline-none focus:border-purple-500"
          />

          <textarea
            placeholder="Announcement Message"
            value={message}
            onChange={(e) =>
              setMessage(e.target.value)
            }
            className="w-full border-2 border-purple-200 p-4 rounded-2xl outline-none focus:border-purple-500 h-40"
          />

          <input
            type="text"
            placeholder="Date"
            value={date}
            onChange={(e) =>
              setDate(e.target.value)
            }
            className="w-full border-2 border-purple-200 p-4 rounded-2xl outline-none focus:border-purple-500"
          />

          <button
            onClick={uploadAnnouncement}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-2xl text-xl font-bold"
          >
            Post Announcement
          </button>

        </div>

      </div>

    </div>
  );
}