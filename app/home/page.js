"use client"

import Link from "next/link";

import {
  useRouter
} from "next/navigation";

import {
  useEffect,
  useState
} from "react";

export default function Home() {

  const router = useRouter();

  const [student, setStudent] =
    useState(null);

  useEffect(() => {

    const data =
      localStorage.getItem("student");

    if (!data) {

      router.push("/login");

    } else {

      setStudent(JSON.parse(data));

    }

  }, []);

  const logout = () => {

    localStorage.removeItem("student");

    router.push("/login");

  };

  if (!student) {

    return (
      <h1 className="p-10 text-3xl">
        Loading...
      </h1>
    );

  }

  return (

    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200 p-8">

      <div className="bg-white rounded-3xl shadow-2xl p-8">

        <div className="flex justify-between items-center mb-10">

          <div>

            <h1 className="text-4xl font-extrabold text-blue-700">

              WISDOM

            </h1>

            <h2 className="text-xl font-semibold text-gray-700">

              Nursery And Primary School

            </h2>

            <p className="mt-4 text-2xl font-bold">

              Welcome,
              {" "}
              {student.name}

            </p>

          </div>

          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-xl font-bold"
          >
            Logout
          </button>

        </div>

        <div className="grid grid-cols-2 gap-8">

          <Link href="/profile">

            <div className="bg-blue-500 hover:bg-blue-600 text-white p-10 rounded-3xl shadow-xl transition hover:scale-105 cursor-pointer">

              <h2 className="text-3xl font-bold">
                Profile
              </h2>

              <p className="mt-3">
                View student details
              </p>

            </div>

          </Link>

          <Link href="/attendance">

            <div className="bg-green-500 hover:bg-green-600 text-white p-10 rounded-3xl shadow-xl transition hover:scale-105 cursor-pointer">

              <h2 className="text-3xl font-bold">
                Attendance
              </h2>

              <p className="mt-3">
                Check attendance
              </p>

            </div>

          </Link>

          <Link href="/homework">

            <div className="bg-orange-500 hover:bg-orange-600 text-white p-10 rounded-3xl shadow-xl transition hover:scale-105 cursor-pointer">

              <h2 className="text-3xl font-bold">
                Homework
              </h2>

              <p className="mt-3">
                Daily homework updates
              </p>

            </div>

          </Link>

          <Link href="/announcements">

            <div className="bg-purple-500 hover:bg-purple-600 text-white p-10 rounded-3xl shadow-xl transition hover:scale-105 cursor-pointer">

              <h2 className="text-3xl font-bold">
                Announcements
              </h2>

              <p className="mt-3">
                School notifications
              </p>

            </div>

          </Link>

        </div>

      </div>

    </div>
  );
}