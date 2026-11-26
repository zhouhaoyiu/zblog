import React from "react";
import { createRoot } from "react-dom/client";
import { ConfigProvider } from "antd";
import zhCN from "antd/locale/zh_CN";
import App from "./App";
import "./styles.scss";

const container = document.getElementById("root")!;

createRoot(container).render(
  <ConfigProvider locale={zhCN}>
    <App />
  </ConfigProvider>
);
