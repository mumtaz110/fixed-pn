import { useState } from 'react';

export default function Home() {
  const [capital, setCapital] = useState(0);
  const [entry, setEntry] = useState(0);
  const [exit, setExit] = useState(0);
  const [lev, setLev] = useState(1);

  const pnl = ((exit-entry)/entry)*100*lev;

  return (
    <div className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">PNL Calculator</h1>
      <input placeholder="Capital" className="border p-2 w-full mb-2" onChange={e=>setCapital(Number(e.target.value))}/>
      <input placeholder="Entry" className="border p-2 w-full mb-2" onChange={e=>setEntry(Number(e.target.value))}/>
      <input placeholder="Exit" className="border p-2 w-full mb-2" onChange={e=>setExit(Number(e.target.value))}/>
      <input placeholder="Leverage" className="border p-2 w-full mb-4" onChange={e=>setLev(Number(e.target.value))}/>
      <div className="text-lg">PNL: {isFinite(pnl)? pnl.toFixed(2):0}%</div>
    </div>
  );
}
