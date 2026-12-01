/** Service catalogue order + imagery. Copy lives in the dictionaries under services.items. */
export const serviceIds = ["retusuri", "costume", "rochii", "comanda", "reparatii"] as const;
export type ServiceId = (typeof serviceIds)[number];

export const serviceImage: Record<ServiceId, string> = {
  retusuri: "/images/vea-13.jpg",
  costume: "/images/vea-03.jpg",
  rochii: "/images/vea-12.jpg",
  comanda: "/images/vea-09.jpg",
  reparatii: "/images/vea-05.jpg",
};

export const processImages = ["/images/vea-09.jpg", "/images/vea-07.jpg", "/images/vea-01.jpg", "/images/vea-04.jpg"];
