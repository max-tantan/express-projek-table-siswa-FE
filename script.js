const API = "http://localhost:3000/siswa";
const tableBody = document.getElementById("tableBody");
const form = document.getElementById("formSiswa");

// GET data
async function fetchSiswa() {
  const res = await fetch(API);
  const data = await res.json();

  tableBody.innerHTML = "";

  data.forEach(s => {
    tableBody.innerHTML += `
      <tr>
        <td>${s.id}</td>
        <td>${s.nama}</td>
        <td>${s.kelas}</td>
        <td>
          <button onclick="hapus(${s.id})">Hapus</button>
        </td>
      </tr>
    `;
  });
}

// POST data
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nama = document.getElementById("nama").value;
  const kelas = document.getElementById("kelas").value;

  await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ nama, kelas })
  });

  form.reset();
  fetchSiswa();
});

// DELETE data
async function hapus(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE"
  });

  fetchSiswa();
}

// load pertama
fetchSiswa();
