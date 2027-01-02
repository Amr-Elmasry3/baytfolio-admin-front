export interface AnalyticsData {
  clients: number | null;
  showrooms: number | null;
  rooms: number | null;
  packages: number | null;
  reviews: number | null;
  promotionsValue: number | null;
  contractsValue: number | null;
  verificationsValue: number | null;
  topShowrooms: {
    id: number;
    name: string;
    rooms: number;
    packages: number;
    total: number;
  }[];
}
