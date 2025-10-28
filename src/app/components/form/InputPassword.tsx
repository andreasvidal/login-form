import React from "react";

type InputPassProps = {
  error: boolean;
};

export default function InputPassword({ error }: InputPassProps) {
  return (
    <div className="flex flex-col">
      <label htmlFor="pasword">Password</label>
      <>
        {error && <p>datos incorrectos</p>}
        <input
          className="rounded-4xl focus:outline-pink-500"
          style={{
            border: error ? "2px solid red" : "var(--input-border)",
            textIndent: "var(--text-indent)",
          }}
          type="password"
          name="password"
          id="password"
          placeholder="xxxxxxxx"
        />
      </>
    </div>
  );
}
