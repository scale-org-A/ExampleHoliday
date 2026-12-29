import React from 'react';
import { MapPin, X } from 'lucide-react';
import { Modal } from './Modal';

interface AddressMapModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  address: string;
}

export const AddressMapModal: React.FC<AddressMapModalProps> = ({
  isOpen,
  onClose,
  title = 'Bản đồ vị trí địa chỉ',
  address,
}) => {
  const encodedAddress = encodeURIComponent(address || 'Hà Nội, Việt Nam');
  const mapSrc = `https://maps.google.com/maps?q=${encodedAddress}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="lg">
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200/60 text-sm font-medium">
          <MapPin className="w-4.5 h-4.5 text-red-550 shrink-0" />
          <span>{address || 'Chưa cập nhật địa chỉ cụ thể'}</span>
        </div>

        <div className="w-full h-[380px] rounded-2xl overflow-hidden border border-slate-200 shadow-inner bg-slate-100 relative">
          <iframe
            title="Location Map"
            width="100%"
            height="100%"
            frameBorder="0"
            scrolling="no"
            src={mapSrc}
            className="w-full h-full"
          />
        </div>
      </div>
    </Modal>
  );
};
