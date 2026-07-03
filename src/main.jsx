// ES6 import/export 語法
import React from "react";
import {createRoot} from "react-dom/client";
import "./main.css";
import App from "./App.jsx";
// 繪製 React 組件到網頁上 ( 根節點 )
const rootElement=document.querySelector("#root");
createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);