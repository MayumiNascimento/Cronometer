import React from "react";
import { useEffect } from "react";
import axios from "axios";

import Dashboard from "./pages/Dashboard";

const API_URL = process.env.REACT_APP_API_URL;

function App() {

    useEffect(() => {
    const pingAPI = async () => {
      try {
        await axios.get(`${API_URL}/ping`);
        console.log("Ping enviado à API");
      } catch (err) {
        console.error("Erro no ping da API", err);
      }
    };

    // Ping a cada 5 minutos
    const interval = setInterval(pingAPI, 5 * 60 * 1000);

    // Envia imediatamente ao carregar
    pingAPI();

    return () => clearInterval(interval);
  }, []);

  return <Dashboard />;
}

export default App;
