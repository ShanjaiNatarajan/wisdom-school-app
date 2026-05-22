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

export default function TeacherPanel() {

  const [subject, setSubject] =
    useState("");

  const [homework, setHomework] =
    useState("");

  const [date, setDate] =
    useState("");

  const uploadHomework = async () => {

    if (
      !subject ||
      !homework ||
      !date
    ) {

      alert("Fill all fields");

      return;

    }

    try {

      await addDoc(
        collection(db, "homework"),
        {
          subject,
          homework,
          date
        }
      );

      alert(
        "Homework Uploaded Successfully"
      );

      setSubject("");
      setHomework("");
      setDate("");

    } catch (error) {

      console.log(error);

      alert("Upload Failed");

    }

  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-orange-100 to-yellow-200 p-8">

      <div className="bg-white max-w-2xl mx-auto rounded-3xl shadow-2xl p-10">

        <div className="text-center mb-10">

          <h1 className="text-5xl font-extrabold text-orange-600">

            Teacher Panel

          </h1>

          <p className="text-gray-600 text-xl mt-3">

            Upload Daily Homework

          </p>

        </div>

        <div className="space-y-6">

          <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) =>
              setSubject(e.target.value)
            }
            className="w-full border-2 border-orange-200 p-4 rounded-2xl outline-none focus:border-orange-500"
          />

          <textarea
            placeholder="Homework"
            value={homework}
            onChange={(e) =>
              setHomework(e.target.value)
            }
            className="w-full border-2 border-orange-200 p-4 rounded-2xl outline-none focus:border-orange-500 h-40"
          />

          <input
            type="text"
            placeholder="Date"
            value={date}
            onChange={(e) =>
              setDate(e.target.value)
            }
            className="w-full border-2 border-orange-200 p-4 rounded-2xl outline-none focus:border-orange-500"
          />

          <button
            onClick={uploadHomework}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white p-4 rounded-2xl text-xl font-bold"
          >
            Upload Homework
          </button>

        </div>

      </div>

    </div>
  );
}