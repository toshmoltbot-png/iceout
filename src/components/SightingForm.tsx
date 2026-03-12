import React, { useState } from 'react';

export default function SightingForm({ onSubmit }: { onSubmit: (data: any) => void }) {
  const [loadingLoc, setLoadingLoc] = useState(false);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);

  const handleGetLocation = () => {
    setLoadingLoc(true);
    navigator.geolocation.getCurrentPosition((pos) => {
      setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      setLoadingLoc(false);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData(e.target as HTMLFormElement);
    onSubmit({
      plate: fd.get('plate'),
      description: fd.get('description'),
      agents: fd.get('agents'),
      coords
    });
  };

  return (
    <div className="p-4 bg-slate-900 rounded-lg text-white max-w-md w-full">
      <h2 className="text-xl font-bold text-red-500 mb-4">Report ICE Sighting</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <button type="button" onClick={handleGetLocation} className="bg-blue-600 p-3 rounded font-bold">
          {loadingLoc ? 'Locating...' : coords ? '📍 Location Locked' : '📍 Grab My Location'}
        </button>
        <input name="plate" placeholder="License Plate (Optional)" className="p-3 bg-slate-800 rounded border border-slate-700" />
        <input name="agents" placeholder="Number of Agents (e.g. 3)" type="number" className="p-3 bg-slate-800 rounded border border-slate-700" />
        <textarea name="description" placeholder="Description (Unmarked black SUV, tactical gear, etc.)" className="p-3 bg-slate-800 rounded border border-slate-700" rows={3}></textarea>
        <button type="submit" className="bg-red-600 p-4 rounded text-lg font-bold mt-2">Submit Intel</button>
      </form>
    </div>
  );
}
