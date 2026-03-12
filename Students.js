import React, { useState, useEffect } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function App() {

  const [students, setStudents] = useState([
    { id: 1, name: "Irfan", email: "irfan@gmail.com", age: 21 },
    { id: 2, name: "Rahul", email: "rahul@gmail.com", age: 22 }
  ]);

  const [form, setForm] = useState({ name: "", email: "", age: "" });
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);

  // Simulated loading
  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Validation
  const validate = () => {
    if (!form.name || !form.email || !form.age) {
      alert("All fields are required");
      return false;
    }

    const emailPattern = /\S+@\S+\.\S+/;

    if (!emailPattern.test(form.email)) {
      alert("Invalid Email Format");
      return false;
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    if (editId) {
      const updated = students.map((s) =>
        s.id === editId ? { ...s, ...form, age: Number(form.age) } : s
      );

      setStudents(updated);
      setEditId(null);
    } else {
      const newStudent = {
        id: Date.now(),
        ...form,
        age: Number(form.age)
      };

      setStudents([...students, newStudent]);
    }

    setForm({ name: "", email: "", age: "" });
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      age: student.age
    });

    setEditId(student.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  // Excel Download
  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(students);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array"
    });

    const data = new Blob([excelBuffer], {
      type: "application/octet-stream"
    });

    saveAs(data, "students.xlsx");
  };

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading Students...</h2>;
  }

  return (
    <div style={{ padding: "30px" }}>
      <h2>Students Management</h2>

      {/* Form */}

      <form onSubmit={handleSubmit}>

        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          name="age"
          placeholder="Age"
          type="number"
          value={form.age}
          onChange={handleChange}
        />

        <button type="submit">
          {editId ? "Update Student" : "Add Student"}
        </button>

      </form>

      <br />

      <button onClick={downloadExcel}>Download Excel</button>

      <br />
      <br />

      {/* Table */}

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.age}</td>

              <td>
                <button onClick={() => handleEdit(student)}>Edit</button>

                <button
                  onClick={() => handleDelete(student.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

        </tbody>

      </table>
    </div>
  );
}

export default App;
