const axios = require('axios');
(async () => {
  try {
    const res = await axios.post('http://localhost:5000/api/auth/register', {
      name: "john", email: "j@j.com", password: "pwd",
      age: "", gender: "Male", height: "", weight: "",
      known_diseases: [], allergies: [],
      lifestyle: { sleep_hours: 8, exercise_frequency: "Rarely", stress_level: "Low" }
    });
    console.log("SUCCESS:", res.data);
  } catch (err) {
    console.log("ERROR MESSAGE:", err.message);
    if (err.response) {
      console.log("DATA ERROR:", err.response.data.error);
    }
  }
})();
