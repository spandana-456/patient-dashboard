const apiUrl = "https://fedskillstest.coalitiontechnologies.workers.dev/patients";

fetch(apiUrl, {
  headers: {
    Authorization: "Basic " + btoa("coalition:skills-test")
  }
})
  .then(res => res.json())
  .then(data => {

    const patient = data.find(p => p.name === "Jessica Taylor");

    document.getElementById("patient-info").innerHTML = `
      <p><b>Name:</b> ${patient.name}</p>
      <p><b>Age:</b> ${patient.age}</p>
      <p><b>Gender:</b> ${patient.gender}</p>
    `;

    const labels = patient.diagnosis_history.map(d => d.year);
    const systolic = patient.diagnosis_history.map(d => d.blood_pressure.systolic.value);
    const diastolic = patient.diagnosis_history.map(d => d.blood_pressure.diastolic.value);

    new Chart(document.getElementById("bpChart"), {
      type: "line",
      data: {
        labels: labels,
        datasets: [
          { label: "Systolic", data: systolic },
          { label: "Diastolic", data: diastolic }
        ]
      }
    });

  })
  .catch(err => console.log(err));