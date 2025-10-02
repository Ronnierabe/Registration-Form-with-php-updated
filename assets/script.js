document.getElementById("regForm").addEventListener("submit", function (e) {
  let valid = true;

  document.querySelectorAll(".error").forEach(el => el.textContent = "");
  document.getElementById("successMsg").style.display = "none";

  const nameFields = [
    { id: "firstname", errorId: "fnameError", msg: "First name must be 1 or 2 words (letters only)." },
    { id: "lastname", errorId: "lnameError", msg: "Last name must be 1 or 2 words (letters only)." }
  ];

  nameFields.forEach(f => {
    const value = document.getElementById(f.id).value.trim();

    if (!/^[A-Za-z]+(?: [A-Za-z]+)?$/.test(value)) {
      document.getElementById(f.errorId).textContent = f.msg;
      valid = false;
    }
  });

  const middle = document.getElementById("middlename").value.trim();
  if (!/^[A-Za-z]+$/.test(middle)) {
    document.getElementById("mnameError").textContent = "Middle name must contain only letters.";
    valid = false;
  }

  const tech = document.getElementById("technology").value.trim();
  if (!/^[A-Za-z]+$/.test(tech)) {
    document.getElementById("techError").textContent = "Technology must contain only letters.";
    valid = false;
  }

  const batch = document.getElementById("batch").value.trim();
  if (!/^\d{2}$/.test(batch)) {
    document.getElementById("batchError").textContent = "Batch must be exactly 2 digits.";
    valid = false;
  }

  const idnumber = document.getElementById("idnumber").value.trim();
  if (!/^20\d{2}-\d{2}-\d{3}$/.test(idnumber)) {
    document.getElementById("idError").textContent = "Format must be 20XX-XX-XXX.";
    valid = false;
  }

  const contact = document.getElementById("contact").value.trim();
  if (!/^\d{10,11}$/.test(contact)) {
    document.getElementById("contactError").textContent = "Contact must be 10–11 digits.";
    valid = false;
  }

  if (!valid) {
    e.preventDefault();
    return;
  }

  document.getElementById("successMsg").style.display = "block";
});
