import React from 'react';
import { ChevronDown } from 'lucide-react';
import { PetInfo, OwnerInfo } from '../types';

interface AdministrativeTabProps {
  pet: PetInfo;
  owner: OwnerInfo;
  setPet: (pet: PetInfo) => void;
  setOwner: (owner: OwnerInfo) => void;
}

export const AdministrativeTab: React.FC<AdministrativeTabProps> = ({ pet, owner, setPet, setOwner }) => {
  return (
    <div className="space-y-6">
      <section className="bg-white p-6 rounded-xl border border-[#E2E5E8] shadow-sm">
        <h3 className="text-[13px] font-bold text-[#1A2332] mb-6 flex items-center gap-2 uppercase tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2D7D6F]"></span>
          Thông tin thú cưng
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-[#1A2332]">Tên thú cưng</label>
            <input
              type="text"
              value={pet.name}
              onChange={(e) => setPet({ ...pet, name: e.target.value })}
              placeholder="VD: Milo"
              className="input-field"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-[#1A2332]">Loài</label>
            <select
              value={pet.species}
              onChange={(e) => setPet({ ...pet, species: e.target.value })}
              className="input-field appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%238C9BAB%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:1.25rem] bg-[right_0.5rem_center] bg-no-repeat pr-10"
            >
              <option value="Chó">Chó</option>
              <option value="Mèo">Mèo</option>
              <option value="Khác">Khác</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-[#1A2332]">Giống</label>
            <input
              type="text"
              value={pet.breed}
              onChange={(e) => setPet({ ...pet, breed: e.target.value })}
              placeholder="VD: Golden Retriever"
              className="input-field"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-[#1A2332]">Tuổi</label>
            <input
              type="text"
              value={pet.age}
              onChange={(e) => setPet({ ...pet, age: e.target.value })}
              placeholder="VD: 2 tuổi 3 tháng"
              className="input-field"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-[#1A2332]">Giới tính</label>
            <div className="flex flex-wrap gap-2">
              {['Đực', 'Cái', 'Đực đã thiến', 'Cái đã triệt sản'].map((g) => (
                <button
                  key={g}
                  onClick={() => setPet({ ...pet, gender: g })}
                  className={`px-4 py-1.5 text-[11px] rounded-full border transition-all ${
                    pet.gender === g
                      ? 'bg-[#E8F5E9] border-[#2D7D6F] text-[#2D7D6F] font-bold'
                      : 'bg-white border-[#CBD2D9] text-[#4A5568]'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-[#1A2332]">Cân nặng (kg)</label>
            <input
              type="number"
              value={pet.weight}
              onChange={(e) => setPet({ ...pet, weight: parseFloat(e.target.value) })}
              placeholder="0.0"
              className="input-field"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-[#1A2332]">Màu lông</label>
            <input
              type="text"
              value={pet.color}
              onChange={(e) => setPet({ ...pet, color: e.target.value })}
              placeholder="VD: Vàng kem"
              className="input-field"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-[#1A2332]">Microchip / QR số</label>
            <input
              type="text"
              value={pet.microchip}
              onChange={(e) => setPet({ ...pet, microchip: e.target.value })}
              placeholder="XXXXXXXXXXXXXXXX"
              className="input-field font-mono"
            />
          </div>
        </div>
      </section>

      <section className="bg-white p-6 rounded-xl border border-[#E2E5E8] shadow-sm">
        <h3 className="text-[13px] font-bold text-[#1A2332] mb-6 flex items-center gap-2 uppercase tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2D7D6F]"></span>
          Chủ nuôi
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-[#1A2332]">Họ tên chủ</label>
            <input
              type="text"
              value={owner.name}
              onChange={(e) => setOwner({ ...owner, name: e.target.value })}
              placeholder="Nguyễn Văn A"
              className="input-field"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-[#1A2332]">Số điện thoại</label>
            <input
              type="text"
              value={owner.phone}
              onChange={(e) => setOwner({ ...owner, phone: e.target.value })}
              placeholder="09xxxxxxxx"
              className="input-field"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-[#1A2332]">Email</label>
            <input
              type="email"
              value={owner.email}
              onChange={(e) => setOwner({ ...owner, email: e.target.value })}
              placeholder="email@gmail.com"
              className="input-field"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-[#1A2332]">Địa chỉ</label>
            <input
              type="text"
              value={owner.address}
              onChange={(e) => setOwner({ ...owner, address: e.target.value })}
              placeholder="Quận/Huyện, TP"
              className="input-field"
            />
          </div>
          <div className="md:col-span-2 space-y-1.5">
            <label className="text-[11px] font-bold text-[#1A2332]">Kênh liên hệ ưu tiên</label>
            <div className="flex flex-wrap gap-2">
              {['Zalo', 'SMS', 'Email', 'Gọi điện'].map((ch) => (
                <button
                  key={ch}
                  onClick={() => {
                    const newChannels = owner.preferredChannel.includes(ch)
                      ? owner.preferredChannel.filter((c) => c !== ch)
                      : [...owner.preferredChannel, ch];
                    setOwner({ ...owner, preferredChannel: newChannels });
                  }}
                  className={`px-4 py-1.5 text-[11px] rounded-full border transition-all ${
                    owner.preferredChannel.includes(ch)
                      ? 'bg-[#E8F5E9] border-[#2D7D6F] text-[#2D7D6F] font-bold'
                      : 'bg-white border-[#CBD2D9] text-[#4A5568]'
                  }`}
                >
                  {ch}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white p-6 rounded-xl border border-[#E2E5E8] shadow-sm">
        <h3 className="text-[13px] font-bold text-[#1A2332] mb-6 flex items-center gap-2 uppercase tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2D7D6F]"></span>
          Ảnh thú cưng
        </h3>
        <div className="border-2 border-dashed border-[#E2E5E8] rounded-xl h-40 flex flex-col items-center justify-center gap-2 text-[#8C9BAB]">
          <div className="w-10 h-10 rounded-full bg-[#F7F8F9] flex items-center justify-center">
            <ChevronDown className="w-5 h-5" />
          </div>
        </div>
      </section>
    </div>
  );
};
