"use client"

import {
  useEffect,
  useState
} from "react";

import {
  useRouter
} from "next/navigation";

export default function Profile() {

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

    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200 p-8">

      <button
        onClick={() =>
          router.push("/home")
        }
        className="mb-6 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-bold"
      >
        Back
      </button>

      <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-2xl mx-auto">

        <div className="text-center mb-10">

          <div className="w-32 h-32 bg-blue-500 rounded-full mx-auto flex items-center justify-center text-white text-5xl font-bold shadow-xl">

            {student.name.charAt(0)}

          </div>

          <h1 className="text-4xl font-extrabold text-blue-700 mt-6">

            {student.name}

          </h1>

          <p className="text-gray-600 text-lg mt-2">

            WISDOM Nursery And Primary School

          </p>

        </div>

        <div className="grid grid-cols-2 gap-6 text-lg">

          <div className="bg-blue-100 p-5 rounded-2xl">

            <p className="font-bold">
              Class
            </p>

            <p>
              {student.class}
            </p>

          </div>

          <div className="bg-green-100 p-5 rounded-2xl">

            <p className="font-bold">
              Section
            </p>

            <p>
              {student.section}
            </p>

          </div>

          <div className="bg-orange-100 p-5 rounded-2xl">

            <p className="font-bold">
              Roll No
            </p>

            <p>
              {student.rollno}
            </p>

          </div>

          <div className="bg-purple-100 p-5 rounded-2xl">

            <p className="font-bold">
              Attendance
            </p>

            <p>
              {student.attendance}
            </p>

          </div>

          <div className="bg-pink-100 p-5 rounded-2xl col-span-2">

            <p className="font-bold">
              Father Name
            </p>

            <p>
              {student.fatherName}
            </p>

          </div>

          <div className="bg-yellow-100 p-5 rounded-2xl col-span-2">

            <p className="font-bold">
              Phone
            </p>

            <p>
              {student.phone}
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}