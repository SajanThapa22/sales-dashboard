import React from "react";
import ChartComponent from "../shared/ChartComponent";
import Image from "next/image";
import { salesByCountries } from "@/assets/images";

const SalesByCountryMap = () => {
  return (
    <ChartComponent title="Sales Mappping By Country">
      <div style={{ position: "relative" }}>
        <Image
          src={salesByCountries}
          alt="sales by country"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
    </ChartComponent>
  );
};

export default SalesByCountryMap;
