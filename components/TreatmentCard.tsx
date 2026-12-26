import React from 'react';
import { Link } from 'react-router-dom';
import { Service } from '../types';
import { TREATMENT_LOOK, formatPrice, treatmentPath } from '../treatments';

const TreatmentCard: React.FC<{ service: Service }> = ({ service }) => (
  <Link to={treatmentPath(service)} className="group block text-center">
    <span className="block aspect-[3/4] rounded-[50%] overflow-hidden">
      <img
        src={service.image}
        alt=""
        loading="lazy"
        decoding="async"
        style={{ objectPosition: TREATMENT_LOOK[service.slug!].position }}
        className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
      />
    </span>
    <span className="block mt-5 text-2xl md:text-3xl font-serif leading-tight text-[#2d1b10]">{service.title}</span>
    <span className="block mt-1 text-base text-[#5c4a3e]">{formatPrice(service.price)}</span>
  </Link>
);

export default TreatmentCard;
