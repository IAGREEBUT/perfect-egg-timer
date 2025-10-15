'use client';

import { Slider } from '@/shared/components/Slider/Slider';
import React from 'react';
import { useState } from 'react';

export default function DemoSlider() {
  const [value, setValue] = useState([50]);

  return (
    <div className="mx-auto flex flex-col items-start justify-center p-6 space-y-6 max-w-md w-full gap-5">
      <label className="text-base font-semibold">Volume</label>
      <Slider
        defaultValue={[40]}
        max={100}
        step={1}
        variant="continuous"
        size="medium"
        color="warning"
        disabled
      />
      <Slider
        defaultValue={[40]}
        max={100}
        step={1}
        variant="continuous"
        size="small"
        color="primary"
      />
      <Slider
        defaultValue={[40]}
        max={100}
        step={1}
        variant="continuous"
        size="small"
        color="secondary"
        // disabled
      />
      {/* <Slider variant="soft" color="secondary" defaultValue={[70]} /> */}
      {/* <Slider variant="outline" color="error" size="large" /> */}
      <div className="mt-2 text-sm text-muted-foreground font-medium">
        Value: {value}
      </div>
    </div>
  );
}
