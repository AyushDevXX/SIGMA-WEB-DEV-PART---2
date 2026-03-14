import { useState } from 'react'
import './App.css'

function App() {
  const [form, setForm] = useState({ email: "", phone: "" });

  function handleForm(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    console.log(form)
  }

  return (
    <>
      <form>
        <input
          type="text"
          name="email"
          value={form.email}
          placeholder="Enter your email"
          onChange={handleForm}
        />
        <input
          type="text"
          name="phone"
          value={form.phone}
          placeholder="Enter your phone number"
          onChange={handleForm}
        />
      </form>
    </>
  );
}

export default App;

