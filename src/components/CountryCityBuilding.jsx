import React, { useEffect, useState } from 'react'

export default function CountryCityBuilding() {
  const [data, setData] = useState({countries:[], cities:[], buildingTypes:[], costs:[]})
  const [country, setCountry] = useState('')
  const [city, setCity] = useState('')
  const [buildingType, setBuildingType] = useState('')
  const [result, setResult] = useState(null)

  useEffect(() => {
    // load sample data
    Promise.all([
      fetch('/data/countries.json').then(r=>r.json()),
      fetch('/data/cities.json').then(r=>r.json()),
      fetch('/data/buildingtypes.json').then(r=>r.json()),
      fetch('/data/costs.json').then(r=>r.json())
    ]).then(([countries, cities, buildingTypes, costs])=>{
      setData({countries, cities, buildingTypes, costs})
    })
  }, [])

  useEffect(()=>{
    // when country changes reset dependent fields
    setCity('')
    setBuildingType('')
    setResult(null)
  }, [country])

  useEffect(()=>{
    setResult(null)
    if(country && city && buildingType) {
      const found = data.costs.find(c=> c.City === city && c.BuildingType === buildingType)
      setResult(found || null)
    }
  }, [country, city, buildingType, data.costs])

  const citiesForCountry = data.cities.filter(c=> c.Country === country)
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div>
        <label className="block text-sm font-medium text-slate-700">Country</label>
        <select value={country} onChange={e=>setCountry(e.target.value)} className="mt-1 block w-full rounded border-gray-200 p-2">
          <option value="">Select a country</option>
          {data.countries.map((c)=> <option key={c.Name} value={c.Name}>{c.Name}</option>)}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">City</label>
        <select value={city} onChange={e=>setCity(e.target.value)} className="mt-1 block w-full rounded border-gray-200 p-2">
          <option value="">Select a city</option>
          {citiesForCountry.map((c)=> <option key={c.Name} value={c.Name}>{c.Name}</option>)}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">Building Type</label>
        <select value={buildingType} onChange={e=>setBuildingType(e.target.value)} className="mt-1 block w-full rounded border-gray-200 p-2">
          <option value="">Select a building type</option>
          {data.buildingTypes.map((b)=> <option key={b.Name} value={b.Name}>{b.Name}</option>)}
        </select>
      </div>

      <div className="md:col-span-3 mt-4">
        <div className="p-4 bg-gray-50 rounded">
          {result ? (
            <div>
              <div className="text-sm text-slate-600">Result</div>
              <div className="text-xl font-bold">{result['Cost per m2'].toLocaleString()} per m² (City: {result.City})</div>
            </div>
          ) : (
            <div className="text-slate-600">Select Country, City and Building Type to see cost.</div>
          )}
        </div>
      </div>
    </div>
  )
}
