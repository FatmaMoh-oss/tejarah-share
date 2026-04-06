"use client";
import React from "react";
import Participation from "../_components/Participation";
import ParticipationContact from "../_components/ParticipationContact"; 
import Tajawib from "../_components/Tajawib";
import Feedback from "../_components/Feedback";


const DataPage = () => {
  return (
    <main>
      <Participation />
      <ParticipationContact />
      <Tajawib />
      <Feedback />
      
    </main>
  );
};

export default DataPage;
