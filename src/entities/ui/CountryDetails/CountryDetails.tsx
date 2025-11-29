import { countriesType } from '@/shared/types/responseType';
import Table from '../table/Table';
import Modal from '@/shared/ui/Modal/Modal';
import { useState } from 'react';

const CountryDetails = ({
  country,
  emission,
}: {
  country: countriesType;
  emission: Record<string, boolean>;
}) => {
  const [isModalOpen, setModalOpen] = useState(false);
  const toggleModal = () => {
    setModalOpen((prev) => !prev);
  };

  return (
    <div className="list-item">
      <div className="item-content" onClick={toggleModal}>
        <strong className="name">{country.name}</strong>
        {country.iso_code && (
          <small className="iso">iso-code: {country.iso_code}</small>
        )}
        {country.data[country.data.length - 1]?.population && (
          <p className="population">
            Population: {country.data[country.data.length - 1]?.population}
          </p>
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={toggleModal}>
        <h2>Data for {country.name}</h2>
        <Table data={country.data} emission={emission} />
      </Modal>
    </div>
  );
  // return (
  //   <details name="fag" className="list-item">
  //     <summary className="item-content">
  //       <strong className="name">{country.name}</strong>
  //       {country.iso_code && (
  //         <small className="iso">iso-code: {country.iso_code}</small>
  //       )}
  //       {country.data[country.data.length - 1]?.population && (
  //         <p className="population">
  //           Population: {country.data[country.data.length - 1]?.population}
  //         </p>
  //       )}
  //     </summary>
  //     {/* <div className="accordion-content">
  //       <Table data={country.data} emission={emission} />
  //     </div> */}
  //     <Modal isOpen={isModalOpen} onClose={toggleModal}>
  //       <h2>Data for {country.name}</h2>
  //       <Table data={country.data} emission={emission} />
  //     </Modal>
  //   </details>
  // );
};

export default CountryDetails;
