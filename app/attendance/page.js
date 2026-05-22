"use client"

import {
  useEffect,
  useState
} from "react";

import {
  useRouter
} from "next/navigation";

export default function Attendance() {

  const [student, setStudent] =
    useState(null);

  const router = useRouter();

  useEffect(() => {

    const data =
      localStorage.getItem("student");

    if (!data) {

      router.push("/login");

    } else {

      setStudent(JSON.parse(data));

    }

  }, []);

  if (!student) {

    return (
      <h1 className="p-10 text-3xl">
        Loading...
      </h1>
    );

  }

  return (

    <div className="min-h-screen bg-gradient-to-br from-green-100 to-emerald-200 p-8">

      <button
        onClick={() =>
          router.push("/home")
        }
        className="mb-6 bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl font-bold"
      >
        Back
      </button>

      <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-3xl mx-auto">

        <div className="text-center mb-10">

          <h1 className="text-5xl font-extrabold text-green-700">

            Attendance

          </h1>

          <p className="text-gray-600 text-xl mt-3">

            WISDOM Nursery And Primary School

          </p>

        </div>

        <div className="flex justify-center mb-10">

          <div className="w-64 h-64 rounded-full bg-green-500 flex items-center justify-center shadow-2xl border-8 border-green-200">

            <div className="text-center text-white">

              <p className="text-7xl font-extrabold">

                {student.attendance}

              </p>

              <p className="text-2xl mt-2">

                Present

              </p>

            </div>

          </div>

        </div>

        <div className="grid grid-cols-2 gap-6">

          <div className="bg-green-100 p-6 rounded-2xl shadow">

            <p className="text-lg font-bold text-green-700">

              Student Name

            </p>

            <p className="text-2xl mt-2">

              {student.name}

            </p>

          </div>

          <div className="bg-blue-100 p-6 rounded-2xl shadow">

            <p className="text-lg font-bold text-blue-700">

              Class

            </p>

            <p className="text-2xl mt-2">

              {student.class}

            </p>

          </div>

          <div className="bg-yellow-100 p-6 rounded-2xl shadow">

            <p className="text-lg font-bold text-yellow-700">

              Section

            </p>

            <p className="text-2xl mt-2">

              {student.section}

            </p>

          </div>

          <div className="bg-purple-100 p-6 rounded-2xl shadow">

            <p className="text-lg font-bold text-purple-700">

              Roll Number

            </p>

            <p className="text-2xl mt-2">

              {student.rollno}

            </p>

          </div>

        </div>

      </div>

    </div>
  );
}