"use client"

import { useState } from "react";

import { useRouter } from "next/navigation";

import { db } from "../../firebase/config";

import {
  doc,
  getDoc
} from "firebase/firestore";

export default function Login() {

  const router = useRouter();

  const [admission, setAdmission] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleLogin = async () => {

    const studentRef = doc(
      db,
      "students",
      admission
    );

    const studentSnap =
      await getDoc(studentRef);

    if (studentSnap.exists()) {

      const studentData =
        studentSnap.data();

      if (
        studentData.password ===
        password
      ) {

        localStorage.setItem(
          "student",
          JSON.stringify(studentData)
        );

        window.location.assign(
  window.location.origin + "/home"
);

      } else {

        alert("Wrong Password");

      }

    } else {

      alert("Student Not Found");

    }

  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center">

      <div className="bg-white w-[400px] p-10 rounded-3xl shadow-2xl">

        <div className="text-center mb-8">

          <h1 className="text-4xl font-extrabold text-blue-700">

            WISDOM

          </h1>

          <h2 className="text-xl font-semibold text-gray-700 mt-2">

            Nursery And Primary School

          </h2>

          <p className="text-gray-500 mt-3">

            Student Login Portal

          </p>

        </div>

        <input
          type="text"
          placeholder="Admission Number"
          className="w-full border-2 border-blue-200 p-3 rounded-xl mb-5 outline-none focus:border-blue-500"
          onChange={(e) =>
            setAdmission(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border-2 border-blue-200 p-3 rounded-xl mb-6 outline-none focus:border-blue-500"
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl text-lg font-bold transition"
        >
          Login
        </button>

      </div>

    </div>
  );
}