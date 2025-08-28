import React, { useEffect, useState } from "react";

const IpDisplay = () => {
  const [ip, setIp] = useState("");

  useEffect(() => {
    fetch("https://api64.ipify.org?format=json")
      .then((res) => res.json())
      .then((data) => setIp(data.ip))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="p-6 bg-white rounded-2xl shadow-md w-full max-w-md mt-6">
      <h2 className="text-lg font-bold mb-2">Your Current IP:</h2>
      <p className="text-blue-600 font-mono text-xl">{ip || "Loading..."}</p>
    </div>
  );
};

export default IpDisplay;
