'use client';

import {
  availableEmissions,
  type EmissionSelection,
} from '@/entities/country';
import { Button, Modal } from '@/shared/ui';
import {
  useState,
  type ChangeEvent,
  type Dispatch,
  type SetStateAction,
} from 'react';

type SelectEmissionsProps = {
  value: EmissionSelection;
  onChange: Dispatch<SetStateAction<EmissionSelection>>;
};

export function SelectEmissions({ value, onChange }: SelectEmissionsProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleGasChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = event.target;

    onChange({
      ...value,
      [name]: checked,
    });
  };

  return (
    <>
      <Button type="button" onClick={() => setIsOpen(true)}>
        Columns
      </Button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <h4>Table columns</h4>
        {availableEmissions.map((emission) => (
          <label key={emission.key}>
            <input
              type="checkbox"
              name={emission.key}
              checked={value[emission.key]}
              onChange={handleGasChange}
            />
            {emission.label}
          </label>
        ))}
      </Modal>
    </>
  );
}
