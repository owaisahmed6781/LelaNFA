import React from "react";

export const Stepper = ({ steps, active }: any) => (
  <div className="flex gap-4">
    {steps.map((step: string, index: number) => (
      <div key={step} className="flex items-center gap-2">
        <div className={`flex h-8 w-8 items-center justify-center rounded-full ${index <= active ? 'bg-orange-500 text-white' : 'bg-gray-300'}`}>
          {index + 1}
        </div>
        <span>{step}</span>
      </div>
    ))}
  </div>
);