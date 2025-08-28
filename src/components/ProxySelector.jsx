import React, { useEffect, useState } from "react";

const ProxySelector = ({ onProxySelect }) => {
  const [proxies, setProxies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://proxylist.geonode.com/api/proxy-list?limit=50&page=1&sort_by=lastChecked&sort_type=desc")
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        if (data && data.data) {
          const proxyList = data.data.map(
            (proxy) => `${proxy.ip}:${proxy.port}`
            
          );
          setProxies(proxyList);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching proxy list:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="p-6 bg-white rounded-2xl shadow-md w-full max-w-md mt-6">
      <h2 className="text-lg font-bold mb-2">Select Proxy Server:</h2>

      {loading ? (
        <p>Loading proxies...</p>
      ) : (
        <select
          className="mt-2 p-2 border rounded w-full"
          onChange={(e) => onProxySelect(e.target.value)}
        >
          <option value="">-- Select Proxy --</option>
          {proxies.map((proxy, i) => (
            <option key={i} value={proxy}>
              {proxy}
            </option>
          ))}
        </select>
      )}
    </div>
  );
};

export default ProxySelector;
