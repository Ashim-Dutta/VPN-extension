import React, { useState } from "react";
import Header from "./components/Header";
import IpDisplay from "./components/InDisplay";
import ProxySelector from "./components/ProxySelector";

function App() {
  const [selectedProxy, setSelectedProxy] = useState("");
  const [newIp, setNewIp] = useState("");

  // Fake IP generator
  const generateFakeIp = () => {
    return Array(4)
      .fill(0)
      .map(() => Math.floor(Math.random() * 255))
      .join(".");
  };

  const handleProxySelect = (proxy) => {
    setSelectedProxy(proxy);
    if (proxy) {
      setNewIp(generateFakeIp());
    } else {
      setNewIp("");
    }
  };

  return (
   <>
   <Header />
    <div className="flex items-center gap-4 flex-col justify-around w-full mt-10">
     

     {/* Current IP */}
     <IpDisplay />

     {/* Proxy Selection */}
     <ProxySelector onProxySelect={handleProxySelect} />

     {/* New IP (Simulated) */}
     {newIp && (
       <div className="p-6 rounded-2xl mt-6 shadow-md w-full max-w-md ">
         <h2 className="text-lg font-bold mb-2">Simulated New IP:</h2>
         <p className="text-green-700 font-mono text-xl">{newIp}</p>
         <p className="text-sm text-gray-600 mt-2">
         </p>
       </div>
     )}
   </div>
   </>
  );
}

export default App;
