'use client'


type BasicButtonProps = {
  name: string;
  bgColor: string;
  handleRoute: ()=> void
};

export default function BasicBustton({ name, bgColor, handleRoute  }: BasicButtonProps) {

  return (
    <button
      onClick={() => handleRoute}
      style={{ backgroundColor: `${bgColor}` }}
      className="w-18 h-8 rounded-4xl hover:bg-pink-60 cursor-pointer"
    >
      {name}
    </button>
  );
}
