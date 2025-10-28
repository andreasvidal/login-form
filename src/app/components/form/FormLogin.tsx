"use client";
import React, { useState } from "react";
import axios from "axios";
import InputEmail from "./InputEmail";
import InputPassword from "./InputPassword";
import BasicBustton from "../buttons/Basic";
import { useRouter } from "next/navigation";

export default function FormLogin() {
  const [inputErrorEmail, setInputErrorEmail] = useState(false);
   const [inputErrorPass, setInputErrorPass] = useState(false);
   const router = useRouter()

  const onSubmitHandler = (e: { target: any; preventDefault: () => void }) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    const loginUrl = "http://challenge-react.alkemy.org";
    const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const regexEmailTest = regexEmail.test(email);

    //Minimum eight characters, at least one letter, one number and one special character:
   const regexPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*.,?_\\-])[A-Za-z\d!@#$%^&*.,?_\\-]{8,15}$/;
    const regexPasswordTest = regexPassword.test(password);
    // Validación de campos vacíos
    if (email === "" || password === "") {
      console.log("Debes llenar los campos");
      setInputErrorEmail(true);
      return;
    } else {
      setInputErrorEmail(false);
    }

    if (email != "" && !regexEmailTest) {
      console.log("debes llenar tu correo con datos correctos");
     setInputErrorEmail(true);
      return;
    } else {
      setInputErrorEmail(false);
    }

    if (password != "" && !regexPasswordTest) {
      console.log("debes llenar tu clave con datos correctos");
      setInputErrorPass(true);
      return;
    } else {
      setInputErrorPass(false);
    }

    if (email !== "challenge@alkemy.org" || password !== "react.123") {
      console.log("cridenciales inválidas");
   setInputErrorPass(true);
      return;
    } else {
      setInputErrorPass(false);
    }
    console.log("información correcta, ya estás listos para ingresar");
    axios
      .post(loginUrl, {
        auth: {
          username: email,
          password: password,
        },
      })
      .then((res) => {
        console.log("Authenticated");
        console.log(res.data);
      })
      .catch((error) => {
        console.log("Error on Authentication", error);
      });
  };

  //   const handleClick = () => {
  //   router.push("/home")
  // }

  return (
    <>
      <h1
        className="text-center mb-6"
        style={{
          fontSize: "var(--h1-size)",
          fontWeight: " var(--h1-fontWeight)",
        }}
      >
        Login Form
      </h1>
      <form
        className="flex flex-col items-center gap-6 mx-auto"
        action=""
        onSubmit={onSubmitHandler}
      >
        <InputEmail error={inputErrorEmail} />
        <InputPassword error={inputErrorPass}/>
        <BasicBustton handleRoute={()=> 'handleClick()'} name="Enter" bgColor="var(--button-login-bg)" />
      </form>
    </>
  );
}
