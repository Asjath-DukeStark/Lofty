import React from 'react';
import { Link } from 'react-router-dom';
import { Service } from '../types';
import { formatPrice, treatmentPath } from '../treatments';

const TreatmentCard: React.FC<{ service: Service }> = ({ service }) => (
  <Link to={treatmentPath(service)} className="group block bg-white rounded-3xl overflow-hidden border border-[#ede3da] hover:border-[#a89078] transition-colors">
    <img
      src={service.image}
      alt=""
      loading="lazy"
      decoding="async"
      className="w-full aspect-[4/3] md:aspect-[5/4] object-cover"
    />
    <div className="p-4 md:p-6">
      <h3 className="text-lg md:text-2xl font-serif text-[#2d1b10] leading-snug group-hover:underline underline-offset-4 decoration-[#a89078]">{service.title}</h3>
      <p className="mt-2 text-base text-[#2d1b10] font-semibold">{formatPrice(service.price)}</p>
      <p className="text-sm text-[#5c4a3e]">{service.duration}</p>
    </div>
  </Link>
);

export default TreatmentCard;
