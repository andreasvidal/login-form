import React from "react";

type InputEmailProps = {
  error: boolean;
};

export default function InputEmail({ error }: InputEmailProps) {
  return (
    <div className="flex flex-col">
      <label htmlFor="Email">Email</label>
      <>
        <input
          className="rounded-2xl focus:outline-pink-500"
          style={{
            border: error ? "2px solid red":  "var(--input-border)",
            textIndent: "var(--text-indent)",
          }}
          type="email"
          name="email"
          id="email"
          placeholder="email1234@email.com"
        />
      </>
    </div>
  );
}
