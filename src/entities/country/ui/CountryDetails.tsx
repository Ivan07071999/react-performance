'use client';

import { Modal } from '@/shared/ui';
import { useState } from 'react';
import type { Country, EmissionSelection } from '../model/types';
import { CountryTable } from './CountryTable';
import './CountryDetails.css';

type CountryDetailsProps = {
  country: Country;
  emission: EmissionSelection;
};

export function CountryDetails({ country, emission }: CountryDetailsProps) {
  const [isModalOpen, setModalOpen] = useState(false);
  const toggleModal = () => {
    setModalOpen((previous) => !previous);
  };
  const population = country.data[country.data.length - 1]?.population;

  const populationLabel =
    typeof population === 'number' ? population.toLocaleString('en-US') : '';

  return (
    <div className="list-item">
      <button type="button" className="item-content" onClick={toggleModal}>
        <span className="name">{country.name}</span>
        <span className="iso">{country.iso_code ?? ''}</span>
        <span className="population">{populationLabel}</span>
      </button>

      <Modal isOpen={isModalOpen} onClose={toggleModal}>
        <h2>{country.name}</h2>
        <CountryTable data={country.data} emission={emission} />
      </Modal>
    </div>
  );
}
