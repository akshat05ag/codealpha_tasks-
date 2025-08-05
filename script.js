document.getElementById("ageForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const dob = document.getElementById("dob").value;
  if (!dob) {
    alert("Please enter your date of birth.");
    return;
  }

  const birthDate = new Date(dob);
  const today = new Date();

  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  // Adjust if days are negative
  if (days < 0) {
    months--;
    days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
  }

  // Adjust if months are negative
  if (months < 0) {
    years--;
    months += 12;
  }

  document.getElementById("result").innerText =
    `You are ${years} years, ${months} months, and ${days} days old.`;
});
