"use client"

import {
  useEffect,
  useState
} from "react";

import {
  useRouter
} from "next/navigation";

import {
  collection,
  getDocs
} from "firebase/firestore";

import { db }
from "../../firebase/config";

export default function Announcements() {

  const router = useRouter();

  const [announcements, setAnnouncements] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    const student =
      localStorage.getItem("student");

    if (!student) {

      router.push("/login");

    } else {

      fetchAnnouncements();

    }

  }, []);

  const fetchAnnouncements = async () => {

    try {

      const querySnapshot =
        await getDocs(
          collection(db, "announcements")
        );

      const data = [];

      querySnapshot.forEach((doc) => {

        data.push(doc.data());

      });

      setAnnouncements(data);

      setLoading(false);

    } catch (error) {

      console.log(error);

      setLoading(false);

    }

  };

  if (loading) {

    return (

      <div className="min-h-screen flex items-center justify-center bg-purple-100">

        <h1 className="text-4xl font-bold text-purple-700">

          Loading Announcements...

        </h1>

      </div>

    );

  }

  return (

    <div className="min-h-screen bg-gray-100">

      {/* Header */}

      <div className="bg-purple-600 text-white p-6 rounded-b-3xl shadow-xl">

        <button
          onClick={() =>
            router.push("/home")
          }
          className="bg-white text-purple-600 px-4 py-2 rounded-xl font-bold mb-6"
        >
          Back
        </button>

        <h1 className="text-5xl font-extrabold">

          Announcements

        </h1>

        <p className="mt-2 text-lg">

          WISDOM Nursery And Primary School

        </p>

      </div>

      {/* Announcement Cards */}

      <div className="p-6 space-y-6">

        {announcements.length === 0 ? (

          <div className="bg-white p-10 rounded-3xl shadow-xl text-center">

            <h2 className="text-3xl font-bold text-gray-500">

              No Announcements Available

            </h2>

          </div>

        ) : (

          announcements.map((item, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl shadow-xl p-6 border-l-[10px] border-purple-600 hover:scale-[1.02] transition"
            >

              <div className="flex justify-between items-center">

                <div>

                  <h2 className="text-3xl font-bold text-purple-700">

                    {item.title}

                  </h2>

                  <p className="text-gray-500 mt-1">

                    {item.date}

                  </p>

                </div>

                <div className="bg-purple-100 text-purple-700 px-4 py-2 rounded-xl font-bold">

                  Notice

                </div>

              </div>

              <div className="mt-6 bg-purple-50 p-5 rounded-2xl">

                <p className="text-xl text-gray-700 leading-relaxed">

                  {item.message}

                </p>

              </div>

            </div>

          ))

        )}

      </div>

    </div>
  );
}