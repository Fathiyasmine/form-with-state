import { useState } from "react";
export default function FormulaireInscription() {
  // Un seul state qui contient tous les champs du formulaire
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    age: "",
    isEmployee: false,
    salary: "",
  });
  const subCondition = () => {
    return (
      formData.name.trim() !== "" &&
      formData.phone.trim() !== "" &&
      formData.age.trim() !== "" &&
      formData.salary !== ""
      //si on veut que le button de submit soit bloque (disabled) jusqua ce que tout les inputs soient remplis avec respect des conditions
      //  &&
      // validateAge(formData.age) &&
      // validatePhone(formData.phone)
    );
  };
  // Validation de l'âge - retourne true si valide, false sinon
  const validateAge = (age) => {
    if (age === "") return false;
    const ageNum = parseInt(age);
    return !isNaN(ageNum) && ageNum >= 18 && ageNum <= 100;
  };

  // Validation du numéro de téléphone - retourne true si valide, false sinon
  const validatePhone = (phone) => {
    const phoneStr = phone;
    if (phoneStr === "") return false;
    const regx = /^0[0-9]{9}$/;
    const regex = phoneStr.match(regx);
    if (regex) {
      return true;
    } else {
      alert("phone number isnt allowed");
    }
    //return phoneStr.length >= 10 && phoneStr.length <= 12;
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    //verifier lage:
    if (!validateAge(formData.age)) {
      alert(" age is not allowed");
      return;
    }
    //telephone:
    if (!validatePhone(formData.phone)) {
      alert("phone number format is not allowed");
      return;
    }
    alert("the form has been sebmitted succesfully");
  };
  return (
    <form onSubmit={handleSubmit}>
      <div className="formulaire">
        <h1>Requesting a Loan</h1>
        <hr></hr>
        <div className="namelabel">
          <label>Name:</label>
          <input
            className="name"
            type="text"
            onChange={(event) => {
              setFormData({ ...formData, name: event.target.value });
            }}
            value={formData.name}
            required
          />
        </div>
        <div className="phonelabel">
          <label>Phone Number:</label>
          <input
            className="phone"
            type="text"
            onChange={(event) => {
              setFormData({ ...formData, phone: event.target.value });
            }}
            value={formData.phone}
            required
          />
        </div>
        <div className="agelabel">
          <label>Age:</label>
          <input
            className="age"
            type="number"
            onChange={(event) => {
              setFormData({ ...formData, age: event.target.value });
            }}
            value={formData.age}
            required
          />
        </div>
        <div className="qst">
          <p>Are you an employee?</p>
          <input
            className="check"
            type="checkbox"
            checked={formData.isEmployee}
            onChange={(event) => {
              setFormData({ ...formData, isEmployee: event.target.checked });
            }}
          />
        </div>
        <div className="selection">
          <p>Salary</p>
          <select
            value={formData.salary}
            onChange={(event) => {
              setFormData({ ...formData, salary: event.target.value });
            }}
          >
            <option value="">-- Select --</option>
            <option>less than 500$</option>
            <option>between 500$ et 2000$</option>
            <option>above 2000$</option>
          </select>
        </div>
        <button className="sub" type="submit" disabled={!subCondition()}>
          Submit
        </button>
      </div>
    </form>
  );
}
