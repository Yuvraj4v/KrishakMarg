export async function reverseGeocode(lat: number, lon: number) {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`;

    const res = await fetch(url);
    const data = await res.json();

    return {
      village: data?.address?.village || null,
      city: data?.address?.city || null,
      district: data?.address?.county || null,
      state: data?.address?.state || null,
    };
  } catch (e) {
    console.log("Reverse geocode error:", e);
    return null;
  }
}
